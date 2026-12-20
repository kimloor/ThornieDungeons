const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const v2 = require("../src/systems/enhancementV2.js");
const display = require("../src/systems/enchantDisplay.js");

const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");

test("every V2 option: tier follows the possible range, single-value options stay fixed", () => {
  for (const [key, def] of Object.entries(v2.OPTION_DEFS)) {
    const min = Math.min(...def.values), max = Math.max(...def.values);
    for (const value of def.values) {
      const expected = min === max ? "fixed" : value === max ? "max" : value === min ? "min" : "normal";
      assert.equal(display.tierOf({ key, value }), expected, `${key}=${value}`);
    }
  }
  // Spot checks against the documented table.
  assert.equal(display.tierOf({ key: "atkPct", value: 8 }), "max");
  assert.equal(display.tierOf({ key: "atkPct", value: 4 }), "min");
  assert.equal(display.tierOf({ key: "atkPct", value: 6 }), "normal");
  assert.equal(display.tierOf({ key: "critChance", value: 2 }), "max");
  assert.equal(display.tierOf({ key: "critChance", value: 1 }), "min");
  assert.equal(display.tierOf({ key: "str", value: 1 }), "fixed");
});

test("unknown keys, out-of-table values and legacy items are never highlighted", () => {
  assert.equal(display.tierOf({ key: "mystery", value: 9 }), "normal");
  assert.equal(display.tierOf({ key: "atkPct", value: 9 }), "normal");
  assert.equal(display.tierOf({ key: "atkPct", value: "x" }), "normal");
  assert.equal(display.tierOf(null), "normal");
  assert.equal(display.tierOf({ key: "atkPct", value: 8 }, {}), "normal", "item without the V2 model marker is legacy");
  assert.equal(display.tierOf({ key: "atkPct", value: 8 }, { itemModelVersion: 2 }), "max");
  assert.equal(display.tierOf({ key: "atkPct", value: 4 }, { rewardVersion: 2 }), "min");
});

test("value text has no plus sign and carries % on percent stats only", () => {
  assert.equal(display.valueText({ key: "critDamage", value: 3 }), "3%");
  assert.equal(display.valueText({ key: "atkPct", value: 6 }), "6%");
  assert.equal(display.valueText({ key: "dodgeChance", value: 2 }), "2%");
  assert.equal(display.valueText({ key: "dropBonus", value: 5 }), "5%");
  assert.equal(display.valueText({ key: "str", value: 1 }), "1");
  assert.equal(display.valueText({ key: "atkPct", value: 4.25 }), "4.3%");
  assert.equal(display.valueText({ key: "agi" }), "0");
  for (const key of Object.keys(v2.OPTION_DEFS)) assert.doesNotMatch(display.valueText({ key, value: 2 }), /^\+/);
  assert.deepEqual([...display.PERCENT_KEYS], ["atkPct", "defPct", "hpPct", "mpPct", "dodgeChance", "critChance", "critDamage", "dropBonus"]);
});

test("labels come from the shared table and ranges are written with the unit", () => {
  assert.equal(display.labelOf({ key: "critDamage", label: "Crit DMG" }), "Crit Dmg");
  assert.equal(display.labelOf({ key: "atkPct" }), "ATK");
  assert.equal(display.labelOf({ key: "legacy", label: "Old Name" }), "Old Name");
  assert.equal(display.labelOf({}), "Option");
  assert.equal(display.rangeText("atkPct"), "4\u20138%");
  assert.equal(display.rangeText("critChance"), "1\u20132%");
  assert.equal(display.rangeText("str"), "1");
  assert.equal(display.rangeText("nope"), "");
});

test("Blacksmith and Inventory use the one shared helper and one set of colour tokens", () => {
  const build = read("build.js"), components = read("src/ui/components.js"), blacksmith = read("src/ui/blacksmith.js"), styles = read("src/data/styles.js");
  assert.ok(build.indexOf('"systems/enchantDisplay.js"') > build.indexOf('"systems/enhancementV2.js"'));
  assert.ok(build.indexOf('"systems/enchantDisplay.js"') < build.indexOf('"ui/components.js"') || !build.includes('"ui/components.js"'));
  // Inventory: detail list and equipped chips render tiered values; the compare panel keeps its own delta colours.
  assert.match(components, /function enchantValueNode\(option, item, key\)/);
  assert.match(components, /enchantValueNode\(option, currentDetail\)/);
  assert.match(components, /enchantValueNode\(s, it, "v"\)/);
  assert.doesNotMatch(components, /INVENTORY_PERCENT_KEYS|"\+" \+ \(Number\(option\?\.value\)/);
  assert.match(components, /ENCHANT_DISPLAY\.isPercentKey\(key\)/);
  // Blacksmith: rows and the odds popup use the same node; no local percent/plus logic remains.
  assert.match(blacksmith, /enchantValueNode\(s,it\)/);
  assert.match(blacksmith, /enchantValueNode\(\{key,value:v\}\)/);
  assert.match(blacksmith, /ENCHANT_DISPLAY\.rangeText\(s\.key\)/);
  assert.doesNotMatch(blacksmith, /optUnit|\+\$\{s\.value\}|\+\$\{v\}/);
  // Palette B (agreed 2026-11-24): periwinkle max, ember min, game ink for everything else.
  assert.match(styles, /--enchant-max: #8FA8FF;/);
  assert.match(styles, /--enchant-min: #FF8F3A;/);
  assert.match(styles, /\.md-enchant-val \{ color:var\(--ink\); font-weight:800; \}/);
  assert.match(styles, /\.md-enchant-val\.max \{ color:var\(--enchant-max\)/);
  assert.match(styles, /\.md-enchant-val\.min \{ color:var\(--enchant-min\)/);
});
