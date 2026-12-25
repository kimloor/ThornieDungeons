const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const app = fs.readFileSync(path.join(ROOT, "src/ui/App.js"), "utf8");
const components = fs.readFileSync(path.join(ROOT, "src/ui/components.js"), "utf8");
const styles = fs.readFileSync(path.join(ROOT, "src/data/styles.js"), "utf8");

test("Hero skill upgrade commits the full draft object", () => {
  assert.match(app, /function commitSkillDraft\(draft\)/);
  assert.match(app, /function learnHeroSkill\(draft\) \{ return commitSkillDraft\(draft\); \}/);
  assert.doesNotMatch(app, /function learnHeroSkill\(id\) \{ return commitSkillDraft\(\{ \[id\]: 1 \}\); \}/);
});
