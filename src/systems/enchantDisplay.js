// ---------- Enchant option display (shared by Blacksmith and Inventory) ----------
// Pure helpers: how an Enchant option is written (no "+" prefix, "%" on percent stats), which name it
// shows, and how its rolled value ranks inside the possible range (max / min / fixed / normal).
// The ranges come from ENHANCEMENT_V2.OPTION_DEFS, the same table the Worker rolls from.
(function enchantDisplayFactory(root) {
  const PERCENT_KEYS = Object.freeze(["atkPct", "defPct", "hpPct", "mpPct", "dodgeChance", "critChance", "critDamage", "dropBonus"]);
  const rules = () => root.ENHANCEMENT_V2 || null;
  const defOf = key => {
    const r = rules();
    return r && r.OPTION_DEFS ? r.OPTION_DEFS[String(key || "")] || null : null;
  };
  function isPercentKey(key) { return PERCENT_KEYS.includes(String(key || "")); }
  function formatNumber(value) {
    const n = Number(value);
    return Number.isFinite(n) ? String(Math.round(n * 10) / 10) : "0";
  }
  function valueText(option) { return formatNumber(option && option.value) + (isPercentKey(option && option.key) ? "%" : ""); }
  function labelOf(option) {
    const def = defOf(option && option.key);
    return (def && def.label) || (option && (option.label || option.stat || option.key)) || "Option";
  }
  function rangeOf(key) {
    const def = defOf(key);
    if (!def || !Array.isArray(def.values) || !def.values.length) return null;
    return { min: Math.min(...def.values), max: Math.max(...def.values) };
  }
  function rangeText(key) {
    const range = rangeOf(key);
    if (!range) return "";
    const unit = isPercentKey(key) ? "%" : "";
    return range.min === range.max ? `${range.min}${unit}` : `${range.min}\u2013${range.max}${unit}`;
  }
  // "max" / "min" only when the option can roll more than one value; a single-value option is "fixed";
  // anything unknown (legacy items, other keys, values outside the table) is "normal".
  function tierFor(key, value, item) {
    const r = rules();
    if (item && r && typeof r.isV2Item === "function" && !r.isV2Item(item)) return "normal";
    const range = rangeOf(key);
    if (!range) return "normal";
    if (range.min === range.max) return "fixed";
    const n = Number(value);
    if (n === range.max) return "max";
    if (n === range.min) return "min";
    return "normal";
  }
  function tierOf(option, item) { return tierFor(option && option.key, option && option.value, item); }

  const api = Object.freeze({ PERCENT_KEYS, isPercentKey, valueText, labelOf, rangeOf, rangeText, tierFor, tierOf });
  root.ENCHANT_DISPLAY = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
