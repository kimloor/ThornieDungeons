const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(ROOT, file), "utf8");

class StubNode {
  constructor() { this.alpha = 1; this.originX = 0.5; this.angle = 0; this.text = ""; this.x = 0; this.y = 0; }
  add() { return this; }
  setAlpha(value) { this.alpha = value; return this; }
  setScale() { return this; }
  setOrigin(x) { this.originX = x; return this; }
  setPosition(x, y) { this.x = x; this.y = y; return this; }
  setAngle(value) { this.angle = value; return this; }
  setText(value) { this.text = value; return this; }
  destroy() {}
}

function buildScene({ reduceMotion = false } = {}) {
  const tweens = [], timers = [];
  class FakeScene {
    constructor() {
      this.scale = { width: 240, height: 186, on() {}, off() {} };
      this.events = { once() {} };
      this.cameras = { main: { flash() {}, shake() {} } };
      this.add = { container: () => new StubNode(), text: () => new StubNode(), circle: () => new StubNode() };
      this.tweens = {
        add: config => {
          const tween = { config, stopped: false, stop() { this.stopped = true; } };
          tweens.push(tween);
          // Finite tweens complete immediately so presentation chains resolve; the infinite pending loop never does.
          if (config.repeat !== -1) queueMicrotask(() => config.onComplete?.());
          return tween;
        },
        killTweensOf() {}
      };
      this.time = { delayedCall: (delay, callback) => { const timer = { delay, callback, removed: false, remove() { this.removed = true; } }; timers.push(timer); return timer; } };
    }
  }
  const sandbox = {
    console, Promise, queueMicrotask, setTimeout, clearTimeout,
    window: { matchMedia: () => ({ matches: reduceMotion }) },
    createVfxManager: () => ({ destroy() {} }),
    PhaserStub: { Scene: FakeScene, Scenes: { Events: { SHUTDOWN: "shutdown" } } }
  };
  vm.createContext(sandbox);
  vm.runInContext(`${read("src/phaser/presentation/PresentationQueue.js")}\n${read("src/phaser/blacksmith/BlacksmithForgeScene.js")}\nthis.SceneClass = createBlacksmithForgeScene(PhaserStub, { onError: error => { throw error; } });`, sandbox);
  const scene = new sandbox.SceneClass();
  scene.create();
  return { scene, tweens, timers };
}

test("idle forge scene is invisible until a pending loop or a resolved event", () => {
  const { scene } = buildScene();
  assert.equal(scene.stage.alpha, 0);
});

test("pending loop is neutral: hammer only, no outcome text, loops until stopped", () => {
  const { scene, tweens } = buildScene();
  scene.setPending("enhance");
  assert.equal(scene.stage.alpha, 1);
  assert.equal(scene.title.text, "");
  assert.equal(scene.detail.text, "");
  assert.equal(scene.hammer.text, "\u{1F528}");
  const loop = tweens.find(tween => tween.config.repeat === -1);
  assert.ok(loop && loop.config.yoyo === true && typeof loop.config.onYoyo === "function");
  assert.ok(scene.pendingTween);
});

test("stopping pending without a result restores the hammer and fades the stage out", () => {
  const { scene, timers } = buildScene();
  scene.setPending("reroll");
  const loop = scene.pendingTween;
  scene.setPending(null);
  assert.equal(loop.stopped, true);
  assert.equal(scene.pendingTween, null);
  assert.equal(scene.hammer.originX, 0.5);
  assert.equal(scene.hammer.angle, 0);
  assert.ok(timers.some(timer => timer.delay === 0), "fade scheduled");
});

test("a resolved event takes over from pending, is not faded mid-play, and fades after it ends", async () => {
  const { scene, timers } = buildScene();
  scene.setPending("enhance");
  const loop = scene.pendingTween;
  const played = scene.present({ token: "t1", kind: "enhance", outcome: "success", levelBefore: 6, levelAfter: 7 });
  assert.equal(scene.resolvedActive, true);
  const timersBefore = timers.length;
  scene.setPending(null); // same tick order as the page: present first, then clear pending
  assert.equal(timers.length, timersBefore, "no fade while the resolved event is still queued");
  await played;
  await new Promise(resolve => setTimeout(resolve, 5));
  assert.equal(loop.stopped, true);
  assert.equal(scene.hammer.originX, 0.5);
  assert.equal(scene.resolvedActive, false);
  assert.ok(timers.some(timer => timer.delay === 900), "fade scheduled after the outcome");
});

test("reduced motion shows a still hammer instead of looping", () => {
  const { scene, tweens } = buildScene({ reduceMotion: true });
  scene.setPending("enchant");
  assert.equal(scene.pendingTween, null);
  assert.equal(tweens.some(tween => tween.config.repeat === -1), false);
});

test("page: hammer starts on press, outcome only after the authoritative result, popup rules", () => {
  const page = read("src/ui/blacksmith.js");
  const styles = read("src/data/styles.js");
  const host = read("src/phaser/blacksmith/BlacksmithForgeHost.js");
  const presentation = read("src/phaser/blacksmith/BlacksmithForgePresentation.js");
  // All three actions go through runPending; pending is always cleared in finally.
  for (const kind of ["enhance", "enchant", "reroll"]) assert.ok(page.includes(`runPending("${kind}"`), kind);
  assert.equal((page.match(/finally\{setForgePending\(null\);\}/g) || []).length, 3);
  assert.match(page, /const wait=700-\(Date\.now\(\)-t0\)/);
  assert.match(page, /if\(res&&res\.ok&&\(res\.result\|\|kind!=="enhance"\)\)/);
  // The outcome presentation still starts only from the resolved result.
  assert.ok(page.indexOf('runPending("enhance"') < page.indexOf("setForgePresentation({token:`refine-"));
  // Buttons are blocked while pending; Phaser is mounted early so the first press is smooth.
  assert.match(page, /disabled:busy\|\|!!forgePending/);
  assert.match(page, /\(forgePresentation\|\|forgePending\|\|detailTarget\)&&[^]*PhaserBlacksmithForgePresentation,\{event:forgePresentation\|\|undefined,pending:forgePending\}/);
  // Popup: resolved outcomes (success and roll failure) close after 1s; rejected/unavailable results stay.
  assert.match(page, /autoCloseMs:ok&&\(x\|\|kind!=="enhance"\)\?1000:0/);
  assert.match(page, /if\(!resultPopup\|\|!resultPopup\.autoCloseMs\)return undefined;const t=setTimeout\(\(\)=>setResultPopup\(null\),resultPopup\.autoCloseMs\)/);
  // Host/component plumbing and the CSS fallback.
  assert.match(host, /function setPending\(kind\)/);
  assert.match(host, /scene\.setPending\(pendingKind\)/);
  assert.match(presentation, /handleRef\.current\?\.setPending\(pending \|\| null\)/);
  assert.match(styles, /\.md-blacksmith-forge\.is-pending \.md-blacksmith-forge-item \{ animation:md-forge-struck/);
  assert.match(styles, /prefers-reduced-motion: reduce\) \{ \.md-blacksmith-forge\.is-pending/);
});
