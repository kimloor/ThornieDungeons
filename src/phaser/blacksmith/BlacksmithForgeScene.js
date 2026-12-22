// ---------- Blacksmith Dedicated Forge Presentation Scene ----------
function createBlacksmithForgeScene(Phaser, { initialEvent, onReady, onError } = {}) {
  return class BlacksmithForgeScene extends Phaser.Scene {
    constructor() {
      super({ key: "BlacksmithForgeScene" });
      this.initialEvent = initialEvent || null;
      this.lastToken = "";
      this.presentationQueue = createPresentationQueue({ onError });
      this.vfxManager = null;
      this.stage = null;
      this.hammer = null;
      this.title = null;
      this.detail = null;
      this.pendingKind = "";
      this.pendingTween = null;
      this.resolvedActive = false;
      this.fadeTimer = null;
      this.reduceMotion = typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    create() {
      try {
        this.vfxManager = createVfxManager(this);
        const width = Math.max(1, this.scale.width || 1);
        const height = Math.max(1, this.scale.height || 1);
        this.stage = this.add.container(width / 2, height / 2);
        this.hammer = this.add.text(0, -8, "⚒️", { fontSize: "38px" }).setOrigin(0.5);
        this.title = this.add.text(0, 28, "", { fontFamily: "system-ui, sans-serif", fontSize: "13px", fontStyle: "bold", color: "#ffffff", align: "center", wordWrap: { width: Math.max(140, width - 20), useAdvancedWrap: true }, maxLines: 2 }).setOrigin(0.5);
        this.detail = this.add.text(0, 50, "", { fontFamily: "system-ui, sans-serif", fontSize: "11px", color: "#ffffff", align: "center" }).setOrigin(0.5);
        this.stage.add([this.hammer, this.title, this.detail]);
        this.stage.setAlpha(0);
        this.scale.on("resize", this.handleResize, this);
        this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.shutdown, this);
        onReady?.({ scene: this });
        if (this.initialEvent) this.present(this.initialEvent);
      } catch (error) { onError?.(error); }
    }

    handleResize(gameSize) {
      if (!this.stage) return;
      this.stage.setPosition(Math.max(1, gameSize?.width || this.scale.width || 1) / 2, Math.max(1, gameSize?.height || this.scale.height || 1) / 2);
    }

    present(event) {
      if (!event) return Promise.resolve();
      const token = String(event.token || "");
      if (token && token === this.lastToken) return this.presentationQueue.whenDrained();
      this.lastToken = token;
      this.resolvedActive = true;
      return this.presentationQueue.enqueue({ run: speed => this.playResolvedEvent(event, speed).then(() => { this.resolvedActive = false; this.scheduleFade(900); }) });
    }

    playResolvedEvent(event, speed = 1) {
      this.cancelFade();
      this.stopPendingVisuals();
      const kind = String(event.kind || "");
      const outcome = String(event.outcome || "");
      const duration = Math.max(180, Math.round(520 / Math.max(1, Number(speed) || 1)));
      const isCraft = kind === "craft";
      const isEnchant = kind === "enchant";
      const isReroll = kind === "reroll";
      const title = isCraft ? (event.special ? "MYTHIC REVEAL" : "CRAFT COMPLETE") : isEnchant ? "ENCHANT SUCCESS" : isReroll ? "REROLL COMPLETE" : outcome === "success" ? "REFINE SUCCESS" : outcome === "protected" ? "PROTECTED" : outcome === "downgrade" ? "DOWNGRADE" : "REFINE FAILED";
      const detail = isCraft || isEnchant || isReroll ? String(event.itemName || "Equipment") : String(Number(event.levelBefore) || 0) + " → " + String(Number(event.levelAfter) || 0);

      this.title?.setText(title);
      this.detail?.setText(detail);
      this.hammer?.setText(isCraft ? (event.special ? "✦" : "✨") : isEnchant ? "✦" : isReroll ? "↻" : "⚒️");
      this.stage?.setAlpha(1);
      this.stage?.setScale(0.86);
      this.cameras?.main?.flash?.(Math.max(90, Math.round(duration * 0.28)));

      return new Promise(resolve => {
        if (!this.tweens?.add || !this.stage) {
          this.time?.delayedCall?.(duration, resolve) || setTimeout(resolve, duration);
          return;
        }
        this.tweens.add({
          targets: this.stage, scaleX: 1.06, scaleY: 1.06, duration: Math.max(90, Math.round(duration * 0.42)), ease: "Back.easeOut", yoyo: true,
          onComplete: () => {
            this.tweens.add({
              targets: this.stage, alpha: 0.72, duration: Math.max(80, Math.round(duration * 0.25)), yoyo: true,
              onComplete: () => { this.stage?.setAlpha(1); this.stage?.setScale(1); resolve(); }
            });
          }
        });
      });
    }

    // Neutral "waiting for the server" hammer loop. It never shows an outcome: success/fail is only
    // presented by playResolvedEvent() after the authoritative result arrives.
    setPending(kind) {
      if (!this.stage) return;
      const next = kind ? String(kind) : "";
      if (next === this.pendingKind) return;
      this.pendingKind = next;
      if (!next) {
        this.stopPendingVisuals();
        if (!this.resolvedActive) this.scheduleFade(0);
        return;
      }
      this.cancelFade();
      this.startPendingVisuals(next);
    }

    startPendingVisuals(kind) {
      this.stopPendingVisuals();
      this.title?.setText("");
      this.detail?.setText("");
      this.hammer?.setText("\u{1F528}");
      this.hammer?.setOrigin(0.85, 0.9).setPosition(24, -2).setAngle(40);
      this.stage?.setAlpha(1);
      this.stage?.setScale(1);
      if (!this.tweens?.add) { this.hammer?.setAngle(-8); return; }
      // Reduced motion keeps a small, slow swing (the feedback is the point) without sparks or camera shake.
      this.pendingTween = this.tweens.add(this.reduceMotion
        ? { targets: this.hammer, angle: { from: 14, to: -8 }, duration: 320, ease: "Sine.easeInOut", yoyo: true, repeat: -1 }
        : { targets: this.hammer, angle: { from: 40, to: -30 }, duration: 130, ease: "Cubic.easeIn", yoyo: true, repeat: -1, repeatDelay: 60, onYoyo: () => this.strikeSparks(kind) });
    }

    stopPendingVisuals() {
      if (this.pendingTween) { try { this.pendingTween.stop?.(); } catch (error) { /* tween already gone */ } this.pendingTween = null; }
      this.hammer?.setOrigin(0.5).setPosition(0, -8).setAngle(0);
    }

    strikeSparks(kind) {
      if (!this.stage || !this.add?.circle) return;
      const palettes = { enhance: [0xffd166, 0xff9a3d, 0xfff1c9], enchant: [0xb48cff, 0xff8be8, 0xffffff], reroll: [0x9fdcff, 0xffffff, 0x7ee0a0] };
      const colors = palettes[kind] || palettes.enhance;
      const originX = this.stage.x - 2, originY = this.stage.y - 6;
      for (let index = 0; index < 7; index += 1) {
        const dot = this.add.circle(originX + (Math.random() * 10 - 5), originY, 2 + Math.random() * 2, colors[index % colors.length], 1);
        const angle = -Math.PI * (0.1 + Math.random() * 0.8);
        const distance = 20 + Math.random() * 26;
        this.tweens.add({ targets: dot, x: dot.x + Math.cos(angle) * distance, y: dot.y + Math.sin(angle) * distance, alpha: 0, scale: 0.2, duration: 220 + Math.random() * 120, ease: "Quad.easeOut", onComplete: () => dot.destroy() });
      }
      this.cameras?.main?.shake?.(55, 0.004);
    }

    cancelFade() {
      if (this.fadeTimer) { this.fadeTimer.remove?.(false); this.fadeTimer = null; }
      if (this.stage) this.tweens?.killTweensOf?.(this.stage);
    }

    scheduleFade(delay) {
      this.cancelFade();
      if (!this.stage || !this.time?.delayedCall) return;
      this.fadeTimer = this.time.delayedCall(delay, () => {
        this.fadeTimer = null;
        if (!this.stage || this.pendingKind || this.resolvedActive) return;
        this.tweens.add({ targets: this.stage, alpha: 0, duration: 260 });
      });
    }

    shutdown() {
      this.cancelFade();
      this.stopPendingVisuals();
      this.scale.off("resize", this.handleResize, this);
      this.presentationQueue?.clear();
      this.vfxManager?.destroy?.();
      this.vfxManager = null;
      this.stage = null;
      this.hammer = null;
      this.title = null;
      this.detail = null;
    }
  };
}
