const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");

test("every file bundled into the API Worker triggers the API deploy", () => {
  const triggers = [...read(".github/workflows/deploy-api.yml").matchAll(/^ {6}- "([^"]+)"/gm)].map(match => match[1]);
  const covered = file => triggers.some(trigger => trigger.endsWith("/**") ? file.startsWith(trigger.slice(0, -2)) : trigger === file);
  const seen = new Set();
  const walk = file => {
    if (seen.has(file)) return;
    seen.add(file);
    assert.ok(covered(file), `${file} is missing from deploy-api.yml paths`);
    for (const match of read(file).matchAll(/^import\s+(?:[^"';]*?\sfrom\s+)?["'](\.[^"']+)["']/gm)) {
      walk(path.posix.join(path.posix.dirname(file), match[1]));
    }
  };
  walk("workers/thornie-dungeons-api-entry.js");
  assert.ok(seen.has("src/systems/enhancementV2.js"));
});
