const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&display=swap');

.md-root {
  /* Shared safe-area shell: artwork remains full-bleed while interactive layouts
     consume these tokens instead of guessing device notch/home-indicator sizes. */
  --safe-top: var(--safe-top-eff);
  --safe-right: env(safe-area-inset-right, 0px);
  --safe-bottom: env(safe-area-inset-bottom, 0px);
  --safe-left: env(safe-area-inset-left, 0px);
  /* Responsive UI primitives. Breakpoints override these tokens so the shell and its
     controls grow together without scaling the complete page or stretching artwork. */
  --md-page-pad: 10px;
  --md-page-gap: 8px;
  --md-control-min: 44px;
  --md-common-icon: 20px;
  --md-dock-height: 72px;
  --md-dock-hit: 56px;
  --md-dock-icon: 34px;
  --md-dock-label: 9px;
  --md-dock-gap: 4px;
  --md-inv-stage-height: 330px;
  --md-inv-slot-width: 76px;
  --md-inv-slot-height: 66px;
  --md-inv-slot-step: 78px;
  --md-inv-hero-width: 165px;
  --md-inv-hero-height: 250px;
  --md-inv-hero-scale: 1.76;
  --bg-top: #1B1233;
  --bg-mid: #2C1E4A;
  --bg-bot: #402C63;
  --ink: #F3EEFF;
  --ink-soft: #B9AEDD;
  --gold: #FFD166;
  --gold-deep: #C9932A;
  --gold-glow: rgba(255,209,102,0.35);
  --enchant-max: #8FA8FF;
  --enchant-max-glow: rgba(143,168,255,0.65);
  --enchant-min: #FF8F3A;
  --enchant-min-glow: rgba(255,143,58,0.55);
  --coral: #FF6B6B;
  --coral-deep: #E14F4F;
  --violet: #8B6AE8;
  --violet-deep: #6C4AB6;
  --leaf: #4CAF7D;
  --leaf-deep: #379962;
  --panel: rgba(18,12,34,0.82);
  --panel-soft: rgba(255,255,255,0.06);
  --rare: #6FCF97;
  --unique: #4FA8E0;
  --elite: #FFB84D;
  --legendary: #FFD166;
  font-family: 'Baloo 2', sans-serif;
  color: var(--ink);
  width: 100%;
  max-width: 430px;
  margin: 0 auto;
  position: relative;
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 0 10px 34px rgba(0,0,0,0.5);
  background: linear-gradient(180deg, var(--bg-top) 0%, var(--bg-mid) 45%, var(--bg-bot) 100%);
  height: 100%;
  min-height: 0;
  max-height: 100%;
  display: flex;
  flex-direction: column;
}
.md-root * { box-sizing: border-box; }
/* Visible build badge: bump patch version for each user-visible runtime fix. */
body::after {
  content: "Ver 1.1.76";
  position: fixed;
  top: calc(4px + var(--safe-top-eff));
  left: 50%;
  transform: translateX(-50%);
  z-index: 2147483647;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(5,8,18,.72);
  border: 1px solid rgba(255,209,102,.42);
  color: #FFE49A;
  font-family: 'Baloo 2', sans-serif;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: .35px;
  pointer-events: none;
  white-space: nowrap;
}

.md-display { font-family: 'Baloo 2', sans-serif; }

/* Shared authenticated-game backdrop. Login keeps its original entrance scene and character
   select owns the first-person transition; every screen after selection reuses the deeper
   dungeon image with a page-specific readability veil. */
.md-root-dungeon { isolation: isolate; background: #071126; --md-dungeon-veil: .46; }
.md-root-dungeon::before,
.md-root-dungeon::after { content: ""; position: absolute; inset: 0; pointer-events: none; }
.md-root-dungeon::before {
  z-index: 0;
  background:
    linear-gradient(180deg, rgba(3,8,25,.06), rgba(3,8,25,.24)),
    url("ui/character-select-background.webp") center / cover no-repeat;
  transform: scale(1.025);
  animation: md-global-dungeon-breathe 14s ease-in-out infinite alternate;
}
.md-root-dungeon::after {
  z-index: 1;
  background: rgba(3,7,20,var(--md-dungeon-veil));
  box-shadow: inset 0 0 90px rgba(0,0,0,.28);
  transition: background-color .25s ease;
}
.md-root-dungeon.md-dungeon-fade-light { --md-dungeon-veil: .27; }
.md-root-dungeon.md-dungeon-fade-medium { --md-dungeon-veil: .47; }
.md-root-dungeon.md-dungeon-fade-heavy { --md-dungeon-veil: .61; }
.md-root-dungeon.md-dungeon-modal-open { --md-dungeon-veil: .69; }
/* Keep normal screens above the backdrop, but never rewrite overlay positioning. The inventory,
   blacksmith and daily-reward sheets rely on position:absolute to open over the current screen. */
.md-root-dungeon > :not(style):not(.md-stars):not(.md-equip-overlay):not(.md-shared-overlay):not(.md-daily-toast-overlay) { position: relative; z-index: 2; }
@keyframes md-global-dungeon-breathe {
  0% { transform: scale(1.025) translate3d(0,0,0); filter: brightness(.92); }
  100% { transform: scale(1.055) translate3d(0,-.45%,0); filter: brightness(1.04); }
}

/* Town is a separate, sunlit world layer. All labels and hit targets remain code-rendered so
   they stay crisp, localizable and independently editable without regenerating the artwork. */
.md-root-town { isolation:isolate; background:#78bde9; }
.md-root-town::before,
.md-root-town::after { content:""; position:absolute; inset:0; pointer-events:none; }
.md-root-town::before {
  z-index:0;
  background:url("ui/town-background.webp") center / cover no-repeat;
  transform:scale(1.015);
  animation:md-town-camera-breathe 16s ease-in-out infinite alternate;
}
.md-root-town::after {
  z-index:1;
  background:linear-gradient(180deg,rgba(255,255,255,.02),rgba(255,246,207,.02) 55%,rgba(2,10,28,.12));
  box-shadow:inset 0 0 55px rgba(14,55,92,.12);
}
.md-root-town.md-town-modal-open::after { background:rgba(3,8,24,.58); }
.md-root-town > :not(style):not(.md-stars):not(.md-equip-overlay):not(.md-shared-overlay):not(.md-daily-toast-overlay) { position:relative; z-index:2; }
@keyframes md-town-camera-breathe {
  0% { transform:scale(1.015) translate3d(0,0,0); filter:saturate(1.02) brightness(.98); }
  100% { transform:scale(1.04) translate3d(0,-.35%,0); filter:saturate(1.07) brightness(1.03); }
}

.md-stars { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
.md-star-dot { position: absolute; background: #fff; border-radius: 50%; opacity: 0.5; animation: md-twinkle 3s ease-in-out infinite; }
@keyframes md-twinkle { 0%,100% { opacity: 0.15; } 50% { opacity: 0.7; } }

.md-status {
  position: relative; z-index: 2;
  display: flex; align-items: center; justify-content: space-between;
  padding:calc(10px + var(--safe-top)) calc(12px + var(--safe-right)) 10px calc(12px + var(--safe-left));
  background: rgba(10,6,22,0.55);
  backdrop-filter: blur(3px);
  border-bottom: 2px solid var(--gold-deep);
}
.md-status-chip {
  display: flex; align-items: center; gap: 4px;
  background: var(--panel);
  border: 1.5px solid var(--gold-deep);
  border-radius: 999px;
  padding: 3px 10px 3px 6px;
  font-weight: 800;
  font-size: 12.5px;
  color: var(--gold);
  white-space: nowrap;
}
.md-status-resources { display:flex; gap:6px; flex:1; justify-content:center; flex-wrap:wrap; min-width:0; }
.md-status-arena { align-items:flex-start; gap:5px; padding-left:max(7px,var(--safe-left)); padding-right:max(7px,var(--safe-right)); }
.md-status-arena .md-status-resources { gap:4px; }
.md-status-arena .md-status-chip { padding:3px 7px 3px 5px; font-size:11.5px; }
.md-status-arena .md-resource-icon { width:18px; height:18px; }
.md-arena-global-chip { border-color:var(--gold-deep); background:var(--panel); }
.md-chip-icon { font-size: 14px; }
.md-bars { flex: 1; margin: 0 8px; display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.md-bar-track { height: 8px; border-radius: 6px; background: rgba(0,0,0,0.4); overflow: hidden; border: 1px solid rgba(255,209,102,0.25); }
.md-bar-fill { height: 100%; border-radius: 6px; transition: width 0.4s ease; }
.md-bar-label { font-size: 9px; font-weight: 800; color: var(--ink-soft); letter-spacing: 0.3px; }

.md-scene { position:relative; z-index:1; flex:1; display:flex; flex-direction:column; padding:14px calc(16px + var(--safe-right)) calc(8px + var(--safe-bottom)) calc(16px + var(--safe-left)); min-height:240px; }
.md-floor-tag {
  align-self: center; font-family: 'Baloo 2', sans-serif; font-weight: 800; font-size: 13px; color: var(--bg-top);
  background: linear-gradient(180deg, #FFE49A, var(--gold)); padding: 4px 18px; border-radius: 999px;
  box-shadow: 0 3px 0 var(--gold-deep); margin-bottom: 6px; border: 1px solid rgba(255,255,255,0.5);
}

.md-arena { flex: 1; display: flex; flex-wrap: nowrap; align-items: flex-end; justify-content: space-between; position: relative; padding: 10px 6px 20px; gap: 6px; }
.md-ground { position: absolute; left: -16px; right: -16px; bottom: 0; height: 26px; background: linear-gradient(180deg, #4A3670 0%, #2C1E4A 100%); border-top: 3px solid var(--gold-deep); opacity: 0.7; }

.md-sprite-wrap { display: flex; flex-direction: column; align-items: center; gap: 6px; position: relative; z-index: 2; }
.md-sprite-name { font-family:'Baloo 2'; font-weight: 700; font-size: 11px; background: rgba(10,6,22,0.75); color: var(--gold); border: 1px solid var(--gold-deep); padding: 1px 8px; border-radius: 999px; max-width: 110px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.md-enemy-hpbar { display: flex; flex-direction: column; align-items: center; gap: 2px; width: 74px; }
.md-enemy-hpbar-track { width: 100%; height: 7px; border-radius: 4px; background: rgba(0,0,0,0.5); border: 1px solid rgba(0,0,0,0.6); overflow: hidden; }
.md-enemy-hpbar-fill { height: 100%; transition: width 0.4s ease; background: linear-gradient(90deg,#FF8787,#E14F4F); }
.md-enemy-hpbar-hp { font-size: 8.5px; font-weight: 800; color: var(--ink-soft); }

.md-hero { width: 62px; height: 70px; position: relative; animation: md-idle 2.2s ease-in-out infinite; filter: drop-shadow(0 0 8px var(--gold-glow)); }
.md-hero .body { position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 46px; height: 46px; border-radius: 50% 50% 46% 46%; background: var(--coral); border: 3px solid #1B1233; }
.md-hero .head { position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 40px; height: 36px; border-radius: 50%; background: #FFE0C2; border: 3px solid #1B1233; }
.md-hero .hair { position: absolute; top: -6px; left: 50%; transform: translateX(-50%); width: 44px; height: 20px; border-radius: 50% 50% 0 0; background: var(--gold-deep); border: 3px solid #1B1233; border-bottom: none; }
.md-hero .eye { position: absolute; width: 4px; height: 6px; background: #1B1233; border-radius: 2px; top: 16px; }
.md-hero .eye.l { left: 12px; } .md-hero .eye.r { right: 12px; }
.md-hero.attack { animation: md-lunge 0.35s ease; }
.md-hero.hurt { animation: md-shake 0.35s ease; }

.md-hero-v3-canvas {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: visible;
  filter: drop-shadow(0 0 8px var(--gold-glow));
  transform-origin: center bottom;
  animation: none;
}
.md-hero-v3-canvas.idle { animation: md-hero-idle-breathe 1.9s ease-in-out infinite; }
.md-hero-v3-canvas.attack { animation: none; }
.md-hero-v3-canvas.hurt { animation: md-shake 0.35s ease; }
.md-hero-v3-master {
  position: relative;
  flex: 0 0 auto;
  transform-origin: center center;
  image-rendering: pixelated;
}
.md-hero-v3-layer {
  position: absolute;
  display: block;
  transform-origin: top left;
  pointer-events: none;
  user-select: none;
  image-rendering: pixelated;
}

.md-enemy { width: 64px; height: 64px; position: relative; animation: md-idle 1.8s ease-in-out infinite; filter: drop-shadow(0 0 6px rgba(255,107,107,0.35)); }
.md-enemy .blob { position: absolute; inset: 0; border-radius: 46% 46% 52% 52% / 55% 55% 45% 45%; border: 3px solid #1B1233; }
.md-enemy .eye { position: absolute; width: 6px; height: 8px; background: #1B1233; border-radius: 3px; top: 40%; }
.md-enemy .eye.l { left: 30%; } .md-enemy .eye.r { right: 30%; }
.md-enemy.attack { animation: md-lunge-l 0.35s ease; }
.md-enemy.hurt { animation: md-shake 0.35s ease; }
.md-enemy.boss { width: 84px; height: 84px; }

.md-enemy-img { width: 64px; height: 64px; position: relative; display: block; animation: md-idle 1.8s ease-in-out infinite; filter: drop-shadow(0 0 6px rgba(255,107,107,0.35)); image-rendering: -webkit-optimize-contrast; }
.md-frame-sprite-fallback { display: flex; align-items: center; justify-content: center; font-size: 42px; }
.md-enemy-img.attack { animation: none; }
.md-enemy-img.hurt { animation: md-shake 0.35s ease; }
.md-enemy-img.boss { width: 84px; height: 84px; }
.md-pet-img { transform: scale(1.15); transform-origin: center bottom; animation: md-pet-idle 2s ease-in-out infinite; }
.md-pet-img.attack { transform: scale(1.15); animation: none; }
.md-pet-img.hurt { animation: md-pet-shake 0.4s ease; }
.md-pet-img.death { transform: scale(1.15); animation: none; }
.md-cropped-sprite-stage { position: relative; display: block; overflow: hidden; flex: 0 0 auto; }
.md-cropped-sprite-image { position: absolute; display: block; max-width: none; image-rendering: -webkit-optimize-contrast; }

@keyframes md-idle { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
@keyframes md-hero-idle-breathe { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-7px) scale(1.025); } }
@keyframes md-pet-idle { 0%,100% { transform: translateY(0) scale(1.15); } 50% { transform: translateY(-5px) scale(1.15); } }
@keyframes md-pet-shake { 0%,100% { transform: translateX(0) scale(1.15); } 25% { transform: translateX(-6px) scale(1.15); } 75% { transform: translateX(6px) scale(1.15); } }
@keyframes md-lunge { 0% { transform: translateX(0); } 40% { transform: translateX(14px) rotate(-6deg); } 100% { transform: translateX(0); } }
@keyframes md-lunge-l { 0% { transform: translateX(0); } 40% { transform: translateX(-14px) rotate(6deg); } 100% { transform: translateX(0); } }
@keyframes md-shake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }

/* Legacy Arena V1 placeholder styles retired after W9 V2 production cutover. */
.md-dmg-float { position: absolute; top: -10px; left: 50%; transform: translateX(-50%); font-family: 'Baloo 2'; font-weight: 800; font-size: 16px; pointer-events: none; animation: md-float-up 0.9s ease forwards; z-index: 5; text-shadow: 0 2px 0 rgba(0,0,0,0.4); }
@keyframes md-float-up { 0% { opacity: 1; transform: translate(-50%, 0);} 100% { opacity: 0; transform: translate(-50%, -34px);} }

.md-log { background: rgba(10,6,22,0.6); border: 1px solid rgba(255,209,102,0.25); border-radius: 12px; padding: 8px 12px; min-height: 62px; max-height: 78px; overflow-y: auto; margin-bottom: 0; display: flex; flex-direction: column; gap: 3px; justify-content: flex-start; }
.md-log-line { font-size: 11px; font-weight: 700; color: var(--ink-soft); text-align: center; opacity: 0.6; overflow-wrap: break-word; word-break: break-word; padding: 0 4px; }
.md-log-line:before { content: '💬 '; }
.md-log-line.latest { font-size: 12.5px; color: var(--ink); opacity: 1; }
.md-log-preview { width: 100%; color: inherit; font: inherit; cursor: pointer; position: relative; }
.md-log-preview .md-log-line { display: block; width: 100%; }
.md-log-hint { position: absolute; right: 7px; bottom: 2px; color: var(--gold); font-size: 7px; opacity: .72; }
.md-battle-log-overlay {
  position: fixed; inset: 0; z-index: 100; display: flex; align-items: center; justify-content: center;
  padding: max(18px, var(--safe-top-eff)) 14px max(18px, env(safe-area-inset-bottom, 0px));
  background: rgba(3,4,14,.82); backdrop-filter: blur(3px);
}
.md-battle-log-expanded {
  width: min(100%, 480px); max-height: min(72svh, 620px); display: flex; flex-direction: column;
  border: 1px solid rgba(255,209,102,.48); border-radius: 14px; background: rgba(10,6,22,.97);
  box-shadow: 0 14px 40px rgba(0,0,0,.62); overflow: hidden;
}
.md-battle-log-expanded header { display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; color: var(--gold); border-bottom: 1px solid rgba(255,209,102,.2); }
.md-battle-log-close { width: 34px; height: 34px; border: 1px solid rgba(255,255,255,.18); border-radius: 8px; background: rgba(255,255,255,.06); color: var(--ink); cursor: pointer; }
.md-battle-log-scroll { min-height: 120px; overflow-y: auto; overscroll-behavior: contain; padding: 8px 9px 12px; }
.md-battle-log-scroll .md-log-line { text-align: left; opacity: .8; padding: 5px 4px; border-bottom: 1px solid rgba(255,255,255,.045); }
.md-battle-log-scroll .md-log-line.latest { opacity: 1; }
.md-battle-log-shell.result { margin: 8px 0; }
.md-mail-error { margin-bottom: 10px; border-color: rgba(255,107,123,.5); text-align: center; }
.md-mail-error .md-sub { color: #ffb5bf; margin-bottom: 7px; }

.md-panel { position: relative; z-index: 2; background: rgba(10,6,22,0.5); border-top: 2px solid var(--gold-deep); padding: 12px 14px 16px; display: flex; flex-direction: column; gap: 8px; }
.md-btn-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.md-btn { font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 14px; border: none; border-radius: 14px; padding: 12px 10px; color: #fff; cursor: pointer; box-shadow: 0 4px 0 rgba(0,0,0,0.35); transition: transform 0.08s ease, box-shadow 0.08s ease; display: flex; align-items: center; justify-content: center; gap: 6px; }
.md-btn:active { transform: translateY(3px); box-shadow: 0 1px 0 rgba(0,0,0,0.35); }
.md-btn:disabled { opacity: 0.4; cursor: not-allowed; }
.md-btn.attack { background: linear-gradient(180deg, #FF8787, var(--coral)); }
.md-btn.skill { background: linear-gradient(180deg, #A78BF0, var(--violet)); }
.md-btn.item { background: linear-gradient(180deg, #6FD19C, var(--leaf)); }
.md-btn.flee { background: #5B5470; }
.md-btn.primary { background: linear-gradient(180deg, #FFE49A, var(--gold)); color: var(--bg-top); }
.md-btn.info { background: var(--violet-deep); }
.md-btn.wide { grid-column: 1 / -1; }
.md-btn.small { padding: 8px; font-size: 12px; }

.md-card { background: var(--panel); border-radius: 16px; padding: 14px; border: 1.5px solid var(--gold-deep); }
.md-charselect-slot { min-height: 76px; display: flex; flex-direction: column; justify-content: center; }
.md-title { font-family:'Baloo 2'; font-weight: 800; font-size: 17px; margin: 0 0 4px; color: var(--gold); }
.md-sub { font-size: 12.5px; color: var(--ink-soft); font-weight: 700; margin: 0 0 10px; }

.md-shop-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 0; border-bottom: 1px dashed rgba(255,209,102,0.2); }
.md-shop-row:last-child { border-bottom: none; }
.md-shop-row > div:first-child { min-width: 0; flex: 1; } /* text side must be allowed to shrink for ellipsis to work in a flex row */
.md-shop-info { font-weight: 800; font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.md-shop-lv { font-size: 11px; color: var(--ink-soft); font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.md-buy-btn { font-family: 'Baloo 2'; font-weight: 700; font-size: 12px; background: linear-gradient(180deg, #FFE49A, var(--gold)); border: none; border-radius: 999px; padding: 6px 12px; color: var(--bg-top); cursor: pointer; box-shadow: 0 3px 0 var(--gold-deep); flex-shrink: 0; white-space: nowrap; }
.md-buy-btn:disabled { opacity: 0.35; }
.md-buy-btn:active { transform: translateY(2px); box-shadow: none; }
.md-cost-insufficient { color: #ff5566 !important; font-weight: 900; }

.md-menu-title { text-align: center; padding: 30px 20px 6px; position: relative; z-index: 2; }
.md-menu-title h1 { font-family:'Baloo 2'; font-size: 30px; margin: 0; color: var(--gold); text-shadow: 0 3px 0 rgba(0,0,0,0.4), 0 0 18px var(--gold-glow); }
.md-menu-title p { font-weight: 800; color: var(--ink-soft); font-size: 13px; margin: 4px 0 0; }

.md-cp-badge { display: inline-flex; align-items: center; gap: 4px; background: rgba(0,0,0,0.35); border: 1px solid var(--gold-deep); border-radius: 999px; padding: 2px 10px; font-size: 11px; font-weight: 800; color: var(--gold); max-width: 140px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* Main Hub v2 — a first-person dungeon antechamber rather than a flat button directory. */
.md-hub-shell { flex:1 1 auto; min-height:0; max-height:100%; padding:max(var(--md-page-pad),var(--safe-top)) max(var(--md-page-pad),var(--safe-right)) max(var(--md-page-pad),var(--safe-bottom)) max(var(--md-page-pad),var(--safe-left)); display:flex; flex-direction:column; gap:var(--md-page-gap); position:relative; overflow:hidden; }
.md-hub-topbar { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:8px; border:1px solid rgba(255,209,102,.38); border-radius:16px; background:linear-gradient(110deg,rgba(5,14,37,.88),rgba(14,31,64,.68)); box-shadow:0 8px 24px rgba(0,0,0,.3); backdrop-filter:blur(9px); }
.md-hub-profile { min-width:0; display:flex; align-items:center; gap:8px; }
.md-hub-mark { width:39px; height:39px; flex:0 0 39px; border-radius:11px; border:1px solid rgba(255,209,102,.74); box-shadow:0 0 14px rgba(0,184,255,.25); }
.md-hub-profile-copy { min-width:0; display:flex; flex-direction:column; line-height:1.15; }
.md-hub-profile-copy > strong { color:var(--gold); font-family:'Baloo 2'; font-size:18px; line-height:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; text-shadow:0 0 12px rgba(255,209,102,.22); }
.md-hub-character-meta { margin-top:4px; display:flex; align-items:center; gap:6px; }
.md-hub-character-meta b { padding:2px 7px; border-radius:7px; background:linear-gradient(180deg,#ffe293,#d99727); color:#18112e; font-family:'Baloo 2'; font-size:9px; line-height:1.1; }
.md-hub-character-meta span { color:#9edfff; font-size:9px; font-weight:900; white-space:nowrap; }
.md-hub-top-actions { display:flex; gap:6px; }
.md-hub-icon-btn { width:44px; height:44px; padding:0; position:relative; display:grid; place-items:center; border-radius:13px; border:1px solid rgba(255,209,102,.34); background:rgba(5,13,35,.76); color:var(--ink); font-size:21px; cursor:pointer; }
.md-hub-icon-btn:active { transform:translateY(2px); }
.md-hub-icon-btn i { position:absolute; top:4px; right:4px; width:9px; height:9px; border-radius:50%; background:#ff5566; border:2px solid #09152f; box-shadow:0 0 9px #ff5566; animation:md-hub-alert 1.15s ease-in-out infinite; }
/* One shared currency bar for every signed-in screen (rendered once by App, not per page). It is the first in-flow child of
   .md-root, so it already clears the top inset; pages below therefore start from a zero top inset. Fixed overlays that sit
   inside the root keep the real inset. */
.md-app-currency { flex:0 0 auto; position:relative; z-index:30; padding:max(var(--md-page-pad),var(--safe-top-eff)) max(var(--md-page-pad),var(--safe-right)) 0 max(var(--md-page-pad),var(--safe-left)); }
.md-root.md-has-currency { --safe-top: 0px; }
.md-root.md-has-currency :is(.md-battle-log-overlay, .md-shop-sheet-backdrop, .md-inv2-modal-layer, .md-inv2-detail-layer, .md-inv2-popup, .md-save-state, .md-player-card-overlay, .md-arena-fatal-overlay, .md-arena-unlock-overlay, .md-guild-profile-overlay) { --safe-top: var(--safe-top-eff); }
.md-hub-resources { display:grid; grid-template-columns:repeat(3,1fr); gap:5px; }
.md-hub-resources.with-arena { grid-template-columns:repeat(5,minmax(0,1fr)); gap:4px; }
.md-hub-resources button { min-width:0; min-height:34px; padding:5px 6px; display:inline-flex; align-items:center; justify-content:center; gap:3px; text-align:center; border-radius:10px; border:1px solid rgba(99,177,232,.25); background:rgba(4,13,35,.65); color:var(--ink-soft); font:inherit; font-size:9px; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; backdrop-filter:blur(6px); cursor:pointer; touch-action:manipulation; }
.md-hub-resources.with-arena button { padding:5px 3px; font-size:8.5px; }
.md-hub-resources.with-arena .md-resource-icon { width:17px; height:17px; }
.md-hub-resources b { color:var(--ink); }
.md-currency-overlay { box-sizing:border-box; position:fixed; inset:0; z-index:210; display:grid; place-items:center; padding:max(18px,var(--safe-top-eff)) max(14px,env(safe-area-inset-right,0px)) max(18px,env(safe-area-inset-bottom,0px)) max(14px,env(safe-area-inset-left,0px)); background:rgba(2,5,16,.76); backdrop-filter:blur(5px); }
.md-currency-card { box-sizing:border-box; position:relative; width:min(92vw,390px); max-width:100%; padding:22px 20px 18px; border:1px solid rgba(255,209,102,.64); border-radius:18px; background:linear-gradient(180deg,rgba(18,30,67,.99),rgba(6,13,34,.99)); box-shadow:0 18px 55px rgba(0,0,0,.68); text-align:center; }
.md-currency-close { position:absolute; top:9px; right:9px; width:44px; height:44px; border:0; border-radius:11px; background:rgba(255,255,255,.08); color:#fff; font-size:24px; cursor:pointer; }
.md-currency-detail-icon { width:64px; height:64px; margin:0 auto 7px; display:grid; place-items:center; border:1px solid rgba(255,209,102,.34); border-radius:18px; background:rgba(3,11,30,.7); }
.md-currency-detail-icon .md-resource-icon { width:44px; height:44px; }
.md-currency-card h2 { margin:0; color:#ffe49a; font-family:'Baloo 2'; font-size:22px; }
.md-currency-card > strong { display:block; margin:3px 0 8px; color:#fff; font-family:'Baloo 2'; font-size:25px; }
.md-currency-card p { margin:0 0 9px; color:#d8e8fb; font-size:12px; line-height:1.5; }
.md-currency-card small { display:block; color:#99aec8; font-size:10px; line-height:1.4; }
.md-arena-global-resource { border-color:rgba(99,177,232,.25) !important; background:rgba(4,13,35,.65) !important; }
.md-hub-world { flex:1 1 auto; min-height:0; position:relative; overflow:hidden; border:1px solid rgba(255,209,102,.26); border-radius:22px; background:radial-gradient(circle at 50% 39%,rgba(0,170,255,.12),transparent 28%),linear-gradient(180deg,rgba(2,9,27,.10),rgba(2,9,27,.02) 45%,rgba(2,8,24,.48)); box-shadow:inset 0 0 45px rgba(0,0,0,.2),0 10px 28px rgba(0,0,0,.25); }
.md-hub-world::before { content:""; position:absolute; left:50%; top:27%; width:130px; height:180px; transform:translateX(-50%); border-radius:50%; background:radial-gradient(ellipse,rgba(42,198,255,.18),rgba(31,116,255,.06) 48%,transparent 72%); filter:blur(7px); animation:md-hub-gate-glow 3.5s ease-in-out infinite; pointer-events:none; }
.md-hub-raid-callout { position:absolute; top:8px; left:8px; right:8px; min-height:48px; z-index:3; display:flex; align-items:center; gap:8px; padding:6px 10px; border:1px solid rgba(255,125,104,.58); border-radius:14px; background:linear-gradient(100deg,rgba(60,13,32,.88),rgba(19,17,45,.78)); color:var(--ink); text-align:left; cursor:pointer; box-shadow:0 6px 18px rgba(0,0,0,.28); }
.md-hub-raid-callout > img { width:34px; height:34px; flex:0 0 34px; filter:drop-shadow(0 0 6px rgba(255,108,92,.3)); }
.md-hub-raid-callout div { flex:1; display:flex; flex-direction:column; line-height:1.05; }
.md-hub-raid-callout small { color:#ffb3a3; font-size:7.5px; letter-spacing:1.4px; font-weight:900; }
.md-hub-raid-callout strong { font-family:'Baloo 2'; font-size:13px; }
.md-hub-raid-callout > b { color:var(--gold); font-size:9px; }
.md-hub-raid-callout[data-world-event="halloween"] > img { object-fit:contain; filter:drop-shadow(0 0 8px rgba(184,74,255,.8)); }
.md-hub-gate-focus { position:absolute; z-index:2; top:28%; left:12px; right:12px; display:flex; flex-direction:column; align-items:center; text-align:center; pointer-events:none; }
.md-hub-gate-focus span { color:#a8e8ff; font-family:'Baloo 2'; font-size:11px; font-weight:900; letter-spacing:.5px; text-shadow:0 2px 6px #000,0 0 10px #009be8; }
.md-hub-gate-focus strong { margin-top:-2px; color:#ffe6a2; font-family:'Baloo 2'; font-size:58px; line-height:.95; text-shadow:0 4px 0 rgba(0,0,0,.7),0 0 24px rgba(68,200,255,.45); }
.md-hub-world-actions { position:absolute; z-index:4; left:10px; right:10px; bottom:10px; display:grid; grid-template-columns:.82fr 1.55fr; gap:8px; align-items:stretch; }
.md-hub-town-btn,.md-hub-enter-btn { min-height:65px; border-radius:17px; cursor:pointer; }
.md-hub-town-btn { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:1px; border:1px solid rgba(139,213,255,.65); background:linear-gradient(180deg,rgba(22,67,115,.95),rgba(7,27,61,.97)); color:#dff4ff; box-shadow:0 7px 0 #041329,0 0 18px rgba(60,183,255,.16); }
.md-hub-town-btn span { font-size:21px; line-height:1; }
.md-hub-town-btn b { font-family:'Baloo 2'; font-size:12px; }
.md-hub-enter-btn { display:flex; flex-direction:column; align-items:center; justify-content:center; border:1px solid #ffe29a; background:linear-gradient(180deg,#ffe9a8,#ffc95f); color:#15112c; box-shadow:0 7px 0 #9c6315,0 0 25px rgba(255,209,102,.34); }
.md-hub-enter-btn span { font-family:'Baloo 2'; font-size:20px; font-weight:900; line-height:1.05; }
.md-hub-enter-btn small { font-size:8.5px; font-weight:900; opacity:.7; }
.md-hub-enter-btn:active,.md-hub-town-btn:active { transform:translateY(4px); }
.md-hub-enter-btn:active { box-shadow:0 3px 0 #9c6315,0 0 18px rgba(255,209,102,.25); }
.md-hub-town-btn:active { box-shadow:0 3px 0 #041329; }
.md-hub-dock { position:sticky; bottom:max(var(--md-page-pad),var(--safe-bottom)); z-index:20; flex:0 0 auto; min-height:calc(var(--md-dock-height) + var(--safe-bottom)); padding:6px 6px max(6px,var(--safe-bottom)); display:grid; grid-template-columns:repeat(4,1fr); gap:var(--md-dock-gap); border:1px solid rgba(255,209,102,.34); border-radius:18px; background:linear-gradient(180deg,rgba(11,27,58,.94),rgba(4,12,31,.96)); box-shadow:0 -6px 22px rgba(0,0,0,.26); backdrop-filter:blur(10px); }
.md-hub-dock button { min-width:0; min-height:var(--md-dock-hit); padding:4px 2px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:2px; border:1px solid transparent; border-radius:12px; background:transparent; color:var(--ink-soft); font-size:var(--md-common-icon); cursor:pointer; touch-action:manipulation; }
.md-hub-dock button > img { width:var(--md-dock-icon); height:var(--md-dock-icon); object-fit:contain; filter:drop-shadow(0 2px 4px rgba(0,0,0,.45)); }
.md-hub-dock button span { font-family:'Baloo 2'; font-size:var(--md-dock-label); font-weight:800; }
.md-hub-dock button:active,.md-hub-dock button.active { color:var(--gold); border-color:rgba(255,209,102,.35); background:rgba(255,209,102,.08); }
.md-hub-more-panel { position:absolute; z-index:12; left:var(--md-page-pad); right:var(--md-page-pad); bottom:calc(var(--md-dock-height) + var(--md-page-gap) + 11px); padding:10px; border:1px solid var(--gold-deep); border-radius:18px; background:linear-gradient(180deg,rgba(20,30,66,.98),rgba(8,13,36,.99)); box-shadow:0 -8px 32px rgba(0,0,0,.55); backdrop-filter:blur(12px); animation:md-hub-more-in .18s ease-out both; }
.md-hub-more-head { display:flex; align-items:center; justify-content:space-between; margin-bottom:7px; color:var(--gold); font-family:'Baloo 2'; }
.md-hub-more-head button { width:36px; height:36px; border:0; border-radius:10px; background:rgba(255,255,255,.06); color:var(--ink); cursor:pointer; }
.md-hub-more-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:6px; }
.md-hub-more-grid button { min-width:0; min-height:57px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:2px; border:1px solid rgba(110,198,255,.24); border-radius:12px; background:rgba(255,255,255,.035); color:var(--ink); font-size:19px; cursor:pointer; }
.md-hub-more-grid button > img { width:29px; height:29px; }
.md-hub-more-grid button span { font-family:'Baloo 2'; font-size:8.5px; font-weight:800; white-space:nowrap; }
.md-hub-more-grid button.danger { color:#ff9b9b; }

/* Character Status / Skills — data-first layout. The page deliberately has no hero or
   equipment artwork: the scroll area belongs to readable stats and reversible previews. */
.md-character-page { flex:1 1 auto; min-height:0; max-height:100%; padding:max(var(--md-page-pad),var(--safe-top)) max(var(--md-page-pad),var(--safe-right)) max(var(--md-page-pad),var(--safe-bottom)) max(var(--md-page-pad),var(--safe-left)); display:flex; flex-direction:column; gap:var(--md-page-gap); position:relative; overflow:hidden; }
.md-character-page-title { min-height:48px; display:grid; grid-template-columns:48px 1fr 48px; align-items:center; }
.md-character-page-title button { width:44px; height:44px; border:1px solid #f3c759; border-radius:13px; background:linear-gradient(180deg,rgba(10,35,74,.96),rgba(3,16,42,.98)); color:#ffe496; font-family:'Baloo 2'; font-size:34px; line-height:1; box-shadow:0 3px 0 #6c4616; cursor:pointer; }
.md-character-page-title h1 { grid-column:2; margin:0; padding:3px 20px; justify-self:center; border-bottom:1px solid rgba(255,209,102,.62); color:#ffe6a0; font-family:'Baloo 2'; font-size:25px; line-height:1; text-shadow:0 2px 5px #000; }
.md-character-summary { padding:10px 13px 9px; border:1.5px solid #d8aa3d; border-radius:15px; background:linear-gradient(105deg,rgba(5,21,52,.95),rgba(6,18,43,.91)); box-shadow:inset 0 0 18px rgba(39,155,255,.08),0 5px 16px rgba(0,0,0,.28); }
.md-character-summary-main { display:flex; justify-content:space-between; align-items:center; gap:8px; }
.md-character-summary-main strong { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:#ffe6a0; font-family:'Baloo 2'; font-size:21px; line-height:1; }
.md-character-summary-main b { flex:0 0 auto; color:#ffd166; font-family:'Baloo 2'; font-size:15px; }
.md-character-level { margin-top:4px; color:#e5f3ff; font-family:'Baloo 2'; font-size:12px; font-weight:800; }
.md-character-exp { margin-top:3px; display:flex; align-items:center; gap:7px; color:#cfe5ff; font-size:9px; font-weight:900; }
.md-character-exp i { flex:1; height:7px; overflow:hidden; border:1px solid rgba(112,172,229,.65); border-radius:99px; background:#020919; }
.md-character-exp i b { display:block; height:100%; border-radius:inherit; background:linear-gradient(90deg,#168eff,#55e7ff); box-shadow:0 0 9px rgba(59,211,255,.65); }
.md-character-tabs { min-height:45px; display:grid; grid-template-columns:1fr 1fr; gap:5px; }
.md-character-tabs button { border:1px solid rgba(116,166,220,.45); border-radius:11px; background:linear-gradient(180deg,rgba(7,28,64,.92),rgba(3,14,38,.96)); color:#dbeaff; font-family:'Baloo 2'; font-size:14px; font-weight:800; cursor:pointer; }
.md-character-tabs button.active { border-color:#4ad7ff; color:#eafdff; background:linear-gradient(180deg,rgba(10,76,140,.95),rgba(5,31,78,.97)); box-shadow:inset 0 0 15px rgba(41,187,255,.2),0 0 9px rgba(40,198,255,.36); }
.md-character-scroll { flex:1; min-height:0; overflow-y:auto; overscroll-behavior:contain; scrollbar-width:thin; display:flex; flex-direction:column; gap:7px; padding-bottom:2px; }
.md-status-grid { display:grid; grid-template-columns:1fr 1fr; gap:6px; }
.md-stat-card,.md-upgrade-card,.md-skill-list { border:1px solid rgba(224,177,63,.78); border-radius:14px; background:linear-gradient(180deg,rgba(4,20,49,.94),rgba(3,13,35,.96)); box-shadow:inset 0 0 14px rgba(32,132,229,.06); }
.md-stat-card { padding:8px 9px 6px; }
.md-stat-card h2,.md-upgrade-head h2 { margin:0 0 4px; color:#ffe09a; font-family:'Baloo 2'; font-size:12px; line-height:1.1; }
.md-derived-row { min-height:25px; padding:3px 1px; display:flex; justify-content:space-between; align-items:center; gap:5px; border-top:1px solid rgba(102,160,218,.22); color:#e6f2ff; font-size:9px; font-weight:800; }
.md-derived-row > span:first-child { color:#bcd5f1; white-space:nowrap; }
.md-preview-value { color:#49e3ff !important; font-weight:900; text-shadow:0 0 8px rgba(55,215,255,.55); }
.md-advanced-toggle { width:100%; min-height:25px; margin-top:3px; border:1px solid rgba(94,161,223,.28); border-radius:8px; background:rgba(255,255,255,.035); color:#d8eaff; font-family:'Baloo 2'; font-size:9px; font-weight:800; cursor:pointer; }
.md-upgrade-card { padding:9px; }
.md-upgrade-head { display:grid; grid-template-columns:1fr auto auto; align-items:center; gap:5px; margin-bottom:3px; }
.md-upgrade-head h2 { margin:0; font-size:15px; }
.md-upgrade-head > span { padding:3px 7px; border:1px solid rgba(255,209,102,.38); border-radius:8px; color:#cfe1f5; font-size:8px; font-weight:800; white-space:nowrap; }
.md-upgrade-head > span b { color:#ffe08d; font-size:11px; }
.md-upgrade-row { min-height:37px; display:grid; grid-template-columns:minmax(83px,1fr) 34px minmax(82px,auto) 34px; align-items:center; gap:5px; border-top:1px solid rgba(99,157,216,.21); }
.md-upgrade-name { color:#eef6ff; font-family:'Baloo 2'; font-size:11px; font-weight:800; }
.md-upgrade-value { text-align:center; color:#dcecff; font-size:10px; font-weight:800; white-space:nowrap; }
.md-upgrade-row button,.md-skill-level-control button { width:32px; height:30px; padding:0; border:1px solid #47ceff; border-radius:8px; background:rgba(7,39,83,.92); color:#dff8ff; font-size:19px; font-weight:900; box-shadow:inset 0 0 9px rgba(43,192,255,.12); cursor:pointer; }
.md-upgrade-row button:disabled,.md-skill-level-control button:disabled { opacity:.3; }
.md-preview-help { min-height:35px; display:flex; align-items:center; justify-content:space-between; gap:5px; color:#b9d3ef; font-size:8.5px; font-weight:800; }
.md-preview-help > span:first-child { color:#aeeeff; }
.md-preview-help button { min-height:28px; padding:3px 10px; border:1px solid rgba(123,165,209,.38); border-radius:8px; background:rgba(255,255,255,.04); color:#d9eaff; font-family:'Baloo 2'; font-size:9px; font-weight:800; cursor:pointer; }
.md-preview-help button:disabled { opacity:.35; }
.md-character-actions { display:grid; grid-template-columns:minmax(108px,.55fr) minmax(0,1.45fr); gap:7px; }
.md-character-actions button { min-height:47px; padding:7px 8px; border-radius:11px; font-family:'Baloo 2'; font-size:11px; font-weight:900; cursor:pointer; }
.md-character-actions button:disabled { opacity:.4; cursor:not-allowed; }
.md-character-actions .reset { border:1.5px solid #45d7ff; background:linear-gradient(180deg,rgba(7,50,100,.98),rgba(3,25,64,.98)); color:#e1f8ff; box-shadow:inset 0 0 12px rgba(42,188,255,.12),0 3px 0 #062d52; }
.md-character-actions .reset span { display:block; color:#76e8ff; font-size:9px; white-space:nowrap; }
.md-character-actions .apply { border:1.5px solid #fff0a8; background:linear-gradient(180deg,#ffe894,#f2bb43); color:#20142d; box-shadow:inset 0 0 9px rgba(255,255,255,.25),0 3px 0 #8b5a18; }
.md-character-page > .md-hub-dock { flex:0 0 auto; min-height:var(--md-dock-height); }
.md-character-page > .md-hub-dock button { min-height:var(--md-dock-hit); }
.md-character-confirm { position:absolute; z-index:50; inset:0; padding:18px; display:grid; place-items:center; background:rgba(1,5,17,.8); backdrop-filter:blur(5px); }
.md-character-confirm-card { width:100%; max-width:340px; padding:18px; border:1.5px solid #e1b13e; border-radius:17px; background:linear-gradient(180deg,#0c2451,#06132f); text-align:center; box-shadow:0 16px 45px rgba(0,0,0,.62); }
.md-character-confirm-card h3 { margin:0; color:#ffe297; font-family:'Baloo 2'; font-size:20px; }
.md-character-confirm-card p { margin:7px 0; color:#c5d9f2; font-size:11px; font-weight:700; }
.md-character-confirm-card > strong { color:#72e5ff; font-family:'Baloo 2'; }
.md-character-confirm-card > div { margin-top:13px; display:grid; grid-template-columns:1fr 1fr; gap:7px; }
.md-character-confirm-card button { min-height:42px; border:1px solid rgba(122,167,214,.5); border-radius:10px; background:#19284b; color:#eef7ff; font-family:'Baloo 2'; font-weight:800; }
.md-character-confirm-card button.confirm { border-color:#ffe499; background:linear-gradient(180deg,#ffe894,#efb43b); color:#20142d; }
.md-skill-toolbar { min-height:43px; padding:8px 12px; display:flex; align-items:center; border:1px solid rgba(220,174,61,.76); border-radius:12px; background:rgba(4,20,49,.94); color:#ffe19a; font-family:'Baloo 2'; font-size:14px; }
.md-skill-filters { min-height:39px; display:grid; grid-template-columns:repeat(3,1fr); border:1px solid rgba(95,157,220,.35); border-radius:11px; overflow:hidden; background:rgba(3,16,41,.92); }
.md-skill-filters button { border:0; border-right:1px solid rgba(95,157,220,.28); background:transparent; color:#bfd5ee; font-family:'Baloo 2'; font-size:10px; font-weight:800; }
.md-skill-filters button:last-child { border-right:0; }
.md-skill-filters button.active { color:#e8fbff; background:rgba(17,115,191,.48); box-shadow:inset 0 -2px #49dfff; }
.md-skill-list { padding:7px; display:flex; flex-direction:column; gap:5px; }
.md-skill-upgrade { min-height:67px; padding:7px; display:grid; grid-template-columns:43px minmax(0,1fr) auto; align-items:center; gap:7px; border:1px solid rgba(99,160,218,.28); border-radius:11px; background:rgba(255,255,255,.025); }
.md-skill-upgrade.locked { opacity:.5; }
.md-skill-upgrade-icon { width:42px; height:42px; padding:2px; display:grid; place-items:center; border:1px solid #d6a73e; border-radius:10px; background:radial-gradient(circle,rgba(31,133,223,.3),rgba(2,12,34,.92)); font-size:24px; overflow:hidden; }
.md-skill-upgrade-icon .md-hero-skill-icon { width:100%; height:100%; }
.md-skill-upgrade-copy { min-width:0; display:flex; flex-direction:column; }
.md-skill-upgrade-copy strong { color:#ffe19a; font-family:'Baloo 2'; font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.md-skill-upgrade-copy small { color:#c1d7ef; font-size:8.5px; font-weight:800; line-height:1.25; }
.md-skill-level-control { display:grid; grid-template-columns:32px minmax(61px,auto) 32px; align-items:center; gap:4px; }
.md-skill-level-control > span { text-align:center; color:#dcecff; font-size:9px; font-weight:900; white-space:nowrap; }
.md-skill-empty { padding:30px 12px; text-align:center; color:#adc5e1; font-size:11px; font-weight:800; }
.md-skill-upgrade { width:100%; text-align:left; cursor:pointer; }
.md-skill-upgrade:active { transform:translateY(1px); }
.md-skill-detail-chevron { color:#8edfff; font-size:24px; font-weight:900; line-height:1; }
.md-skill-detail-sheet { max-height:min(86dvh,760px); }
.md-skill-detail-icon { width:44px; height:44px; object-fit:contain; margin-right:8px; }
.md-skill-detail-desc { margin:4px 0 10px; color:#c8ddf4; font-size:11px; font-weight:700; line-height:1.45; }
.md-skill-detail-ranks { display:flex; flex-direction:column; gap:5px; }
.md-skill-detail-rank { display:grid; grid-template-columns:42px minmax(0,1fr); gap:7px; align-items:start; padding:7px 8px; border:1px solid rgba(99,160,218,.22); border-radius:9px; background:rgba(255,255,255,.025); }
.md-skill-detail-rank.preview { border-color:#49dfff; background:rgba(17,115,191,.18); }
.md-skill-detail-rank strong { color:#ffe19a; font-size:10px; }
.md-skill-detail-rank span { color:#c8ddf4; font-size:9px; line-height:1.35; font-weight:700; }
.md-skill-detail-meta { display:flex; flex-wrap:wrap; gap:6px; margin-top:10px; }
.md-skill-detail-meta span { padding:5px 7px; border:1px solid rgba(255,209,102,.2); border-radius:8px; color:#ffe19a; background:rgba(255,255,255,.025); font-size:9px; font-weight:800; }
.md-skill-detail-actions { display:grid; grid-template-columns:1fr 1fr; gap:7px; margin-top:12px; }
.md-skill-detail-actions .md-btn { min-height:42px; }
.md-skill-draft-badge { margin-left:auto; color:#72e5ff; font-size:10px; font-weight:900; }

@media (max-width:380px) {
  .md-character-page { padding-left:6px; padding-right:6px; }
  .md-character-summary-main strong { font-size:19px; }
  .md-status-grid { grid-template-columns:1fr; }
  .md-upgrade-row { grid-template-columns:minmax(76px,1fr) 31px minmax(74px,auto) 31px; gap:3px; }
  .md-upgrade-row button,.md-skill-level-control button { width:29px; }
  .md-character-actions { grid-template-columns:101px 1fr; }
  .md-skill-upgrade { grid-template-columns:39px minmax(0,1fr); }
  .md-skill-upgrade-icon { width:38px; height:38px; }
  .md-skill-level-control { grid-column:1 / -1; justify-content:end; }
}

/* Town hub — landmark buttons sit over the art instead of being baked into it. */
.md-town-shell { flex:1 1 auto; min-height:0; max-height:100%; padding:max(var(--md-page-pad),var(--safe-top)) max(var(--md-page-pad),var(--safe-right)) max(var(--md-page-pad),var(--safe-bottom)) max(var(--md-page-pad),var(--safe-left)); display:flex; flex-direction:column; gap:var(--md-page-gap); position:relative; overflow:hidden; }
.md-town-resources { position:relative; z-index:8; }
.md-town-resources span { background:linear-gradient(180deg,rgba(6,24,51,.92),rgba(3,14,34,.9)); border-color:rgba(255,210,105,.55); color:#e9f7ff; box-shadow:0 3px 10px rgba(0,0,0,.22); }
.md-town-world { flex:1 1 auto; min-height:0; position:relative; }
.md-town-title { position:absolute; z-index:6; top:1px; left:50%; transform:translateX(-50%); margin:0; min-width:116px; padding:3px 19px 4px; border:1px solid rgba(255,220,132,.9); border-radius:999px; background:linear-gradient(180deg,rgba(8,38,76,.94),rgba(3,20,48,.95)); box-shadow:0 3px 0 rgba(91,53,16,.78),0 4px 14px rgba(0,0,0,.25); color:#fff0bc; font-family:'Baloo 2'; font-size:21px; line-height:1.05; text-align:center; text-shadow:0 2px 0 rgba(0,0,0,.5); }
.md-town-leaderboard { position:absolute; z-index:7; top:-2px; left:0; width:96px; padding:0; display:flex; flex-direction:column; align-items:center; border:0; background:transparent; color:#071b3b; cursor:pointer; filter:drop-shadow(0 2px 3px rgba(255,255,255,.75)); }
.md-town-leaderboard img { width:72px; height:52px; object-fit:contain; animation:md-town-bird-float 2.8s ease-in-out infinite; }
.md-town-leaderboard span { margin-top:-5px; padding:2px 7px; border:1px solid #e5b94f; border-radius:999px; background:rgba(5,27,61,.94); color:#fff0bc; font-family:'Baloo 2'; font-size:8px; font-weight:800; letter-spacing:.1px; box-shadow:0 3px 8px rgba(0,0,0,.25); }
.md-town-hotspot { position:absolute; z-index:5; min-height:34px; padding:4px 10px; display:flex; align-items:center; gap:4px; border:1px solid rgba(255,222,137,.96); border-radius:999px; background:linear-gradient(180deg,rgba(8,48,91,.94),rgba(3,24,57,.96)); color:#fff3c5; box-shadow:0 3px 0 rgba(103,59,16,.82),0 3px 12px rgba(0,0,0,.28),0 0 11px rgba(255,210,93,.22); cursor:pointer; white-space:nowrap; }
.md-town-hotspot:active,.md-town-leaderboard:active,.md-town-chat:active,.md-town-dungeon:active { transform:translateY(2px); }
.md-town-hotspot strong { font-family:'Baloo 2'; font-size:11px; line-height:1; }
.md-town-hotspot-icon { color:#ffd878; font-size:14px; line-height:1; }
.md-town-hotspot.guild { top:28%; left:1%; }
.md-town-hotspot.arena { top:20%; left:50%; transform:translateX(-50%); }
.md-town-hotspot.arena:active { transform:translate(-50%,2px); }
.md-town-hotspot.summoning { top:32%; right:0; }
.md-town-hotspot.home { top:61%; left:50%; transform:translateX(-50%); }
.md-town-hotspot.home:active { transform:translate(-50%,2px); }
.md-town-hotspot.enhance { top:70%; left:0; }
.md-town-hotspot.shop { top:70%; right:0; }
.md-town-dungeon { position:absolute; z-index:6; left:50%; bottom:1.5%; transform:translateX(-50%); min-width:156px; min-height:42px; padding:18px 17px 3px; border:1px solid rgba(111,163,203,.62); border-radius:19px 19px 11px 11px; background:radial-gradient(ellipse at 50% 8%,rgba(24,148,219,.38),rgba(4,14,34,.93) 60%); color:#c7def0; box-shadow:0 5px 0 #020816,0 0 16px rgba(25,139,212,.28),inset 0 0 14px rgba(0,0,0,.45); cursor:pointer; }
.md-town-dungeon:active { transform:translate(-50%,2px); }
.md-town-dungeon span { font-family:'Baloo 2'; font-size:10px; font-weight:800; text-shadow:0 2px 3px #000; }
.md-town-chat { position:absolute; z-index:8; right:1px; bottom:2%; width:48px; height:48px; padding:3px; display:flex; flex-direction:column; align-items:center; justify-content:center; border:1px solid #f0c35a; border-radius:50%; background:linear-gradient(180deg,rgba(13,62,108,.96),rgba(4,25,58,.98)); color:#ffe8a4; box-shadow:0 3px 0 #633a12,0 4px 12px rgba(0,0,0,.3); cursor:pointer; }
.md-town-chat span { font-size:14px; line-height:.7; }
.md-town-chat b { margin-top:3px; font-family:'Baloo 2'; font-size:8px; }
.md-town-notice { position:absolute; z-index:11; left:50%; bottom:10%; transform:translateX(-50%); width:max-content; max-width:84%; padding:7px 13px; border:1px solid #efd06e; border-radius:999px; background:rgba(4,17,40,.94); color:#fff0b7; font-family:'Baloo 2'; font-size:10px; font-weight:800; box-shadow:0 5px 18px rgba(0,0,0,.35); animation:md-town-notice-in .18s ease-out both; }
.md-town-more-panel { bottom:88px; }
@keyframes md-town-bird-float { 0%,100% { transform:translateY(0) rotate(-2deg); } 50% { transform:translateY(-4px) rotate(2deg); } }
@keyframes md-town-notice-in { from { opacity:0; transform:translate(-50%,7px); } to { opacity:1; transform:translate(-50%,0); } }
@keyframes md-hub-gate-glow { 0%,100% { opacity:.55; transform:translateX(-50%) scale(.92); } 50% { opacity:1; transform:translateX(-50%) scale(1.08); } }
@keyframes md-hub-alert { 0%,100% { transform:scale(.82); } 50% { transform:scale(1.18); } }
@keyframes md-hub-more-in { from { opacity:0; transform:translateY(8px) scale(.98); } to { opacity:1; transform:none; } }

@media (max-width:380px) {
  .md-town-title { min-width:103px; font-size:19px; }
  .md-town-leaderboard { width:88px; }
  .md-town-leaderboard img { width:66px; }
  .md-town-hotspot { padding:4px 8px; }
  .md-town-hotspot strong { font-size:10px; }
}

/* boss/elite/floor-modifier pill above the arena — previously had no base rule at all (only
   inline colors), so it was a full-width block with no width cap: long modifier names would
   wrap awkwardly instead of sitting as a compact centered pill. width:fit-content lets the
   inline margin:"0 auto" actually center it, max-width+ellipsis keeps it on one line. */
.md-modifier-chip {
  display:block;
  width:fit-content;
  max-width:82%;
  margin:2px auto 4px;
  padding:3px 10px;
  border-radius:999px;
  position:relative;
  z-index:7;
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis;
  text-align:center;
  font:800 10.5px/1.25 'Baloo 2', sans-serif;
}

/* stars for equipment rarity */
.md-stars-row { display: flex; gap: 1px; }
.md-star { font-size: 11px; color: var(--gold); text-shadow: 0 0 4px var(--gold-glow); }
.md-star.dim { color: rgba(255,255,255,0.15); }

/* equipment / inventory */
.md-slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 10px; }
.md-slot { border-radius: 12px; padding: 8px 6px; text-align: center; background: rgba(255,255,255,0.04); border: 1.5px dashed rgba(255,209,102,0.3); cursor: pointer; }
.md-slot.filled { border-style: solid; background: var(--panel); border-color: var(--gold-deep); }
.md-slot-icon { font-size: 20px; }
.md-slot-label { font-size: 10px; font-weight: 800; color: var(--ink-soft); margin-top: 2px; }
.md-slot-name { font-size: 10.5px; font-weight: 800; margin-top: 2px; line-height: 1.15; color: var(--gold); }

.md-inv-list { display: flex; flex-direction: column; gap: 6px; max-height: 230px; overflow-y: auto; }
.md-shop-list { display: flex; flex-direction: column; gap: 6px; }
.md-shop-sheet-backdrop {
  --safe-top: var(--safe-top-eff);
  --safe-right: env(safe-area-inset-right, 0px);
  --safe-bottom: env(safe-area-inset-bottom, 0px);
  --safe-left: env(safe-area-inset-left, 0px);
  --bg-top: #1B1233;
  --bg-mid: #2C1E4A;
  --bg-bot: #402C63;
  --ink: #F3EEFF;
  --ink-soft: #B9AEDD;
  --gold: #FFD166;
  --gold-deep: #C9932A;
  --gold-glow: rgba(255,209,102,0.35);
  --coral: #FF6B6B;
  --violet: #8B6AE8;
  --violet-deep: #6C4AB6;
  --leaf: #4CAF7D;
  --panel: rgba(18,12,34,0.82);
  font-family:'Baloo 2',sans-serif;
  color:var(--ink);
  position:fixed; inset:0; z-index:260; background:#1B1233;
  display:flex; align-items:stretch; justify-content:center;
  padding:0 max(0px,var(--safe-right)) 0 max(0px,var(--safe-left));
}
/* Full-screen page: fixed height, so the sheet never grows/shrinks with the number of offers (only the body scrolls). */
.md-shop-sheet {
  width:100%; max-width:430px; height:var(--md-visual-viewport-height,100dvh);
  display:flex; flex-direction:column; min-height:0;
  overflow:hidden; background:linear-gradient(180deg,#2C1E4A,#1B1233);
  border:none; border-radius:0; padding:max(14px,var(--safe-top)) 16px 0; position:relative;
}
@media (min-width:431px) and (max-width:700px) { .md-shop-sheet { max-width:700px; } }
@media (min-width:701px) { .md-shop-sheet { max-width:820px; } }
.md-shop-header { flex:0 0 auto; min-height:0; }
.md-shop-title-row { display:flex; justify-content:space-between; align-items:center; gap:8px; }
.md-shop-close { min-width:40px; min-height:40px; padding:6px 12px !important; }
.md-shop-currencies { display:flex; gap:6px; margin:8px 0; overflow-x:auto; scrollbar-width:none; }
.md-shop-currencies::-webkit-scrollbar { display:none; }
.md-shop-currency-pill {
  min-height:32px; display:inline-flex; align-items:center; gap:4px; flex:1 1 0;
  justify-content:center; padding:4px 8px; border:1px solid rgba(255,209,102,.35);
  border-radius:999px; background:rgba(0,0,0,.18); font-weight:800; font-size:11px; white-space:nowrap;
}
.md-shop-tabs { display:grid; grid-template-columns:repeat(4,1fr); gap:5px; margin:4px 0 7px; }
.md-shop-tab {
  min-height:40px; border:1px solid rgba(255,209,102,.24); border-radius:9px;
  background:rgba(255,255,255,.035); color:var(--ink); font:800 11px/1.1 'Baloo 2',sans-serif;
}
.md-shop-tab.active { border-color:var(--gold); background:rgba(255,209,102,.14); color:var(--gold); }
.md-shop-status {
  min-height:24px; display:flex; align-items:center; justify-content:center; margin-bottom:6px;
  padding:3px 8px; border-radius:8px; background:rgba(0,0,0,.18);
  color:var(--ink-soft); font-size:10.5px; font-weight:800; text-align:center;
}
.md-shop-status.visible { color:var(--gold); background:rgba(255,209,102,.08); }
.md-shop-body {
  flex:1 1 auto; min-height:0; overflow-y:auto; overscroll-behavior:contain;
  -webkit-overflow-scrolling:touch; padding:2px 1px max(14px,var(--safe-bottom));
}
.md-shop-body > * { flex-shrink:0; }
.md-shop-equipment-card { min-height:58px; }
.md-shop-item-copy { min-width:0; flex:1; }
.md-shop-item-meta { display:flex; align-items:center; gap:6px; margin-top:2px; }
.md-shop-buy-action { min-width:76px; min-height:40px; flex-shrink:0; }
.md-shop-resource-row {
  display:flex; align-items:center; justify-content:space-between; gap:8px;
  background:var(--panel); border-radius:10px; padding:8px 10px; margin-bottom:6px;
  border-left:4px solid rgba(255,209,102,.35);
}
.md-shop-resource-row > div:first-child { min-width:0; flex:1; }
.md-shop-empty { margin:8px 0; text-align:center; }
.md-shop-resource-copy { min-width:0; flex:1; }
.md-sell-quantity-overlay { position:fixed; inset:0; z-index:260; display:flex; align-items:center; justify-content:center; padding:18px; background:rgba(3,5,16,.72); backdrop-filter:blur(3px); }
.md-sell-quantity-dialog { width:min(92vw,380px); padding:18px; text-align:center; }
.md-sell-quantity-stepper { display:grid; grid-template-columns:48px 1fr 48px; gap:8px; align-items:center; margin:14px 0 8px; }
.md-sell-quantity-stepper button { min-height:44px; border:1px solid rgba(255,209,102,.3); border-radius:10px; background:rgba(255,255,255,.05); color:var(--ink); font-size:20px; font-weight:900; }
.md-sell-quantity-stepper strong { font-size:22px; color:var(--gold); }
.md-sell-all-btn { min-height:36px; width:100%; border:1px solid rgba(255,209,102,.25); border-radius:9px; background:rgba(255,209,102,.08); color:var(--gold); font-weight:900; }
.md-sell-summary { margin:10px 0 14px; color:var(--ink); font-weight:900; }
.md-shop-quantity-wrap { min-width:148px; max-width:210px; display:grid; gap:4px; }
.md-shop-quantity-row { display:grid; grid-template-columns:40px 1fr 40px auto; gap:4px; align-items:center; }
.md-shop-qty-btn,.md-shop-qty-max,.md-shop-qty-chips button { min-width:36px; min-height:36px; border:1px solid rgba(255,209,102,.28); border-radius:8px; background:rgba(255,255,255,.045); color:var(--ink); font-weight:900; }
.md-shop-qty-value { min-width:36px; text-align:center; font-weight:900; color:var(--gold); }
.md-shop-qty-chips { display:flex; gap:4px; }
.md-shop-qty-chips button { min-height:30px; min-width:42px; font-size:9px; }
.md-shop-qty-btn:disabled,.md-shop-qty-max:disabled,.md-shop-qty-chips button:disabled { opacity:.4; }
.md-shop-total-btn { width:100%; min-height:40px; font-size:10px; }
.md-shop-pending-badge { color:var(--gold); font-size:9px; font-weight:900; text-align:right; }
.md-shop-shortfall { color:#ff9a9a; font-size:9px; font-weight:900; text-align:right; }
@media (max-width:430px) {
  .md-shop-resource-row { align-items:stretch; }
  .md-shop-quantity-wrap { min-width:132px; max-width:150px; }
  .md-shop-quantity-row { grid-template-columns:34px 1fr 34px; }
  .md-shop-qty-max { grid-column:1 / -1; min-height:32px; }
}

.md-inv-item { display: flex; align-items: center; justify-content: space-between; background: var(--panel); border-radius: 10px; padding: 7px 10px; border-left: 4px solid var(--rare); }
.md-inv-item.unique { border-left-color: var(--unique); }
.md-inv-item.elite { border-left-color: var(--elite); }
.md-inv-name { font-weight: 800; font-size: 12.5px; }
.md-inv-stat { font-size: 10.5px; color: var(--ink-soft); font-weight: 700; }
.md-drop-banner { text-align: center; font-family:'Baloo 2'; font-weight: 700; font-size: 13px; padding: 8px; border-radius: 10px; margin-top: 8px; border: 1px solid var(--gold-deep); }

/* stage select */
.md-stage-list { display: flex; flex-direction: column; gap: 8px; max-height: 340px; overflow-y: auto; padding-right: 2px; }
.md-stage-node {
  display: flex; align-items: center; gap: 12px; text-align: left;
  background: var(--panel); border: 1.5px solid var(--gold-deep); border-radius: 14px; padding: 10px 12px;
  font-family: 'Baloo 2'; cursor: pointer; color: var(--ink);
}
.md-stage-node.boss { border-color: var(--gold); background: linear-gradient(90deg, rgba(255,209,102,0.15), var(--panel)); }
.md-stage-node.locked { opacity: 0.4; cursor: not-allowed; border-style: dashed; }
.md-stage-num { width: 38px; height: 38px; border-radius: 10px; background: rgba(255,209,102,0.15); display: flex; align-items: center; justify-content: center; font-family: 'Baloo 2'; font-weight: 800; font-size: 15px; color: var(--gold); flex-shrink: 0; }
.md-stage-node.boss .md-stage-num { background: linear-gradient(180deg, #FFE49A, var(--gold)); color: var(--bg-top); }
.md-stage-info { flex: 1; }
.md-stage-title { font-weight: 800; font-size: 13.5px; }
.md-stage-sub { font-size: 10.5px; color: var(--ink-soft); font-weight: 700; }
.md-stage-arrow { color: var(--gold); font-size: 16px; }

/* Dungeon Floor Select v2 — interactive gates are part of a vertically scrolling gothic
   passage, while the approved first-person background remains R2-hosted and shared with
   the rest of the dungeon. There is deliberately no hero artwork and no Dungeon dock tab. */
.md-root-dungeon.md-root-map { --md-dungeon-veil:.22; }
.md-root-dungeon.md-root-map::before {
  background:
    radial-gradient(circle at 52% 28%,rgba(0,117,255,.16),transparent 28%),
    linear-gradient(180deg,rgba(2,7,21,.08),rgba(2,8,25,.19) 62%,rgba(1,5,18,.5)),
    url("ui/character-select-background.webp") center top / cover no-repeat;
  filter:saturate(.9) contrast(1.08) brightness(.78);
}
.md-dungeon-map-page {
  flex:1 1 auto; min-height:0; max-height:100%;
  padding:max(var(--md-page-pad),var(--safe-top)) max(var(--md-page-pad),var(--safe-right)) max(var(--md-page-pad),var(--safe-bottom)) max(var(--md-page-pad),var(--safe-left));
  display:flex; flex-direction:column; gap:var(--md-page-gap); position:relative; overflow:hidden;
}
.md-dungeon-resources { z-index:8; flex:0 0 auto; }
.md-dungeon-resources span { border-color:rgba(224,177,63,.5); background:linear-gradient(180deg,rgba(4,20,49,.92),rgba(2,10,29,.9)); }
.md-dungeon-map-header { min-height:54px; flex:0 0 auto; display:grid; grid-template-columns:45px 1fr 45px; align-items:center; gap:5px; padding:3px 5px 5px; border-bottom:1px solid rgba(222,175,61,.46); text-align:center; text-shadow:0 2px 5px #000; }
.md-dungeon-map-header > button { width:41px; height:41px; border:1px solid #e4b84f; border-radius:12px; background:linear-gradient(180deg,rgba(8,34,73,.96),rgba(3,15,39,.98)); color:#ffe49a; font-family:'Baloo 2'; font-size:31px; line-height:1; box-shadow:0 3px 0 #684314; cursor:pointer; }
.md-dungeon-map-header > div { grid-column:2; min-width:0; }
.md-dungeon-map-header h1 { margin:0; color:#ffe7a5; font-family:'Baloo 2'; font-size:22px; line-height:1.05; }
.md-dungeon-map-header p { margin:2px 0 0; color:#c3daf4; font-size:8.5px; font-weight:800; }
.md-dungeon-floor-world { flex:1; min-height:0; position:relative; overflow:hidden; border:1px solid rgba(220,172,58,.34); border-radius:18px; background-image:linear-gradient(180deg,rgba(2,7,20,.08),rgba(1,5,16,.2)),url("ui/dungeon-select/dungeon-floor-select-v2.webp"); background-size:cover; background-position:center bottom; background-repeat:no-repeat; box-shadow:inset 0 0 42px rgba(0,0,0,.36),0 7px 24px rgba(0,0,0,.28); }
.md-dungeon-floor-node { width:124px; min-height:142px; padding:0; position:absolute; z-index:2; display:flex; flex-direction:column; align-items:center; border:0; background:transparent; color:#d4d8e1; cursor:pointer; filter:drop-shadow(0 7px 6px rgba(0,0,0,.72)); transform:translateX(-50%) scale(var(--md-gate-scale,1)); transform-origin:center top; }
.md-dungeon-floor-node:disabled { cursor:not-allowed; }
.md-dungeon-floor-number { min-width:43px; height:25px; margin-bottom:-4px; z-index:4; display:grid; place-items:center; padding:1px 9px; border:1px solid #71684f; border-radius:10px 10px 5px 5px; background:linear-gradient(180deg,#17243a,#060b15); color:#e5e7e8; font-family:'Baloo 2'; font-size:15px; font-weight:900; line-height:1; box-shadow:0 2px 0 #02050b; }
.md-dungeon-boss-label { position:absolute; z-index:5; top:23px; padding:1px 7px; border:1px solid #9b6e20; border-radius:999px; background:#130c08; color:#d7a334; font-family:'Baloo 2'; font-size:6.5px; font-weight:900; letter-spacing:.5px; }
.md-dungeon-door { width:94px; height:116px; position:relative; display:block; }
.md-dungeon-door > img { width:100%; height:100%; display:block; object-fit:contain; object-position:center bottom; user-select:none; -webkit-user-drag:none; transition:filter .2s ease,transform .2s ease; }
.md-dungeon-lock { position:absolute; z-index:6; left:50%; top:52%; width:29px; height:27px; transform:translate(-50%,-50%); display:grid; place-items:center; border:2px solid #8b929a; border-radius:5px; background:#313943; color:#bec6cf; font-size:14px; box-shadow:0 3px 6px #000; }
.md-dungeon-lock::before { content:""; position:absolute; left:6px; right:6px; top:-14px; height:15px; border:3px solid #90979e; border-bottom:0; border-radius:10px 10px 0 0; }
.md-dungeon-floor-state { min-width:70px; min-height:18px; z-index:4; margin-top:-7px; padding:2px 8px; border:1px solid #58594f; border-radius:6px; background:rgba(4,9,18,.94); color:#9ea6af; font-family:'Baloo 2'; font-size:7.5px; font-weight:800; line-height:1.35; }
.md-dungeon-floor-node.cleared .md-dungeon-door > img { filter:grayscale(.82) saturate(.35) brightness(.58); }
.md-dungeon-floor-node.current .md-dungeon-door > img { filter:saturate(1.28) brightness(1.08) drop-shadow(0 0 8px rgba(0,157,255,.95)) drop-shadow(0 0 15px rgba(0,83,255,.62)); transform:scale(1.04); }
.md-dungeon-floor-node.current .md-dungeon-floor-number,.md-dungeon-floor-node.current .md-dungeon-floor-state { border-color:#35bfff; color:#c9f5ff; box-shadow:0 0 10px rgba(0,157,255,.65); }
.md-dungeon-floor-node.locked { opacity:.84; filter:drop-shadow(0 8px 7px rgba(0,0,0,.85)); }
.md-dungeon-floor-node.locked .md-dungeon-door > img { filter:grayscale(.9) saturate(.15) brightness(.42); }
.md-dungeon-floor-node.boss .md-dungeon-door { width:104px; height:124px; }
.md-dungeon-floor-node.boss.current .md-dungeon-door > img { filter:saturate(1.18) brightness(1.05) drop-shadow(0 0 8px rgba(255,174,38,.9)) drop-shadow(0 0 16px rgba(185,87,0,.62)); }
.md-dungeon-floor-node.boss.current .md-dungeon-floor-number,.md-dungeon-floor-node.boss.current .md-dungeon-floor-state { border-color:#cf922d; color:#ffe2a0; box-shadow:0 0 10px rgba(218,137,25,.42); }
.md-dungeon-floor-node.md-halloween-gate { z-index:3; }
.md-dungeon-floor-node.md-halloween-gate .md-dungeon-door { width:104px; height:124px; }
.md-dungeon-floor-node.md-halloween-gate .md-dungeon-door > img { filter:saturate(1.2) brightness(1.04) drop-shadow(0 0 9px rgba(178,65,255,.9)); }
.md-dungeon-floor-node.md-halloween-gate .md-dungeon-floor-number,.md-dungeon-floor-node.md-halloween-gate .md-dungeon-floor-state { border-color:#9f5bd7; color:#f1d8ff; box-shadow:0 0 10px rgba(168,70,245,.55); }
.md-dungeon-floor-node:active:not(:disabled) { filter:brightness(.88) drop-shadow(0 5px 5px rgba(0,0,0,.72)); }
.md-dungeon-map-page > .md-hub-dock { flex:0 0 auto; min-height:var(--md-dock-height); z-index:10; }
.md-dungeon-map-page > .md-hub-dock button { min-height:var(--md-dock-hit); }
.md-dungeon-more-panel { bottom:82px; }

.md-floor-detail-backdrop { position:absolute; z-index:40; inset:0; display:flex; align-items:flex-end; background:rgba(1,5,16,.66); backdrop-filter:blur(2px); animation:md-floor-backdrop-in .2s ease-out both; }
.md-floor-detail-sheet { width:100%; max-height:min(79dvh,700px); padding:13px 12px max(13px,env(safe-area-inset-bottom)); position:relative; overflow-y:auto; overscroll-behavior:contain; border:1.5px solid #d4a43a; border-bottom:0; border-radius:23px 23px 0 0; background:linear-gradient(180deg,rgba(7,25,57,.98),rgba(3,12,32,.99)); box-shadow:0 -12px 38px rgba(0,0,0,.64),inset 0 0 25px rgba(28,127,232,.07); animation:md-floor-sheet-in .26s cubic-bezier(.22,.75,.24,1) both; }
.md-floor-detail-x { position:absolute; z-index:3; top:10px; right:10px; width:34px; height:34px; border:1px solid rgba(221,176,65,.64); border-radius:10px; background:rgba(3,12,31,.84); color:#ffe098; font-weight:900; cursor:pointer; }
.md-floor-detail-heading { min-height:64px; display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:12px; padding:3px 44px 9px 3px; border-bottom:1px solid rgba(218,171,58,.4); }
.md-floor-title { min-width:0; display:flex; flex-direction:column; align-items:flex-start; gap:3px; }
.md-floor-detail-heading small { display:block; color:#66d9ff; font-size:7px; font-weight:900; line-height:1; letter-spacing:1.2px; white-space:nowrap; }
.md-floor-detail-heading h2 { margin:0; color:#ffe4a0; font-family:'Baloo 2'; font-size:27px; line-height:1.05; white-space:nowrap; }
.md-floor-detail-heading.boss small { color:#ffc04d; }
.md-floor-cp { flex:0 0 auto; display:flex; flex-direction:column; align-items:flex-end; }
.md-floor-cp span { color:#bfd4ec; font-size:7.5px; font-weight:800; line-height:1.15; white-space:nowrap; }
.md-floor-cp strong { color:#ffcf65; font-family:'Baloo 2'; font-size:18px; line-height:1.05; }
.md-floor-preview-loading,
.md-floor-preview-error {
  min-height: 72px; display: flex; align-items: center; justify-content: center;
  padding: 12px; border: 1px dashed rgba(255,209,102,.35); border-radius: 12px;
  background: rgba(8,11,28,.62); color: var(--ink-soft); text-align: center; font-size: 11px; font-weight: 800;
}
.md-floor-preview-error { color: #FF9B9B; border-color: rgba(255,135,135,.45); }
.md-floor-monster-stage { min-height:116px; padding:10px 6px 4px; display:flex; align-items:flex-end; justify-content:center; gap:2px; overflow:hidden; border-bottom:1px solid rgba(83,161,225,.22); background:radial-gradient(ellipse at 50% 84%,rgba(23,132,218,.25),transparent 55%); }
.md-floor-monster { min-width:0; flex:0 1 94px; display:flex; flex-direction:column; align-items:center; color:#bfd6ed; font-size:7.5px; font-weight:800; text-align:center; }
.md-floor-monster-sprite { width:76px; height:76px; object-fit:contain; filter:drop-shadow(0 6px 5px rgba(0,0,0,.75)); }
.md-floor-monster-sprite.boss { width:104px; height:94px; }
.md-floor-monster-fallback { width:68px; height:68px; display:grid; place-items:center; font-size:35px; filter:grayscale(.3); }
.md-floor-monster > span { width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; text-shadow:0 2px 3px #000; }
.md-floor-detail-sheet > h3 { margin:9px 0 4px; color:#ffe2a0; font-family:'Baloo 2'; font-size:12px; }
.md-floor-events { display:flex; flex-direction:column; gap:6px; }
.md-floor-event { --md-event-color:#43c8ff; min-height:48px; padding:7px 9px; display:grid; grid-template-columns:27px minmax(0,1fr); align-items:center; gap:8px; border:1px solid color-mix(in srgb,var(--md-event-color) 55%,transparent); border-left:3px solid var(--md-event-color); border-radius:9px; background:linear-gradient(90deg,color-mix(in srgb,var(--md-event-color) 12%,rgba(5,16,39,.92)),rgba(5,16,39,.86)); color:#dcecff; }
.md-floor-event-icon { width:27px; display:grid; place-items:center; font-size:19px; text-align:center; }
.md-floor-event-copy { min-width:0; display:flex; flex-direction:column; align-items:flex-start; gap:1px; text-align:left; }
.md-floor-event-copy b { max-width:100%; color:var(--md-event-color); font-family:'Baloo 2'; font-size:11px; line-height:1.15; overflow-wrap:anywhere; }
.md-floor-event-copy p { max-width:100%; margin:0; color:#dce7f4; font-size:7.5px; font-weight:700; line-height:1.3; overflow-wrap:anywhere; }
.md-floor-event-copy small { max-width:100%; color:#a9c8e8; font-size:6.5px; font-weight:800; line-height:1.25; overflow-wrap:anywhere; }
.md-floor-rewards { display:grid; grid-template-columns:repeat(4,1fr); gap:5px; }
.md-floor-rewards > div { min-width:0; min-height:62px; padding:5px 2px; display:flex; flex-direction:column; align-items:center; justify-content:center; border:1px solid rgba(218,171,58,.43); border-radius:10px; background:linear-gradient(180deg,rgba(10,32,67,.86),rgba(3,14,37,.92)); }
.md-floor-rewards span { font-size:19px; line-height:1.1; }
.md-floor-rewards b { color:#fff0bc; font-family:'Baloo 2'; font-size:10px; }
.md-floor-rewards small { max-width:100%; color:#a9c2df; font-size:6.5px; font-weight:800; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.md-floor-detail-actions { margin-top:11px; display:grid; grid-template-columns:.72fr 1.5fr; gap:7px; }
.md-floor-detail-actions button { min-height:48px; border-radius:12px; font-family:'Baloo 2'; font-size:13px; font-weight:900; cursor:pointer; }
.md-floor-detail-actions .close { border:1px solid rgba(119,158,202,.55); background:linear-gradient(180deg,#162b4d,#09162e); color:#dbeaff; box-shadow:0 3px 0 #030915; }
.md-floor-detail-actions .enter { border:1.5px solid #5ce1ff; background:linear-gradient(180deg,#0e71cf,#07408c); color:#f2fbff; font-size:17px; box-shadow:0 4px 0 #03245a,0 0 17px rgba(34,184,255,.38); }
@keyframes md-floor-backdrop-in { from { opacity:0; } to { opacity:1; } }
@keyframes md-floor-sheet-in { from { transform:translateY(100%); } to { transform:none; } }

@media (max-width:380px) {
  .md-dungeon-map-page { padding-left:6px; padding-right:6px; }
  .md-dungeon-map-header h1 { font-size:20px; }
  .md-dungeon-floor-node { width:112px; min-height:136px; }
  .md-dungeon-door { width:88px; height:108px; }
  .md-dungeon-floor-node.boss .md-dungeon-door { width:97px; height:116px; }
  .md-floor-detail-sheet { padding-left:9px; padding-right:9px; max-height:82dvh; }
  .md-floor-detail-heading { gap:7px; padding-right:40px; }
  .md-floor-detail-heading h2 { font-size:24px; }
  .md-floor-detail-heading small { font-size:6.5px; letter-spacing:1px; }
  .md-floor-cp span { font-size:6.8px; }
  .md-floor-cp strong { font-size:16px; }
  .md-floor-monster-stage { min-height:104px; }
  .md-floor-monster-sprite { width:66px; height:66px; }
  .md-floor-monster-sprite.boss { width:90px; height:82px; }
  .md-floor-detail-actions .enter { font-size:15px; }
}

/* login */
.md-login-wrap {
  flex: 1 1 auto; min-height: 0; max-height:100%; display: flex; flex-direction: column; justify-content: center;
  padding: 20px; position: relative; z-index: 2; isolation: isolate; overflow-y:auto; overscroll-behavior:contain;
  background-image:
    linear-gradient(180deg, rgba(5,8,24,0.08) 0%, rgba(5,8,24,0.28) 46%, rgba(5,8,24,0.5) 100%),
    url("ui/login-background.webp");
  background-size: cover; background-position: center; background-repeat: no-repeat;
}
.md-login-wrap::before {
  content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background: radial-gradient(circle at 50% 38%, rgba(20,135,255,0.12), rgba(4,6,20,0.2) 62%, rgba(4,6,20,0.58) 100%);
}
.md-login-brand { padding: 0 0 12px !important; filter: drop-shadow(0 4px 10px rgba(0,0,0,.75)); }
.md-login-emblem {
  width: 86px; height: 86px; display: block; margin: 0 auto 7px; border-radius: 22px;
  border: 2px solid var(--gold); box-shadow: 0 0 0 3px rgba(8,17,45,.72), 0 0 22px rgba(0,194,255,.72);
}
.md-login-brand h1 { font-size: 28px !important; line-height: 1; letter-spacing: -.4px; color: #FFE49A; }
.md-login-brand p { color: #D8E9FF; text-shadow: 0 2px 5px #050817; margin-top: 8px; }
.md-login-wrap.is-departing {
  pointer-events: none; transform-origin: 50% 47%;
  animation: md-login-walk-forward 1.25s cubic-bezier(.22,.72,.18,1) both;
}
.md-login-wrap.is-departing .md-login-brand,
.md-login-wrap.is-departing .md-login-card {
  animation: md-login-ui-depart .72s ease-in both;
}
.md-login-card {
  padding: 16px; border: 1.5px solid #E6B84F;
  background: linear-gradient(180deg, rgba(10,18,43,.91), rgba(7,12,31,.94));
  box-shadow: inset 0 0 22px rgba(44,157,255,.12), 0 10px 28px rgba(0,0,0,.58), 0 0 0 1px rgba(82,194,255,.16);
  backdrop-filter: blur(7px);
}
.md-field-label { font-weight: 800; font-size: 12px; color: #D8E9FF; margin: 10px 0 5px; }
.md-field {
  width: 100%; min-height: 44px; border: 1.5px solid rgba(130,177,236,.72); border-radius: 10px;
  padding: 10px 12px; font-family: 'Baloo 2'; font-weight: 700; font-size: 14px;
  background: rgba(2,8,25,.7); color: var(--ink); box-shadow: inset 0 0 10px rgba(57,130,218,.1);
}
.md-field::placeholder { color: rgba(216,233,255,.45); }
.md-field:focus { outline: none; border-color: #5ED8FF; box-shadow: 0 0 0 3px rgba(49,185,255,.14), inset 0 0 10px rgba(57,130,218,.12); }
.md-login-card .md-btn-row { grid-template-columns: 1fr; gap: 9px; }
.md-login-card .md-btn { min-height: 45px; border-radius: 10px; }
.md-login-card .md-btn.primary { border: 1px solid #FFE49A; box-shadow: 0 4px 0 #9B691D, 0 0 15px rgba(255,209,102,.2); }
.md-login-card .md-btn.info { background: rgba(8,31,70,.86); border: 1.5px solid #42C8FF; color: #DDF6FF; box-shadow: 0 3px 0 #174B78; }
.md-auth-error { color: #FF9B9B; font-weight: 800; font-size: 12px; text-align: center; margin-top: 7px; }
.md-auth-link { display:block; margin:10px auto 0; border:0; background:transparent; color:#8edcff; text-decoration:underline; font:inherit; font-size:12px; min-height:36px; padding:6px 12px; }
.md-auth-sheet-overlay {
  --ink:#F3EEFF;
  --ink-soft:#B9AEDD;
  --gold:#FFD166;
  --gold-deep:#C9932A;
  --coral:#FF6B6B;
  --violet:#8B6AE8;
  position:fixed;
  z-index:120;
  inset:0;
  display:flex;
  align-items:flex-end;
  justify-content:center;
  padding:max(12px,var(--safe-top-eff)) max(12px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));
  background:rgba(5,7,18,.82);
  backdrop-filter:blur(4px);
  color:var(--ink);
}
.md-auth-sheet-overlay,
.md-auth-sheet-overlay * { box-sizing:border-box; }
.md-auth-sheet {
  width:min(100%,420px);
  max-width:100%;
  max-height:min(calc(100dvh - 24px - var(--safe-top-eff) - env(safe-area-inset-bottom)),760px);
  overflow:auto;
  overscroll-behavior:contain;
  border-radius:18px;
  padding:14px;
  background:linear-gradient(180deg,rgba(11,20,43,.98),rgba(5,12,29,.98));
  color:var(--ink);
}
.md-auth-sheet .md-field { width:100%; max-width:100%; min-width:0; margin:0; }
.md-auth-sheet .md-btn.wide { width:100%; max-width:100%; margin:0; }
.md-recovery-code { display:block; width:100%; max-width:100%; margin:4px 0 0; padding:12px 8px; border:1px solid var(--gold); border-radius:10px; background:rgba(7,10,27,.72); color:#fff0a8; font-size:clamp(14px,4.4vw,18px); font-weight:900; letter-spacing:.04em; text-align:center; overflow-wrap:anywhere; user-select:all; }
.md-account-sheet { align-self:center; }
.md-settings-header { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; margin-bottom:10px; }
.md-settings-header-copy { min-width:0; }
.md-settings-header .md-title { margin:0; color:var(--ink); }
.md-settings-header .md-sub { margin:2px 0 0; color:var(--ink-soft); }
.md-settings-player-id { overflow-wrap:anywhere; }
.md-settings-close { flex:0 0 auto; min-width:44px; width:44px; height:44px; padding:0; margin:0; }
.md-settings-section { width:100%; min-width:0; margin:10px 0 0; padding:12px; border:1px solid rgba(255,209,102,.28); border-radius:14px; background:rgba(5,15,38,.58); overflow:hidden; }
.md-settings-section-head { margin-bottom:9px; }
.md-settings-section-head .md-title { margin:0; color:var(--ink); font-size:16px; }
.md-settings-section-head .md-sub { margin:2px 0 0; color:var(--ink-soft); font-size:11px; line-height:1.35; }
.md-settings-sound { margin:0; padding:0; border:0; background:transparent; }
.md-settings-stack { display:flex; flex-direction:column; gap:8px; min-width:0; }
.md-hub-more-grid button { position:relative; }
.md-hub-more-new { position:absolute; top:2px; right:2px; padding:1px 5px; border-radius:999px; font-size:9px; font-style:normal; font-weight:700; background:#FF6B6B; color:#fff; }
.md-settings-menu { display:flex; flex-direction:column; gap:8px; margin-top:10px; }
.md-settings-row { display:flex; align-items:center; gap:10px; width:100%; min-height:58px; padding:10px 12px; text-align:left; color:inherit; font:inherit; cursor:pointer; border:1px solid rgba(255,209,102,.28); border-radius:12px; background:rgba(5,15,38,.58); }
.md-settings-row:active { background:rgba(139,106,232,.28); }
.md-settings-row.is-alert { border-color:#FF6B6B; }
.md-settings-row-icon { flex:0 0 auto; font-size:22px; line-height:1; }
.md-settings-row-copy { flex:1 1 auto; min-width:0; display:flex; flex-direction:column; }
.md-settings-row-copy strong { font-size:14px; }
.md-settings-row-copy small { font-size:11px; color:var(--ink-soft); overflow-wrap:anywhere; }
.md-settings-row-badge { flex:0 0 auto; padding:2px 8px; border-radius:999px; font-size:10px; font-weight:700; background:#FF6B6B; color:#fff; }
.md-settings-row-chev { flex:0 0 auto; font-size:20px; color:var(--ink-soft); }
.md-settings-logout { margin-top:10px; padding-top:12px; border-top:1px solid rgba(255,209,102,.2); }
.md-settings-sync { margin:0; font-size:13px; }
.md-settings-sync.status-saved { color:#7BD88F; }
.md-settings-sync.status-saving { color:var(--gold); }
.md-settings-sync.status-failed { color:#FF6B6B; font-weight:700; }
.md-info-page { position:fixed; inset:0; z-index:130; display:flex; flex-direction:column; background:#0b0818; color:var(--ink,#F3EEFF); padding:max(10px,var(--safe-top-eff)) max(12px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left)); }
.md-info-page, .md-info-page * { box-sizing:border-box; }
.md-info-page { max-width:430px; margin:0 auto; }
@media (min-width:431px) and (max-width:700px) { .md-info-page { max-width:700px; } }
@media (min-width:701px) { .md-info-page { max-width:820px; } }
.md-info-header.md-character-page-title { padding-bottom:10px; border-bottom:1px solid rgba(255,209,102,.28); }
.md-info-header h1 { font-size:20px; padding:3px 8px; text-align:center; overflow-wrap:anywhere; }
.md-info-sub { margin:6px 0 10px; text-align:center; font-size:11px; color:var(--ink-soft,#B9AEDD); }
.md-info-header { display:flex; align-items:center; gap:10px; padding-bottom:10px; border-bottom:1px solid rgba(255,209,102,.28); }
.md-info-header-copy { flex:1 1 auto; min-width:0; }
.md-info-header .md-title { margin:0; font-size:18px; color:var(--ink,#F3EEFF); overflow-wrap:anywhere; }
.md-info-header .md-sub { margin:2px 0 0; font-size:11px; color:var(--ink-soft,#B9AEDD); }
.md-info-back, .md-info-close { flex:0 0 auto; min-width:44px; width:44px; height:44px; padding:0; margin:0; }
.md-info-page .md-info-header .md-info-close { position:absolute; top:max(0px,var(--safe-top-eff)); right:0; z-index:2; }
.md-info-page .md-info-header { position:static; display:grid; grid-template-columns:54px minmax(0,1fr) 54px; gap:0; padding-right:0; }
.md-info-page .md-info-header h1 { grid-column:2; justify-self:center; min-width:0; max-width:100%; text-align:center; line-height:1.2; }
.md-info-page .md-info-header > button:first-child { grid-column:1; justify-self:start; }
.md-info-page .md-info-header .md-info-close { grid-column:3; justify-self:end; }
.md-info-body { flex:1 1 auto; min-height:0; overflow-y:auto; -webkit-overflow-scrolling:touch; padding:12px 2px 24px; }
.md-info-group { margin:0 0 14px; }
.md-info-group-title { margin:0 0 6px; font-size:12px; letter-spacing:.04em; color:var(--gold,#FFD166); }
.md-info-card { display:flex; align-items:center; gap:10px; width:100%; min-height:56px; margin:0 0 8px; padding:10px 12px; text-align:left; color:inherit; font:inherit; cursor:pointer; border:1px solid rgba(255,209,102,.28); border-radius:12px; background:rgba(18,12,34,.82); }
.md-info-card:active { background:rgba(139,106,232,.28); }
.md-info-card-icon { flex:0 0 32px; width:32px; height:32px; display:inline-flex; align-items:center; justify-content:center; font-size:24px; line-height:1; }
.md-info-card-icon img { display:block; width:32px; height:32px; object-fit:contain; }
.md-info-card-icon.is-fallback { font-size:24px; }
.md-info-card-copy { flex:1 1 auto; min-width:0; display:flex; flex-direction:column; }
.md-info-card-copy strong { font-size:14px; }
.md-info-card-copy small { font-size:11px; color:var(--ink-soft,#B9AEDD); overflow-wrap:anywhere; }
.md-info-badge { flex:0 0 auto; padding:2px 8px; border-radius:999px; font-size:10px; border:1px solid rgba(185,174,221,.5); color:var(--ink-soft,#B9AEDD); }
.md-info-badge.is-new { background:#FF6B6B; border-color:#FF6B6B; color:#fff; font-weight:700; }
.md-info-tabs { display:flex; gap:6px; margin:0 0 10px; }
.md-info-tab { flex:1 1 0; min-height:40px; padding:6px 4px; font:inherit; font-size:12px; color:var(--ink-soft,#B9AEDD); background:rgba(18,12,34,.82); border:1px solid rgba(255,209,102,.28); border-radius:10px; cursor:pointer; }
.md-info-tab.is-active { color:#1b1230; background:var(--gold,#FFD166); border-color:var(--gold,#FFD166); font-weight:700; }
.md-info-entry { margin:0 0 10px; padding:12px; border:1px solid rgba(255,209,102,.28); border-radius:12px; background:rgba(18,12,34,.82); }
.md-info-entry.is-latest { border-color:var(--gold,#FFD166); }
.md-info-entry-head { display:flex; justify-content:space-between; gap:8px; font-size:11px; color:var(--ink-soft,#B9AEDD); }
.md-info-ver { color:var(--gold,#FFD166); font-weight:700; }
.md-info-entry-title { margin:4px 0 6px; font-size:15px; }
.md-info-list { margin:0; padding-left:18px; font-size:13px; line-height:1.5; }
.md-info-road-group { margin:0 0 12px; }
.md-info-road-title { margin:0 0 6px; font-size:13px; }
.md-info-road-title.status-completed { color:#7BD88F; }
.md-info-road-title.status-in_progress { color:var(--gold,#FFD166); }
.md-info-road-title.status-planned { color:var(--ink-soft,#B9AEDD); }
.md-info-road-row { display:flex; flex-direction:column; margin:0 0 6px; padding:8px 10px; border-radius:10px; background:rgba(18,12,34,.82); border:1px solid rgba(255,209,102,.18); font-size:13px; }
.md-info-road-row span { font-size:11px; color:var(--ink-soft,#B9AEDD); }
.md-info-note { font-size:11px; color:var(--ink-soft,#B9AEDD); }
.md-info-meta { display:flex; flex-wrap:wrap; gap:6px 12px; margin:0 0 8px; font-size:11px; color:var(--ink-soft,#B9AEDD); }
.md-info-draft { margin:0 0 10px; padding:8px 10px; font-size:12px; border-radius:10px; border:1px dashed rgba(255,209,102,.5); color:var(--gold,#FFD166); }
.md-info-block { margin:0 0 12px; }
.md-info-acc-item { margin:0 0 8px; border:1px solid rgba(255,209,102,.28); border-radius:12px; background:rgba(18,12,34,.82); overflow:hidden; }
.md-info-acc-item.is-open { border-color:rgba(255,209,102,.6); }
.md-info-acc-head { display:flex; align-items:center; justify-content:space-between; gap:8px; width:100%; min-height:46px; padding:10px 12px; text-align:left; color:var(--gold,#FFD166); font:inherit; font-size:14px; font-weight:700; cursor:pointer; background:transparent; border:0; }
.md-info-acc-arrow { flex:0 0 auto; font-size:14px; }
.md-info-acc-body { padding:0 12px 10px; }
.md-info-acc-body p { margin:0 0 6px; font-size:13px; line-height:1.55; overflow-wrap:anywhere; }
.md-info-rows { margin:0 0 6px; padding:0; border:1px solid rgba(255,209,102,.18); border-radius:10px; overflow:hidden; }
.md-info-row { display:flex; gap:10px; justify-content:space-between; padding:7px 10px; font-size:12px; line-height:1.45; border-bottom:1px solid rgba(255,255,255,.06); }
.md-info-row:last-child { border-bottom:0; }
.md-info-row dt { flex:0 0 36%; margin:0; color:var(--ink-soft,#B9AEDD); overflow-wrap:anywhere; }
.md-info-row dd { flex:1 1 auto; margin:0; text-align:right; overflow-wrap:anywhere; }
.md-info-block h4 { margin:0 0 4px; font-size:14px; color:var(--gold,#FFD166); }
.md-info-block p { margin:0 0 6px; font-size:13px; line-height:1.55; overflow-wrap:anywhere; }
.md-info-reserved { display:flex; flex-direction:column; align-items:center; gap:8px; padding:36px 16px; text-align:center; color:var(--ink-soft,#B9AEDD); }
.md-info-reserved-icon { font-size:40px; }
.md-info-entry-title, .md-info-list { overflow-wrap:anywhere; }
.md-settings-actions { display:grid; grid-template-columns:1fr 1fr; gap:8px; min-width:0; }
.md-settings-message { margin:10px 0 0; }
.md-sound-row { padding:8px 0; border-top:1px solid rgba(153,190,237,.16); min-width:0; }
.md-sound-row:first-of-type { border-top:0; padding-top:0; }
.md-sound-row:last-of-type { padding-bottom:0; }
.md-sound-row-head { display:flex; align-items:center; justify-content:space-between; gap:8px; color:#e8f4ff; font-size:13px; }
.md-sound-row-head span { color:#ffd978; font-variant-numeric:tabular-nums; font-weight:900; }
.md-sound-row-controls { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:8px; margin-top:6px; min-width:0; }
.md-sound-slider { width:100%; min-width:0; max-width:100%; accent-color:#ffd166; cursor:pointer; }
.md-sound-mute { display:flex; align-items:center; gap:5px; min-height:36px; color:#c9dbf5; font-size:11px; font-weight:800; white-space:nowrap; cursor:pointer; }
.md-sound-mute input { width:18px; height:18px; flex:0 0 18px; margin:0; accent-color:#ffd166; }
@media (max-width:380px) {
  .md-auth-sheet { padding:12px; border-radius:16px; }
  .md-settings-section { padding:10px; }
  .md-settings-actions { grid-template-columns:1fr; }
  .md-sound-row-controls { gap:6px; }
  .md-sound-mute { font-size:10px; }
}
.md-hint { font-size: 10.5px; color: #AFC7E8; font-weight: 700; line-height: 1.45; margin: 11px 0 0; text-align: center; }
.md-remember-password {
  display: flex; align-items: center; gap: 9px; width: fit-content; margin: 11px 0 2px;
  color: #C8DCF7; font-size: 11.5px; font-weight: 800; cursor: pointer; user-select: none;
}
.md-remember-password input {
  position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none;
}
.md-remember-check {
  width: 21px; height: 21px; flex: 0 0 21px; position: relative;
  border: 1.5px solid #69A9EE; border-radius: 5px;
  background: rgba(1,7,24,.86); box-shadow: inset 0 0 7px rgba(45,148,255,.2);
}
.md-remember-password input:checked + .md-remember-check {
  border-color: #FFE49A;
  background: linear-gradient(180deg, #FFE8A3, #DFA739);
  box-shadow: inset 0 0 0 2px #A66C17, 0 0 10px rgba(255,209,102,.34);
}
.md-remember-password input:checked + .md-remember-check::after {
  content: "✓"; position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  color: #211430; font-size: 15px; font-weight: 900; line-height: 1;
}
.md-remember-password input:focus-visible + .md-remember-check {
  outline: 2px solid #5ED8FF; outline-offset: 2px;
}
.md-remember-password input:disabled + .md-remember-check,
.md-remember-password input:disabled + .md-remember-check + span { opacity: .5; }

/* LOGIN ORNAMENT PASS
   Makes the real HTML controls match the approved login mockup more closely.
   Kept as CSS (not baked into the background) so inputs/buttons remain accessible. */
.md-login-card .md-field {
  border-radius: 4px;
  clip-path: polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px);
  padding-left: 58px;
  background-color: rgba(1, 7, 24, .84);
  background-repeat: no-repeat;
  background-position: 19px center;
  background-size: 23px 23px;
  box-shadow: inset 0 0 0 1px rgba(95, 151, 219, .24), inset 0 0 18px rgba(34, 115, 214, .12);
}
.md-login-card input:not([type="password"]).md-field {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23FFD166' d='M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-5 0-9 2.5-9 5.5V22h18v-2.5C21 16.5 17 14 12 14Z'/%3E%3C/svg%3E");
}
.md-login-card input[type="password"].md-field {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23FFD166' d='M17 9h-1V7A4 4 0 0 0 8 7v2H7a2 2 0 0 0-2 2v9h14v-9a2 2 0 0 0-2-2Zm-7-2a2 2 0 0 1 4 0v2h-4V7Zm3 8.7V18h-2v-2.3a2 2 0 1 1 2 0Z'/%3E%3C/svg%3E");
}
.md-login-card .md-btn {
  position: relative; overflow: hidden; border-radius: 4px;
  clip-path: polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px);
  letter-spacing: .2px;
}
.md-login-card .md-btn::before,
.md-login-card .md-btn::after {
  content: "◆"; position: absolute; top: 50%; transform: translateY(-50%);
  font-size: 10px; line-height: 1;
}
.md-login-card .md-btn::before { left: 16px; }
.md-login-card .md-btn::after { right: 16px; }
.md-login-card .md-btn.primary {
  color: #231536;
  background:
    linear-gradient(110deg, rgba(255,255,255,.3), transparent 24% 76%, rgba(255,255,255,.2)),
    linear-gradient(180deg, #FFE8A3 0%, #FFD166 58%, #E5A936 100%);
  border: 2px solid #FFF0B1;
  box-shadow: inset 0 0 0 2px #D39324, inset 0 0 12px rgba(255,255,255,.28), 0 5px 0 #845312, 0 0 17px rgba(255,209,102,.28);
}
.md-login-card .md-btn.primary::before,
.md-login-card .md-btn.primary::after { color: #9A6416; }
.md-login-card .md-btn.info {
  color: #DDF6FF;
  background: linear-gradient(180deg, rgba(11,48,96,.98), rgba(5,24,58,.98));
  border: 2px solid #55D7FF;
  box-shadow: inset 0 0 0 2px #155589, inset 0 0 18px rgba(36,177,255,.12), 0 5px 0 #08375F, 0 0 14px rgba(38,190,255,.22);
}
.md-login-card .md-btn.info::before,
.md-login-card .md-btn.info::after { color: #61E2FF; text-shadow: 0 0 7px #22BFFF; }

@media (max-height: 680px) {
  .md-login-wrap { justify-content: flex-start; padding-top: 16px; }
  .md-login-emblem { width: 68px; height: 68px; border-radius: 17px; }
  .md-login-brand { padding-bottom: 7px !important; }
  .md-login-card { padding: 12px 15px; }
}

/* FIRST-PERSON CHARACTER SELECT
   The generated background is the next physical space beyond login-background.webp.
   Motion stays in lightweight CSS layers: camera push, rune glow, fog and particles. */
.md-character-select-wrap {
  flex: 1 1 auto; min-height: 0; max-height:100%; display: flex; flex-direction: column; justify-content: center;
  padding: 18px 16px 20px; position: relative; z-index: 1; isolation: isolate; overflow:hidden;
  background: #071126;
}
.md-character-select-wrap::before,
.md-character-select-wrap::after {
  content: ""; position: absolute; inset: -3%; pointer-events: none;
  background-position: center; background-size: cover; background-repeat: no-repeat;
}
.md-character-select-wrap::before {
  z-index: 0;
  background-image:
    linear-gradient(180deg, rgba(3,7,20,.08), rgba(3,8,25,.22) 43%, rgba(2,6,19,.46)),
    url("ui/character-select-background.webp");
  transform: scale(1.02);
  animation: md-character-camera-idle 11s ease-in-out infinite alternate;
}
.md-character-select-wrap::after {
  z-index: 1; opacity: 0;
  background-image:
    linear-gradient(180deg, rgba(5,8,24,.08), rgba(5,8,24,.34) 58%, rgba(5,8,24,.54)),
    url("ui/login-background.webp");
}
.md-character-select-wrap.is-entering::before {
  animation:
    md-character-depth-enter 1.9s cubic-bezier(.22,.72,.18,1) both,
    md-character-camera-idle 11s 1.9s ease-in-out infinite alternate;
}
.md-character-select-wrap.is-entering::after {
  animation: md-character-login-bridge 1.9s cubic-bezier(.22,.72,.18,1) both;
}
.md-character-atmosphere { position: absolute; inset: 0; z-index: 2; overflow: hidden; pointer-events: none; }
.md-character-door-glow {
  position: absolute; width: 58%; height: 47%; left: 21%; top: 2%; opacity: .5;
  background: radial-gradient(ellipse, rgba(22,188,255,.34) 0%, rgba(17,103,218,.13) 38%, transparent 72%);
  filter: blur(8px); animation: md-character-glow 3.4s ease-in-out infinite;
}
.md-character-torch-glow {
  position: absolute; inset: 0; opacity: .38; mix-blend-mode: screen;
  background:
    radial-gradient(circle at 13% 23%, rgba(255,174,53,.48), transparent 12%),
    radial-gradient(circle at 87% 23%, rgba(255,174,53,.48), transparent 12%),
    radial-gradient(circle at 25% 43%, rgba(34,188,255,.32), transparent 10%),
    radial-gradient(circle at 75% 43%, rgba(34,188,255,.32), transparent 10%);
  animation: md-character-torch-flicker 1.45s steps(4,end) infinite;
}
.md-character-fog {
  position: absolute; left: -35%; width: 170%; height: 24%; border-radius: 50%; opacity: .2;
  background:
    radial-gradient(ellipse at 22% 55%, rgba(167,211,255,.5), transparent 30%),
    radial-gradient(ellipse at 57% 46%, rgba(105,175,242,.4), transparent 32%),
    radial-gradient(ellipse at 82% 58%, rgba(158,209,255,.42), transparent 28%);
  filter: blur(18px);
}
.md-character-fog-a { bottom: 15%; opacity: .3; animation: md-character-fog-drift 9s ease-in-out infinite alternate; }
.md-character-fog-b { bottom: 38%; opacity: .18; transform: scaleX(-1); animation: md-character-fog-drift 12s -4s ease-in-out infinite alternate-reverse; }
.md-character-particles {
  position: absolute; inset: -12% 0 0; opacity: .72;
  background-image:
    radial-gradient(circle, #6BE6FF 0 1px, transparent 1.8px),
    radial-gradient(circle, #24AFFF 0 1.2px, transparent 2px),
    radial-gradient(circle, rgba(255,222,132,.9) 0 .8px, transparent 1.7px);
  background-position: 12px 18px, 54px 82px, 27px 46px;
  background-size: 91px 119px, 137px 163px, 173px 211px;
  animation: md-character-particles-rise 10s linear infinite;
}
.md-character-select-wrap > :not(.md-character-atmosphere) { position: relative; z-index: 3; }
.md-character-select-wrap.is-entering > :not(.md-character-atmosphere) {
  animation: md-character-ui-enter .86s 1.05s ease-out both;
}
.md-character-select-title { padding: 0 0 11px; filter: drop-shadow(0 3px 8px rgba(0,0,0,.9)); }
.md-character-select-title h1 { font-size: 27px !important; color: #FFE49A; }
.md-character-select-title p { color: #D8E9FF; text-shadow: 0 2px 5px #030716; }
.md-character-slot-list { gap: 9px !important; }
.md-character-select-wrap .md-charselect-slot {
  min-height: 78px; padding: 13px 14px;
  background: linear-gradient(180deg, rgba(8,20,48,.92), rgba(4,11,31,.95));
  border: 1.5px solid #D4A63D;
  box-shadow: inset 0 0 18px rgba(45,148,255,.1), 0 7px 18px rgba(0,0,0,.44), 0 0 0 1px rgba(54,197,255,.12);
  backdrop-filter: blur(6px);
}
.md-charselect-crest {
  width: 46px; height: 46px; flex: 0 0 46px; display: flex; align-items: center; justify-content: center;
  border-radius: 12px; border: 1.5px solid #E6B84F; color: #8EEBFF;
  font-family: 'Baloo 2'; font-size: 29px; font-weight: 800;
  background: radial-gradient(circle, rgba(24,140,255,.35), rgba(2,12,38,.94) 68%);
  box-shadow: inset 0 0 12px rgba(66,200,255,.2), 0 0 12px rgba(32,185,255,.22);
  text-shadow: 0 0 8px #24B7FF;
}
.md-character-select-wrap .md-charselect-slot .md-btn.primary {
  border: 1px solid #FFF0B1; box-shadow: 0 4px 0 #805113, 0 0 12px rgba(255,209,102,.19);
}
.md-character-select-wrap .md-charselect-slot > .md-btn.primary {
  background: linear-gradient(180deg, rgba(12,49,96,.98), rgba(5,24,58,.98));
  border: 1.5px solid #4DD3FF; color: #E2F7FF;
  box-shadow: 0 4px 0 #08375F, inset 0 0 13px rgba(36,177,255,.12);
}
.md-character-select-wrap .md-charselect-slot .md-btn.primary.wide:not(:only-child) {
  background: linear-gradient(180deg, #FFE8A3, #FFD166);
  border-color: #FFF0B1; color: #231536; box-shadow: 0 4px 0 #805113;
}
.md-character-logout { margin-top: 13px !important; background: rgba(5,15,38,.86) !important; border: 1px solid rgba(118,167,225,.58) !important; }

@keyframes md-character-login-bridge {
  0% { opacity: 1; transform: scale(1.13) translateY(1.8%); filter: blur(.7px); }
  58% { opacity: .64; }
  100% { opacity: 0; transform: scale(1.27) translateY(3.5%); filter: blur(1.7px); }
}
@keyframes md-login-walk-forward {
  0% { transform: scale(1); filter: brightness(1) blur(0); }
  100% { transform: scale(1.13) translateY(1.8%); filter: brightness(.76) blur(.7px); }
}
@keyframes md-login-ui-depart {
  0% { opacity: 1; transform: translateY(0); }
  100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes md-character-depth-enter {
  0% { opacity: .2; transform: scale(.94) translateY(-2%); filter: brightness(.55) blur(1px); }
  100% { opacity: 1; transform: scale(1.02); filter: brightness(1) blur(0); }
}
@keyframes md-character-camera-idle {
  0% { transform: scale(1.02) translate3d(0,0,0); }
  100% { transform: scale(1.07) translate3d(0,-.8%,0); }
}
@keyframes md-character-ui-enter {
  0% { opacity: 0; transform: translateY(18px); }
  100% { opacity: 1; transform: translateY(0); }
}
@keyframes md-character-glow {
  0%,100% { opacity: .32; transform: scale(.94); }
  50% { opacity: .63; transform: scale(1.06); }
}
@keyframes md-character-torch-flicker {
  0%,100% { opacity: .27; filter: brightness(.88); }
  33% { opacity: .48; filter: brightness(1.22); }
  67% { opacity: .34; filter: brightness(1.02); }
}
@keyframes md-character-fog-drift {
  0% { transform: translate3d(-5%,0,0) scaleY(.82); }
  100% { transform: translate3d(6%,2%,0) scaleY(1.08); }
}
@keyframes md-character-particles-rise {
  from { transform: translateY(7%); }
  to { transform: translateY(-7%); }
}

@media (max-height: 680px) {
  .md-character-select-wrap { justify-content: flex-start; padding-top: 13px; }
  .md-character-select-title { padding-bottom: 7px; }
  .md-character-select-title h1 { font-size: 24px !important; }
  .md-character-select-wrap .md-charselect-slot { min-height: 70px; padding: 10px 12px; }
  .md-character-logout { margin-top: 9px !important; }
}
@media (prefers-reduced-motion: reduce) {
  .md-character-select-wrap::before,
  .md-character-select-wrap::after,
  .md-character-select-wrap.is-entering::before,
  .md-character-select-wrap.is-entering::after,
  .md-character-select-wrap.is-entering > :not(.md-character-atmosphere),
  .md-login-wrap.is-departing,
  .md-login-wrap.is-departing .md-login-brand,
  .md-login-wrap.is-departing .md-login-card,
  .md-character-door-glow,
  .md-character-torch-glow,
  .md-character-fog,
  .md-character-particles,
  .md-root-dungeon::before,
  .md-root-town::before,
  .md-town-leaderboard img,
  .md-town-notice,
  .md-hub-world::before,
  .md-hub-hotspot,
  .md-hub-icon-btn i,
  .md-hub-more-panel { animation: none !important; }
  .md-character-select-wrap::after { opacity: 0; }
  .md-login-wrap.is-departing .md-login-brand,
  .md-login-wrap.is-departing .md-login-card { opacity: .35; transition: opacity .18s ease; }
}

.md-inv-item.epic { border-left-color: var(--legendary); }

/* stage select dropdown */
.md-select {
  width: 100%; border: 1.5px solid var(--gold-deep); border-radius: 12px; padding: 12px 14px;
  font-family: 'Baloo 2'; font-weight: 800; font-size: 14px; background: rgba(0,0,0,0.35); color: var(--ink);
  appearance: none; -webkit-appearance: none;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23FFD166'><path d='M7 10l5 5 5-5z'/></svg>");
  background-repeat: no-repeat; background-position: right 12px center; background-size: 18px;
}
.md-select:focus { outline: none; border-color: var(--gold); }
.md-select option { background: var(--bg-mid); color: var(--ink); }
.md-select option:disabled { color: rgba(255,255,255,0.35); }
.md-floor-slider { display: flex; gap: 8px; overflow-x: auto; padding: 4px 2px 8px; scroll-snap-type: x proximity; -webkit-overflow-scrolling: touch; }
.md-floor-chip { flex: 0 0 auto; scroll-snap-align: center; min-width: 62px; padding: 10px 6px; border-radius: 12px; border: 1.5px solid rgba(255,209,102,0.3); background: var(--panel); color: var(--ink); text-align: center; font-weight: 800; font-size: 12px; cursor: pointer; }
.md-floor-chip.selected { border-color: var(--gold); background: rgba(255,209,102,0.16); box-shadow: 0 0 0 2px var(--gold-glow); }
.md-floor-chip.locked { opacity: 0.45; cursor: not-allowed; }
.md-floor-chip .sub { display:block; font-size: 9px; color: var(--ink-soft); font-weight: 700; margin-top: 2px; }
.md-map-bars { display: flex; flex-direction: column; gap: 6px; margin-bottom: 10px; }
.md-monster-board .md-sprite-wrap { transform-origin: center bottom; }

/* floating quick-access buttons (shop / character / bag) */
.md-fab-stack {
  position: absolute; right: 10px; top: 50%; transform: translateY(-50%);
  display: flex; flex-direction: column; gap: 10px; z-index: 15;
}
.md-fab {
  width: 46px; height: 46px; border-radius: 50%; border: 1.5px solid var(--gold-deep);
  background: var(--panel); color: var(--ink); display: flex; align-items: center; justify-content: center;
  font-size: 20px; cursor: pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.4); backdrop-filter: blur(2px);
  transition: transform 0.08s ease;
}
.md-fab:active { transform: scale(0.92); }
.md-fab.active { border-color: var(--gold); box-shadow: 0 0 0 2px var(--gold-glow), 0 4px 10px rgba(0,0,0,0.4); }
.md-fab-icon { line-height: 1; }

/* Pet V2 page: PNGs provide the ornamental presentation while CSS owns all
   layout, labels, progress values and tap targets. */
.md-pet-page { flex:1 1 auto; min-width:0; min-height:0; max-height:100%; overflow-x:hidden; overflow-y:hidden; }
.md-pet-page > .md-hub-dock { flex:0 0 auto; min-height:var(--md-dock-height); margin-top:auto; }
.md-pet-page > .md-hub-dock button { min-height:var(--md-dock-hit); }
/* Friend V1 page shell — same full-height/safe-area/dock-at-bottom treatment as
   .md-pet-page above, so GameDock never overlaps content or sits above the safe area. */
.md-friend-page { flex:1 1 auto; min-width:0; min-height:0; max-height:100%; overflow:hidden; }
.md-friend-page > .md-hub-dock { flex:0 0 auto; min-height:var(--md-dock-height); margin-top:auto; }
.md-friend-page > .md-hub-dock button { min-height:var(--md-dock-hit); }
/* Chat V1 page shell — identical treatment to .md-friend-page above (itself mirroring
   .md-pet-page), so Chat's GameDock gets the same full-height/safe-area/dock-at-bottom
   behavior with no page-specific nav bar. */
.md-chat-page { flex:1 1 auto; min-width:0; min-height:0; max-height:100%; overflow:hidden; }
.md-chat-page > .md-hub-dock { flex:0 0 auto; min-height:var(--md-dock-height); margin-top:auto; }
.md-chat-page > .md-hub-dock button { min-height:var(--md-dock-hit); }
/* Guild V1 page shell — identical treatment to .md-chat-page/.md-friend-page above
   (itself mirroring .md-pet-page). */
.md-guild-page { min-width:0; min-height:0; overflow-x:hidden; overflow-y:auto; }
.md-guild-page > .md-hub-dock { flex:0 0 auto; min-height:var(--md-dock-height); margin-top:auto; }
.md-guild-page > .md-hub-dock button { min-height:var(--md-dock-hit); }
.md-pet-card { padding: 8px 6px 10px; overflow: hidden; }
.md-pet-page > .md-pet-card { flex:1 1 auto; min-height:0; overflow-y:auto; overscroll-behavior:contain; }
.md-friend-page > .md-card:last-of-type { flex:1 1 auto; min-height:0; overflow-y:auto !important; overscroll-behavior:contain; }
.md-chat-scroll-panel { min-height:0; overflow-y:auto; overscroll-behavior:contain; }
.md-pet-ui-art {
  background-image: var(--pet-ui-image, none);
  background-repeat: no-repeat;
  background-position: center;
  background-size: 100% 100%;
}
.md-pet-layout { display: grid; grid-template-columns: minmax(0, 1fr) 88px; gap: 6px; min-width: 0; align-items: start; }
.md-pet-roster {
  grid-column: 2; grid-row: 1; display: flex; flex-direction: column; gap: 7px; max-height: 510px; overflow-y: auto;
  overscroll-behavior: contain; scrollbar-width: thin; padding: 2px 2px 2px 0;
}
.md-pet-roster-item {
  width: 100%; min-height: 104px; border: 1px solid rgba(255,209,102,.22); border-radius: 10px;
  background: rgba(8,11,28,.72); color: var(--ink); padding: 6px 4px; cursor: pointer;
  display: grid; grid-template-columns: minmax(0,1fr); align-items: center; justify-items: center; gap: 2px;
  position: relative; text-align: center; font: inherit;
}
.md-pet-roster-item.selected { border-color: var(--gold); background: rgba(255,209,102,.12); box-shadow: 0 0 0 1px rgba(255,209,102,.22), 0 0 12px rgba(255,209,102,.14); }
.md-pet-roster-item.active { box-shadow: inset 0 0 0 1px rgba(76,175,125,.5); }
.md-pet-roster-item.selected.active { box-shadow: inset 0 0 0 1px rgba(76,175,125,.55), 0 0 0 1px rgba(255,209,102,.22), 0 0 12px rgba(255,209,102,.14); }
.md-pet-roster-icon { font-size: 24px; text-align: center; display:flex; align-items:center; justify-content:center; }
.md-pet-avatar { width:var(--pet-avatar-size,40px); height:var(--pet-avatar-size,40px); flex:0 0 var(--pet-avatar-size,40px); display:inline-flex; align-items:center; justify-content:center; object-fit:contain; vertical-align:middle; font-size:calc(var(--pet-avatar-size,40px) * .65); line-height:1; }
.md-arena-card-pet { display:flex; align-items:center; justify-content:flex-end; gap:6px; }
.md-arena-card-pet > span { min-width:0; overflow-wrap:anywhere; }
.md-pet-detail-avatar { position:absolute; top:0; left:0; z-index:3; }
.md-pet-roster-copy { min-width: 0; width:100%; display: flex; flex-direction: column; }
.md-pet-roster-copy strong { font: 800 10px/1.2 'Baloo 2'; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.md-pet-roster-copy small { color: var(--ink-soft); font-size: 8.5px; line-height: 1.25; }
.md-pet-active-dot { position: absolute; right: 4px; top: 3px; color: var(--leaf); font-size: 8px; }
.md-pet-detail { grid-column: 1; grid-row: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.md-pet-profile {
  width: 100%; min-height: 0; aspect-ratio: 2 / 3; position: relative; z-index: 0; overflow: visible; padding: 0;
  isolation: isolate;
}
.md-pet-showcase {
  position: absolute; z-index: 0; left: 14%; top: 5.5%; width: 72%; height: 40%;
  display: flex; align-items: center; justify-content: center;
}
.md-pet-star-aura {
  position: absolute; z-index: 1; width: 105%; max-width: 250px; height: auto; left: 50%; top: 50%;
  transform: translate(-50%, -50%); pointer-events: none; user-select: none;
}
.md-pet-profile-sprite { position: relative; z-index: 2; max-width: 100%; }
.md-pet-profile-fallback, .md-pet-profile-sprite.md-frame-sprite-fallback { position: relative; z-index: 2; font-size: 92px; display: flex; align-items: center; justify-content: center; filter: drop-shadow(0 6px 8px rgba(0,0,0,.45)); }
.md-pet-profile > :not(.md-pet-showcase) { position: relative; z-index: 3; }
.md-pet-name-row {
  position: absolute !important; left: 15%; top: 46.5%; width: 70%; height: 8%;
  display: flex; align-items: center; justify-content: center; color: #fff4cf; padding: 0 5%;
}
.md-pet-name-row > div:first-child { min-width: 0; display: flex; align-items: baseline; justify-content: center; gap: 7px; text-align: center; }
.md-pet-name-row strong { font: 800 17px/1 'Baloo 2'; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.md-pet-name-row span { flex: 0 0 auto; color: var(--ink-soft); font-size: 9px; }
.md-pet-role { position: absolute !important; right: 13.5%; top: 56.8%; width: 15%; height: 11%; min-width: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0; font-size: 8px; line-height: 1; font-weight: 800; text-align: center; }
.md-pet-role-icon { width: 29px; height: 29px; background-size: contain; }
.md-pet-stars { position: absolute !important; left: 30%; top: 59.4%; width: 40%; height: 6%; display: flex; align-items: center; justify-content: center; gap: 3px; }
.md-pet-star { width: 20px; height: 20px; background-size: contain; opacity: .2; filter: grayscale(1); }
.md-pet-star.earned { opacity: 1; filter: none; }
.md-pet-exp-copy { position: absolute !important; z-index: 5 !important; left: 21%; top: 67.4%; width: 58%; height: 4%; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 0 4%; font-size: 9px; color: #eafffb; text-shadow: 0 1px 2px #001b18; }
.md-pet-exp-copy strong { color: #a8fff2; }
.md-pet-exp-bar {
  position: absolute !important; left: 17%; top: 65.9%; width: 66%; height: 7.5%; overflow: visible;
  background-image: var(--pet-ui-image, none); background-size: 100% 100%; background-repeat: no-repeat;
}
.md-pet-exp-fill { position: absolute; left: 4%; top: 25%; height: 50%; max-width: 92%; background-size: 100% 100%; }
.md-pet-exp-frame { position: absolute; inset: 0; pointer-events: none; }
.md-pet-primary-stats {
  position: absolute !important; left: 20.5%; top: 75.5%; width: 59%; height: 11.5%;
  display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 4%;
}
.md-pet-primary-stats div { min-width: 0; height: 100%; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 1px; background: transparent; }
.md-pet-primary-stats small { color: var(--ink-soft); font-size: 8px; }
.md-pet-primary-stats strong { color: #fff4cf; font: 800 12px/1.2 'Baloo 2'; }
.md-pet-details-panel { min-width: 0; padding: 9px; border: 1px solid rgba(255,209,102,.16); border-radius: 10px; background: rgba(8,11,28,.48); }
.md-pet-detail-tabs { width: 100%; display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; margin-bottom: 8px; }
.md-pet-detail-tabs button {
  min-height: 34px; border: 1px solid rgba(255,209,102,.25); border-radius: 8px; background: rgba(8,11,28,.72);
  color: var(--ink-soft); font: 800 10px 'Baloo 2'; cursor: pointer;
}
.md-pet-detail-tabs button.active { color: var(--gold); border-color: var(--gold); background: rgba(255,209,102,.1); }
.md-pet-tab-content { min-height: 0; margin-bottom: 8px; }
.md-pet-secondary-stats { display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px; }
.md-pet-secondary-stats div {
  display: flex; justify-content: space-between; gap: 6px; padding: 7px 8px; border-radius: 8px;
  background: rgba(255,255,255,.045); font-size: 10px;
}
.md-pet-secondary-stats span { color: var(--ink-soft); }
.md-pet-skill-list { display: flex; flex-direction: column; gap: 6px; }
.md-pet-skill-panel { box-sizing: border-box; width: 100%; min-height: 108px; height: auto; position: relative; padding: 38px 18px 18px; background-size: 100% 100%; overflow: hidden; }
.md-pet-skill-title {
  position: absolute; left: 7px; top: 6px; width: 82px; height: 33px; display: flex; align-items: center;
  justify-content: center; aspect-ratio: 5 / 2; color: #fff4cf; font: 800 9px 'Baloo 2';
}
.md-pet-skill-copy { min-width: 0; width: 100%; display: grid; grid-template-columns: minmax(0,1fr) max-content; align-items: start; gap: 5px 7px; font-size: 9.5px; }
.md-pet-skill-copy strong { min-width: 0; white-space: normal; overflow-wrap: anywhere; }
.md-pet-skill-copy > span { color: var(--gold); font-weight: 800; }
.md-pet-skill-copy p { grid-column: 1/-1; min-width: 0; max-width: 100%; margin: 0; color: var(--ink-soft); line-height: 1.45; white-space: normal; overflow-wrap: anywhere; word-break: normal; }
.md-pet-growth { display: flex; flex-direction: column; gap: 6px; color: var(--ink-soft); font-size: 10px; }
.md-pet-message { color: var(--gold); font-size: 10px; font-weight: 800; text-align: center; }
.md-pet-message.error { color: #ff6b7b; }
.md-pet-actions { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 6px; }
.md-pet-actions > :only-child { grid-column: 1/-1; }
.md-pet-result-exp { background: rgba(92,224,202,.14); color: #c9fff6; }

@media (max-width: 380px) {
  .md-pet-card { padding-inline: 4px; }
  .md-pet-layout { grid-template-columns: minmax(0, 1fr) 72px; gap: 4px; }
  .md-pet-roster-item { grid-template-columns: minmax(0,1fr); min-height: 104px; padding: 4px 3px; }
  .md-pet-roster-icon { font-size: 20px; }
  .md-pet-name-row strong { font-size: 15px; }
  .md-pet-name-row > div:first-child { gap: 4px; }
  .md-pet-role { font-size: 7px; }
  .md-pet-role-icon { width: 25px; height: 25px; }
  .md-pet-star { width: 18px; height: 18px; }
  .md-pet-exp-copy { font-size: 8px; }
  .md-pet-primary-stats strong { font-size: 11px; }
  .md-pet-details-panel { padding: 7px; }
  .md-pet-skill-panel { min-height: 104px; padding: 36px 13px 15px; }
  .md-pet-skill-title { left: 6px; top: 6px; width: 74px; height: 30px; }
  .md-pet-skill-copy { font-size: 8.5px; gap: 4px; }
  .md-pet-img { animation-name: md-pet-idle-mobile; }
  .md-pet-img.attack { transform: scale(1.1); animation: none; }
  .md-pet-img.hurt { animation-name: md-pet-shake-mobile; }
  .md-pet-img.death { transform: scale(1.1); animation: none; }
}

@keyframes md-pet-idle-mobile { 0%,100% { transform: translateY(0) scale(1.1); } 50% { transform: translateY(-4px) scale(1.1); } }
@keyframes md-pet-shake-mobile { 0%,100% { transform: translateX(0) scale(1.1); } 25% { transform: translateX(-5px) scale(1.1); } 75% { transform: translateX(5px) scale(1.1); } }

@media (max-width: 340px) {
  .md-pet-layout { grid-template-columns: minmax(0, 1fr); }
  .md-pet-detail { grid-column: 1; grid-row: 1; }
  .md-pet-roster {
    grid-column: 1; grid-row: 2; max-height: none; flex-direction: row; overflow-x: auto; overflow-y: hidden;
    padding: 2px 0 5px; scroll-snap-type: x proximity;
  }
  .md-pet-roster-item { flex: 0 0 88px; scroll-snap-align: start; }
}

/* pet status readout in combat */
.md-pet-chip {
  display: inline-flex; align-items: center; gap: 4px; font-size: 10.5px; font-weight: 800; color: var(--ink);
  background: rgba(10,6,22,0.55); border: 1.5px solid var(--violet-deep); border-radius: 999px; padding: 4px 10px 4px 6px;
  flex-shrink: 0; white-space: nowrap;
}
.md-pet-chip .cd { color: var(--ink-soft); font-weight: 700; }
.md-pet-chip.ready { border-color: var(--leaf-deep); }

/* Turn Order layout is owned by the Battle V2 header below. These are only the
   dynamic icon accents shared by its four snapshot cells. */
.md-turn-queue-icon {
  width: 20px; height: 20px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
  position: relative; font-size: 11px; background: rgba(255,255,255,0.06); border: 1.5px solid rgba(255,209,102,0.35);
}
.md-turn-queue-icon > img { width: 100%; height: 100%; object-fit: contain; }
.md-turn-queue-icon.elite { border-color: var(--elite); box-shadow: 0 0 6px rgba(255,184,77,.78); }
.md-turn-queue-spawn-slot {
  position: absolute; right: -4px; bottom: -4px; min-width: 12px; height: 12px; padding: 0 2px;
  border: 1px solid #f5d795; border-radius: 999px; background: #7b2737; color: #fff;
  font: 900 8px/10px 'Baloo 2'; text-align: center; box-shadow: 0 1px 3px rgba(0,0,0,.7);
}
.md-turn-queue-item.player .md-turn-queue-icon { border-color: var(--gold); }
.md-turn-queue-item.pet .md-turn-queue-icon { border-color: var(--violet-deep); }
.md-turn-queue-item.monster .md-turn-queue-icon { border-color: var(--coral-deep); }
.md-turn-queue-item.active .md-turn-queue-icon { box-shadow: 0 0 0 2px var(--gold-glow); }

/* The dedicated Battle artwork is the scene presentation. CSS owns only the
   responsive viewport and a light lower veil for control/text readability. */
.md-scene.battle-bg {
  background-color: #071126;
  border-radius: 0 0 18px 18px;
  padding-top: 50px;
}
.md-scene.battle-bg.md-battle-background-art {
  background-image: linear-gradient(180deg, transparent 62%, rgba(2,7,18,.28) 100%), var(--battle-ui-image);
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
}
.md-scene.battle-bg .md-ground {
  height: 30%;
  background: linear-gradient(180deg, transparent, rgba(2,7,18,.18));
  border: 0;
  opacity: 1;
}
.md-scene.battle-bg .md-arena { padding: 6px 6px 12px; min-height: clamp(300px, 52dvh, 430px); overflow: hidden; }
.md-phaser-layer { position:absolute; inset:0; z-index:3; pointer-events:none; }
.md-phaser-battlefield { position:absolute; inset:0; width:100%; height:100%; pointer-events:auto; overflow:hidden; background:transparent !important; }
.md-phaser-battlefield canvas { display:block; width:100%; height:100%; pointer-events:auto; background:transparent !important; }
.md-phaser-battlefield.status-loading { opacity:.98; }
.md-current-turn {
  min-height: 18px; margin: 0 0 2px; text-align: center;
  color: var(--ink-soft); font: 800 10.5px/18px 'Baloo 2';
  text-shadow: 0 1px 2px rgba(0,0,0,.9);
}

/* Battlefield anchors use percentages of the arena itself. This keeps the formation stable
   across phone widths while leaving room for the Hero's widest wing overlays. */
.md-party-board,
.md-monster-board { position: absolute; inset: 0; z-index: 4; pointer-events: none; }
.md-hero-slot,
.md-pet-slot,
.md-monster-slot { position: absolute; pointer-events: auto; }
.md-hero-slot { left: 23%; top: 55%; transform: translate(-50%, -50%); }
.md-pet-slot { left:clamp(64px,19%,104px); top:75%; transform:translate(-50%,-50%) scale(.82); transform-origin:center bottom; max-width:40%; }
.md-pet-slot.flying { top: 68%; }

/* These coordinates are shared centre-bottom ground anchors, not canvas centres.
   Slot 1 is the explicit formation centre used by solo units and Bosses. The
   upper/lower lanes have a little extra diagonal separation for large sprites. */
.md-monster-count-1 .md-monster-slot-1 { left: 79%; top: 50%; }
.md-monster-count-2 .md-monster-slot-0 { left: 85%; top: 63%; }
.md-monster-count-2 .md-monster-slot-1 { left: 79%; top: 50%; }
.md-monster-count-2 .md-monster-slot-2 { left: 75%; top: 41%; }
.md-monster-count-3 .md-monster-slot-0 { left: 86%; top: 70%; }
.md-monster-count-3 .md-monster-slot-1 { left: 79%; top: 50%; }
.md-monster-count-3 .md-monster-slot-2 { left: 72%; top: 30%; }
.md-monster-slot { transform: translateX(-50%); }
.md-monster-slot.flying { transform: translate(-50%, -18px); }
.md-monster-slot-0 { z-index: 3; }
.md-monster-slot-1 { z-index: 2; }
.md-monster-slot-2 { z-index: 1; }
.md-monster-count-1 .md-monster-slot.elite { left: 79%; top: 50%; }

/* Monster scale is based on measured opaque pixels. HP/status are removed from
   normal flow so the unit's bottom edge is always the artwork's actual ground point. */
.md-monster-unit { --monster-height: 68px; --target-marker-width: 86px; width: max-content; height: var(--monster-height); gap: 0; justify-content: flex-end; }
.md-monster-unit.size-small { --monster-height: 52px; --target-marker-width: 70px; }
.md-monster-unit.size-medium { --monster-height: 68px; --target-marker-width: 86px; }
.md-monster-unit.size-large { --monster-height: 84px; --target-marker-width: 108px; }
.md-monster-unit.size-elite { --monster-height: 104px; --target-marker-width: 132px; }
.md-monster-unit > .md-enemy { width: var(--monster-height); height: var(--monster-height); }
.md-monster-unit > .md-cropped-sprite-stage,
.md-monster-unit > .md-enemy { position: relative; z-index: 2; }
.md-target-selected-marker {
  position: absolute; left: 50%; bottom: -9px; z-index: 1;
  width: var(--target-marker-width); aspect-ratio: 2 / 1;
  transform: translateX(-50%); pointer-events: none;
  background-size: 100% 100%;
}
.md-monster-unit.anchor-flying > .md-target-selected-marker { bottom: -27px; }
.md-monster-unit > .md-enemy-hpbar {
  position: absolute; left: 50%; bottom: calc(100% + 22px); transform: translateX(-50%); z-index: 5;
}
.md-monster-unit > .md-unit-status {
  position: absolute; left: 50%; bottom: calc(100% + 3px); transform: translateX(-50%); z-index: 5;
}
.md-monster-unit > .md-sprite-name {
  position: absolute; left: 50%; top: calc(100% + 4px); transform: translateX(-50%); z-index: 5;
}
.md-monster-unit.size-elite > .md-enemy-hpbar { width: 94px; }

@media (max-width: 380px) {
  .md-scene.battle-bg .md-arena { min-height: clamp(286px, 49dvh, 360px); }
  .md-hero-slot { left: 22%; top: 53%; }
  .md-pet-slot { left:clamp(62px,19%,76px); top:75%; transform:translate(-50%,-50%) scale(.8); max-width:42%; }
  .md-pet-slot.flying { top: 69%; }
}
@media (min-width: 431px) and (max-width: 700px) {
  .md-pet-slot { left:clamp(78px,18%,118px); transform:translate(-50%,-50%) scale(.9); max-width:40%; }
}
@media (min-width: 701px) {
  .md-pet-slot { left:clamp(112px,17%,142px); transform:translate(-50%,-50%) scale(.96); max-width:38%; }
}

/* Runtime/status + Dungeon preview QA gate: presentation changes remain UI-only; combat authority stays in Battle Core/Worker. */
/* ---- battle top status bar: level + hp/mp/xp, no longer floats over the arena ---- */
.md-battle-top {
  position: relative; z-index: 6; display: flex; align-items: center; gap: 10px;
  background: linear-gradient(180deg, rgba(32,20,58,0.88), rgba(18,11,34,0.88));
  border: 1.5px solid var(--gold-deep); border-radius: 14px;
  padding: 7px 10px; margin-bottom: 8px; box-shadow: 0 3px 10px rgba(0,0,0,0.3);
}
.md-hud-lv {
  width: 34px; height: 34px; border-radius: 50%; flex-shrink: 0;
  background: radial-gradient(circle at 35% 30%, #FFE49A, var(--gold-deep));
  border: 2px solid #2B1B08; color: #2B1B08; font-family: 'Baloo 2'; font-weight: 800; font-size: 15px;
  display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 4px rgba(0,0,0,0.4);
}
.md-hud-bars { display: flex; flex-direction: column; gap: 3px; flex: 1; min-width: 0; }
.md-hud-row { display: flex; align-items: center; gap: 5px; }
.md-hud-label { font-family: 'Baloo 2'; font-size: 8.5px; font-weight: 800; color: var(--ink-soft); width: 16px; flex-shrink: 0; }
.md-hud-track { position: relative; flex: 1; height: 10px; border-radius: 5px; background: rgba(0,0,0,0.55); border: 1px solid rgba(0,0,0,0.6); overflow: hidden; }
.md-hud-track.xp { height: 4px; background: rgba(0,0,0,0.4); margin-left: 21px; }
.md-hud-fill { height: 100%; transition: width 0.4s ease; }
.md-hud-track.hp .md-hud-fill { background: linear-gradient(90deg, #FF8A5B, #E03A3A); }
.md-hud-track.mp .md-hud-fill { background: linear-gradient(90deg, #5B9CFF, #2C5FDB); }
.md-hud-track.xp .md-hud-fill { background: linear-gradient(90deg, #FFE49A, var(--gold)); }
.md-hud-txt { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 8px; font-weight: 800; color: #fff; text-shadow: 0 1px 1px rgba(0,0,0,0.85); }

/* compact left-aligned HP/MP/EXP readout — no full-width bars here anymore.
   Real-time HP is shown on a small bar over the hero's head in the arena instead,
   the same way monsters/pets already show theirs. */
.md-hud-text { display: flex; flex-direction: column; align-items: flex-start; gap: 1px; flex: 0 1 auto; min-width: 0; }
.md-hud-text-row { font-family: 'Baloo 2'; font-size: 10.5px; font-weight: 800; color: var(--ink); white-space: nowrap; }
.md-hud-text-row.xp { color: var(--gold); font-size: 9.5px; }
.md-hud-pet { margin-left: auto; display: flex; flex-direction: column; align-items: center; gap: 2px; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,209,102,0.3); border-radius: 10px; padding: 4px 9px; flex-shrink: 0; }
.md-hud-pet-icon { font-size: 17px; line-height: 1; }
.md-hud-pet-cd { font-size: 8.5px; font-weight: 800; color: var(--ink-soft); white-space: nowrap; }
.md-hud-pet-cd.ready { color: #8ee0a8; }

.md-rail-badge {
  position: absolute; bottom: -5px; right: -5px; background: var(--gold); color: var(--bg-top);
  font-style: normal; font-family: 'Baloo 2'; font-weight: 800; font-size: 10px; border-radius: 999px;
  padding: 1px 5px; border: 1.5px solid var(--bg-top); min-width: 14px; text-align: center; line-height: 1.3;
}

/* ---- battle action dock: one unified bottom bar instead of floating clusters ---- */
.md-battle-dock {
  position: relative; z-index: 6; display: flex; align-items: center; justify-content: space-between;
  gap: 6px; padding: 6px 10px 0;
}
.md-dock-auto {
  padding: 8px 12px; border-radius: 999px; cursor: pointer; flex-shrink: 0;
  border: 2px solid var(--gold-deep); background: linear-gradient(180deg, rgba(64,46,22,0.92), rgba(28,18,8,0.92));
  color: #fff; font-family: 'Baloo 2'; font-weight: 800; font-size: 11px; letter-spacing: 0.4px;
  box-shadow: 0 3px 0 rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.15);
}
.md-dock-auto:active { transform: translateY(2px); box-shadow: 0 1px 0 rgba(0,0,0,0.5); }
.md-dock-auto.active { border-color: var(--leaf-deep); background: linear-gradient(180deg, rgba(40,80,50,0.95), rgba(16,36,20,0.95)); }
.md-dock-circle {
  position: relative; width: 46px; height: 46px; border-radius: 50%; padding: 0; cursor: pointer; flex-shrink: 0;
  border: 2px solid var(--gold-deep); background: linear-gradient(180deg, rgba(64,46,22,0.92), rgba(28,18,8,0.92));
  display: flex; align-items: center; justify-content: center; font-size: 19px; color: #fff;
  box-shadow: 0 3px 0 rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.15);
}
.md-dock-circle.skill { border-color: var(--violet-deep); }
.md-dock-circle.flee { border-color: #E14F4F; }
.md-dock-circle:active { transform: translateY(2px); box-shadow: 0 1px 0 rgba(0,0,0,0.5); }
.md-dock-circle:disabled { opacity: 0.4; cursor: not-allowed; }
.md-dock-attack {
  width: 68px; height: 68px; border-radius: 50%; flex-shrink: 0; padding: 0; cursor: pointer;
  border: 3px solid var(--coral-deep); background: radial-gradient(circle at 35% 30%, #FF9B7A, #C23B2E);
  display: flex; align-items: center; justify-content: center; font-size: 28px; color: #fff;
  transform: translateY(-12px);
  box-shadow: 0 6px 0 rgba(0,0,0,0.5), 0 8px 16px rgba(194,59,46,0.4), inset 0 1px 0 rgba(255,255,255,0.25);
}
.md-dock-attack:active { transform: translateY(-9px); box-shadow: 0 3px 0 rgba(0,0,0,0.5); }
.md-dock-attack:disabled { opacity: 0.4; cursor: not-allowed; }

.md-skill-popover {
  position: absolute; right: 10px; bottom: 100%; margin-bottom: 8px; z-index: 7;
  display: grid; grid-template-columns: repeat(3, 46px); gap: 6px;
  padding: 8px; border: 2px solid var(--violet-deep); border-radius: 14px; background: rgba(20,12,30,0.92);
  box-shadow: 0 6px 18px rgba(0,0,0,0.4);
}
.md-skill-cell {
  position: relative; width: 46px; height: 46px; border-radius: 10px; padding: 0; cursor: pointer;
  border: 2px solid var(--violet-deep); background: linear-gradient(180deg, rgba(64,46,22,0.92), rgba(28,18,8,0.92));
  color: #fff; font-size: 19px; display: flex; align-items: center; justify-content: center;
  box-shadow: 0 3px 0 rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.15);
}
.md-skill-cell:active { transform: translateY(2px); box-shadow: 0 1px 0 rgba(0,0,0,0.5); }
.md-skill-cell:disabled { opacity: 0.35; cursor: not-allowed; }
.md-skill-num {
  position: absolute; top: 1px; left: 3px; font-size: 9px; font-weight: 800; color: var(--gold);
  font-family: 'Baloo 2';
}

/* ---- quick slots: 4 always-visible one-tap combat slots + assign/edit UI ---- */
.md-quickslot-bar { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }
.md-quickslot-bar.battle { position: relative; }
.md-quickslot-btn {
  position: relative; width: 40px; height: 40px; border-radius: 12px; padding: 0; cursor: pointer;
  border: 2px solid var(--gold-deep); background: linear-gradient(180deg, rgba(64,46,22,0.92), rgba(28,18,8,0.92));
  display: flex; align-items: center; justify-content: center; font-size: 17px; color: #fff;
  box-shadow: 0 3px 0 rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.15); flex-shrink: 0;
}
.md-quickslot-btn.empty { opacity: 0.55; border-style: dashed; }
.md-quickslot-btn:active { transform: translateY(2px); box-shadow: 0 1px 0 rgba(0,0,0,0.5); }
.md-quickslot-btn:disabled { opacity: 0.35; cursor: not-allowed; }
.md-quickslot-btn.editing { border-color: #E14F4F; }
.md-quickslot-icon { pointer-events: none; }
.md-hero-skill-icon { display:inline-block; width:32px; height:32px; object-fit:contain; object-position:center; flex:0 0 auto; vertical-align:middle; }
.md-hero-skill-icon.fallback { display:inline-grid; place-items:center; border:1px solid rgba(255,209,102,.55); border-radius:50%; background:radial-gradient(circle,rgba(38,89,139,.62),rgba(3,14,34,.94)); color:#ffe39a; font:800 17px/1 'Baloo 2'; }
.md-quickslot-skill-icon { width:30px; height:30px; }
.md-skill-option-main { min-width:0; display:inline-flex; align-items:center; gap:7px; text-align:left; }
.md-skill-option-icon { width:28px; height:28px; }
.md-quickslot-edit {
  width: 30px; height: 30px; border-radius: 50%; padding: 0; cursor: pointer; flex-shrink: 0;
  border: 2px solid var(--violet-deep); background: rgba(20,12,30,0.92); color: #fff; font-size: 13px;
  display: flex; align-items: center; justify-content: center;
}
.md-quickslot-edit.active { border-color: #8ee0a8; color: #8ee0a8; }
.md-skill-popover.quickslot-assign, .md-skill-popover.more {
  right: auto; left: 0; grid-template-columns: none; display: flex; flex-direction: column;
  width: min(78vw, 300px); max-height: 50vh; overflow-y: auto;
}
.md-quickslot-popover-title { font-family: 'Baloo 2'; font-weight: 800; font-size: 11.5px; color: var(--gold); margin-bottom: 6px; }
.md-quickslot-popover-list { display: flex; flex-direction: column; gap: 4px; }
.md-quickslot-popover-item {
  display: flex; align-items: center; justify-content: space-between; gap: 8px; cursor: pointer;
  padding: 7px 10px; border-radius: 10px; border: 1.5px solid var(--violet-deep);
  background: rgba(64,46,22,0.5); color: #fff; font-family: 'Baloo 2'; font-size: 12px; font-weight: 700;
}
.md-quickslot-popover-item:active { transform: translateY(1px); }
.md-quickslot-popover-item:disabled { opacity: 0.4; cursor: not-allowed; }
.md-quickslot-popover-sub { color: var(--ink-soft); font-size: 10.5px; font-weight: 800; flex-shrink: 0; }

/* ---- Combat layout V2: six-part header + Quick Slot dock ---- */
.md-root-combat { overscroll-behavior: none; }
.md-scene.battle-bg { min-height:0; overflow:hidden; overscroll-behavior:none; padding-top:calc(8px + var(--safe-top-eff)); padding-bottom:max(6px,env(safe-area-inset-bottom,0px)); }
.md-battle-art {
  background-image: var(--battle-ui-image);
  background-repeat: no-repeat;
  background-position: center;
  background-size: 100% 100%;
}
.md-battle-top {
  display: grid; grid-template-columns: 1.35fr repeat(4, minmax(0, 1fr)) 1.15fr;
  align-items: stretch; gap: 0; padding: 0; min-height: 58px; overflow: hidden;
}
.md-battle-top.md-battle-art { border: 0; border-radius: 0; box-shadow: none; background-color: transparent; }
.md-combat-stats {
  grid-column: 1; min-width: 0; display: flex; flex-direction: column; justify-content: center;
  padding: 5px 6px; border: 0; background: transparent;
}
.md-combat-level { color: var(--gold); font: 800 8px/1 'Baloo 2'; letter-spacing: .5px; margin-bottom: 2px; }
.md-combat-stats .md-hud-text { gap: 0; }
.md-combat-stats .md-hud-text-row { font-size: 8px; line-height: 1.35; }
.md-combat-stats .md-hud-text-row.xp { font-size: 7.5px; }
.md-turn-queue {
  grid-column: 2 / span 4; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-template-rows: minmax(0, 1fr); grid-auto-flow: column; gap: 0; min-width: 0; min-height: 0;
  margin: 0; padding: 0; border: 0; border-radius: 0; background: transparent;
  overflow: hidden; white-space: nowrap; contain: layout paint; isolation: isolate;
}
.md-turn-queue-item {
  position: relative; display: flex; align-items: center; justify-content: center; opacity: .65;
  grid-row: 1; width: 100%; min-width: 0; height: 100%; overflow: hidden; border: 0; transform: none;
}
.md-turn-queue-item.active { opacity: 1; transform: none; filter: brightness(1.18) drop-shadow(0 0 4px rgba(255,209,102,.5)); }
.md-turn-queue-item.empty { opacity: .2; }
.md-turn-queue-icon { width: 28px; height: 28px; font-size: 15px; }
.md-turn-queue-item.active .md-turn-queue-icon { transform: scale(1.12); }
.md-turn-queue-more {
  position: absolute; right: 2px; bottom: 2px; min-width: 14px; padding: 0 3px; border-radius: 8px;
  background: var(--violet-deep); color: #fff; font: 800 7px/14px 'Baloo 2'; text-align: center;
}
.md-combat-top-actions {
  grid-column: 6; display: grid; grid-auto-rows: minmax(0,1fr); min-width: 0;
  background: transparent;
}
.md-combat-header-action {
  width: 100%; min-width: 0; padding: 0 4px; border: 0; background: transparent;
  color: var(--gold); font: 800 15px/1 'Baloo 2'; cursor: pointer;
}
.md-combat-header-action.skip { color: #fff; font-size: 11px; letter-spacing: .45px; }
.md-combat-header-action.skip.has-art { font-size:0; }
.md-combat-header-action.speed {
  color:var(--gold); font-size:13px;
  text-shadow:0 1px 3px #000,0 0 5px #000; position:relative; z-index:8; min-height:28px;
}
.md-combat-header-action.speed.has-art { text-shadow:none; }
.md-combat-speed-art { display:block; width:100%; height:100%; max-height:56px; object-fit:contain; }
.md-combat-speed-fallback { display:block; }
.md-combat-skip-art { display:block; width:100%; height:100%; max-height:56px; object-fit:contain; }
.md-combat-skip-fallback { display:block; }
.md-combat-header-action:disabled { opacity: .38; cursor: not-allowed; }

/* Resolved-action VFX sits above unit art (z2) and below HP/status/name UI (z5).
   It is never interactive and missing frames simply render nothing. */
.md-battle-vfx {
  position: absolute; left: 50%; top: 50%; z-index: 4; width: 112px; max-width: 30vw;
  aspect-ratio: 1; object-fit: contain; transform: translate(-50%, -50%);
  pointer-events: none; user-select: none;
}
.md-battle-vfx.kind-status { width: 100px; }
.md-battle-vfx.kind-aura { width: 138px; }
.md-battle-vfx.kind-aoe { width: 126px; }
.md-arena > .md-battle-vfx.placement-anchor.anchor-hero { left: 41%; top: 54%; }
.md-arena > .md-battle-vfx.placement-anchor.anchor-pet { left: 40%; top: 68%; }
.md-arena > .md-battle-vfx.placement-anchor.anchor-monster {
  left: 59%; top: 54%; transform: translate(-50%, -50%) scaleX(-1);
}
.md-arena > .md-battle-vfx.placement-arena {
  left: 50%; top: 53%; z-index: 5;
}
.md-hero-slot > .md-sprite-wrap,
.md-pet-slot .md-pet-unit,
.md-monster-slot .md-monster-unit { z-index: auto; }
.md-hero-slot > .md-sprite-wrap > .md-hero-v3-canvas,
.md-hero-slot > .md-sprite-wrap > .md-hero { position: relative; z-index: 2; }
.md-hero-slot > .md-sprite-wrap > .md-sprite-name,
.md-hero-slot > .md-enemy-hpbar,
.md-pet-unit > .md-enemy-hpbar,
.md-pet-unit > .md-unit-status,
.md-pet-unit > .md-sprite-name { position: relative; z-index: 5; }
.md-pet-unit > .md-cropped-sprite-stage,
.md-pet-unit > .md-enemy { position: relative; z-index: 2; }
.md-pet-unit > .md-cropped-sprite-stage { overflow:visible; transform-origin:center bottom; }
@media (max-width: 380px) {
  .md-battle-vfx { width: 102px; max-width: 29vw; }
  .md-battle-vfx.kind-status { width: 92px; }
  .md-battle-vfx.kind-aura { width: 124px; }
  .md-battle-vfx.kind-aoe { width: 112px; }
  .md-arena > .md-battle-vfx.placement-anchor.anchor-hero { left: 39%; top: 53%; }
  .md-arena > .md-battle-vfx.placement-anchor.anchor-pet { left: 38%; top: 68%; }
  .md-arena > .md-battle-vfx.placement-anchor.anchor-monster { left: 61%; top: 53%; }
}

.md-unit-status {
  min-height: 16px; display: flex; align-items: center; justify-content: center; gap: 3px;
  color: #fff; font: 800 8px/1 'Baloo 2'; white-space: nowrap; text-shadow: 0 1px 2px #000;
}
.md-unit-status span {
  display: inline-flex; align-items: center; gap: 1px; min-height: 15px; padding: 1px 4px;
  border: 1px solid rgba(255,255,255,.2); border-radius: 7px; background: rgba(10,6,22,.76);
}
.md-unit-status .ready { color: #8ee0a8; border-color: rgba(142,224,168,.45); }
.md-unit-status .cooldown { color: var(--ink-soft); }
.md-unit-status .elite { color: var(--gold); border-color: rgba(255,209,102,.62); background: rgba(55,32,8,.86); }
.md-unit-status .def-up { color: #9ED8FF; border-color: rgba(158,216,255,.5); background: rgba(10,35,62,.82); }
.md-unit-status.hero { position: absolute; top: 25px; left: 50%; transform: translateX(-50%); z-index: 5; }

.md-battle-dock {
  display: grid; grid-template-columns: minmax(0, 1fr) 90px 100px; align-items: center;
  justify-content: stretch; gap: 3px; padding: 7px 6px 0;
}
.md-scene.battle-bg > .md-panel { flex:0 0 auto; padding:6px 10px max(7px,env(safe-area-inset-bottom,0px)); border-top-width:1px; }
.md-scene.battle-bg .md-log { height:50px; min-height:50px; max-height:50px; overflow-y:auto; overscroll-behavior:contain; padding:5px 8px; gap:1px; }
.md-scene.battle-bg .md-log-line { font-size:9px; line-height:1.25; }
.md-scene.battle-bg .md-log-line.latest { font-size:10.5px; }
.md-quickslot-bar.battle { min-width: 0; justify-content: space-between; gap: 4px; }
.md-dock-side-controls { display: grid; grid-template-rows: 42px 42px; gap: 4px; }
.md-dock-side-controls .md-dock-auto { width: 100%; min-height: 42px; padding: 2px 4px; border-radius: 8px; font-size: 9px; }
.md-dock-half-row { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; }
.md-dock-mini {
  min-width: 0; height: 42px; padding: 0; border-radius: 8px; cursor: pointer;
  border: 1.5px solid var(--gold-deep); background: linear-gradient(180deg, rgba(64,46,22,.92), rgba(28,18,8,.92));
  color: #fff; font-size: 13px; box-shadow: 0 2px 0 rgba(0,0,0,.5);
}
.md-dock-mini.flee { border-color: #E14F4F; }
.md-dock-mini.settings { border-color: var(--violet-deep); }
.md-dock-mini.settings.active { border-color: #8ee0a8; color: #8ee0a8; }
.md-dock-mini:disabled { opacity: .4; cursor: not-allowed; }
.md-battle-dock .md-dock-attack { width: 100px; height: 100px; justify-self: end; transform: none; }
.md-battle-dock .md-dock-attack:active { transform: translateY(2px); }
.md-battle-finishing {
  position: absolute; right: 8px; top: 8px; z-index: 12;
  padding: 5px 10px; border-radius: 999px; background: rgba(3,8,22,.82);
  color: var(--gold); font: 800 10px/1.2 'Baloo 2'; white-space: nowrap;
  pointer-events: none; text-shadow: 0 1px 2px #000;
}
.md-battle-finish-error {
  display: flex; align-items: center; justify-content: center; gap: 7px; flex-wrap: wrap;
  padding: 5px 8px; margin: 3px 6px 0; border-radius: 8px;
  background: rgba(64,18,18,.88); border: 1px solid rgba(225,79,79,.7);
  color: #ffd7d7; font-size: 10px; line-height: 1.25; text-align: center;
}
.md-battle-finish-error .md-btn { min-height: 34px; margin: 0; }
.md-battle-intro {
  position:absolute; left:50%; top:46%; z-index:9; transform:translate(-50%,-50%) scale(.82);
  color:#fff1ad; font:800 clamp(32px,10vw,48px)/1 'Baloo 2'; letter-spacing:.08em;
  text-shadow:0 3px 0 #6c3d13,0 0 16px rgba(255,209,102,.8);
  pointer-events:none; animation:md-battle-begin 800ms ease-out both;
}
@keyframes md-battle-begin {
  0% { opacity:0; transform:translate(-50%,-50%) scale(.72); }
  18%,62% { opacity:1; transform:translate(-50%,-50%) scale(1); }
  100% { opacity:0; transform:translate(-50%,-58%) scale(1.06); }
}

/* Released PNGs own the Battle control/frame presentation. These selectors
   deliberately retain the CSS dimensions, hit areas and interaction states. */
.md-quickslot-btn.battle.md-battle-art,
.md-dock-auto.md-battle-art,
.md-dock-mini.md-battle-art,
.md-dock-attack.md-battle-art {
  border: 0; background-color: transparent; box-shadow: none;
  background-image: var(--battle-ui-image); background-repeat: no-repeat;
  background-position: center; background-size: contain;
}
.md-dock-auto.md-battle-art,
.md-dock-mini.md-battle-art,
.md-dock-attack.md-battle-art { color: transparent; font-size: 0; }
.md-quickslot-btn.battle.md-battle-art.empty { border: 0; }
.md-quickslot-btn.battle.md-battle-art.editing,
.md-dock-mini.settings.md-battle-art.active {
  outline: 2px solid #8ee0a8; outline-offset: -2px;
}
.md-dock-auto.md-battle-art.active { border: 0; background-color: transparent; filter: brightness(1.18) drop-shadow(0 0 5px rgba(142,224,168,.6)); }
.md-dock-auto.md-battle-art:active,
.md-dock-mini.md-battle-art:active,
.md-dock-attack.md-battle-art:active,
.md-quickslot-btn.battle.md-battle-art:active { box-shadow: none; }

@media (max-width: 380px) {
  .md-battle-top { grid-template-columns: 1.45fr repeat(4, minmax(0, 1fr)) 1.1fr; min-height: 54px; }
  .md-turn-queue-icon { width: 24px; height: 24px; font-size: 13px; }
  .md-combat-stats { padding-inline: 4px; }
  .md-combat-stats .md-hud-text-row { font-size: 7px; }
  .md-battle-dock { grid-template-columns: minmax(0, 1fr) 88px 96px; padding-inline: 6px; gap: 3px; }
  .md-dock-side-controls { grid-template-rows: 40px 40px; }
  .md-dock-side-controls .md-dock-auto { min-height: 40px; }
  .md-dock-mini { height: 40px; }
  .md-quickslot-bar.battle { gap: 3px; }
  .md-quickslot-btn { width: 32px; height: 36px; border-radius: 10px; font-size: 15px; }
  .md-battle-dock .md-dock-attack { width: 96px; height: 96px; }
  .md-scene.battle-bg .md-log { height:44px; min-height:44px; max-height:44px; }
}

@media (max-width: 340px) {
  .md-battle-dock { grid-template-columns:minmax(0,1fr) 80px 88px; }
  .md-quickslot-btn { width:30px; }
  .md-battle-dock .md-dock-attack { width:88px; height:88px; }
}

@media (max-width: 480px) {
  .md-root-combat { height:100svh; min-height:100svh; max-height:100svh; overflow:hidden; }
}

/* W5.2 mobile combat fit: let the battlefield absorb viewport pressure instead
   of allowing the fixed control dock/log to overlap each other. */
@media (max-width: 480px) {
  .md-scene.battle-bg {
    height:100svh;
    max-height:100svh;
    min-height:0;
    overflow:hidden;
  }
  .md-scene.battle-bg .md-arena {
    flex:1 1 0;
    min-height:0;
    overflow:hidden;
  }
  .md-battle-dock {
    flex:0 0 auto;
    padding-top:2px;
  }
  .md-scene.battle-bg > .md-panel {
    flex:0 0 42px;
    min-height:42px;
    max-height:42px;
    padding:3px 8px max(4px,env(safe-area-inset-bottom,0px));
    overflow:hidden;
  }
  .md-scene.battle-bg .md-log {
    height:32px;
    min-height:32px;
    max-height:32px;
    padding:3px 6px;
    gap:0;
    overflow:hidden;
  }
  .md-scene.battle-bg .md-log-line {
    font-size:8.5px;
    line-height:1.15;
  }
  .md-scene.battle-bg .md-log-line.latest {
    font-size:9.5px;
  }
}

@media (max-width: 380px), (max-height: 740px) {
  .md-battle-dock { grid-template-columns:minmax(0,1fr) 78px 86px; }
  .md-battle-dock .md-dock-attack { width:86px; height:86px; }
  .md-dock-side-controls { grid-template-rows:36px 36px; }
  .md-dock-side-controls .md-dock-auto { min-height:36px; }
  .md-dock-mini { height:36px; }
}

@media (prefers-reduced-motion: reduce) {
  .md-battle-intro { animation-duration:1ms; }
}

/* quick slot panel inside the Inventory sheet */
.md-quickslot-panel { margin: 4px 0 10px; padding: 8px 10px; border-radius: 14px; border: 1.5px solid var(--gold-deep); background: rgba(0,0,0,0.22); position: relative; }
.md-quickslot-panel-label { font-family: 'Baloo 2'; font-weight: 800; font-size: 11px; color: var(--gold); margin-bottom: 6px; }
.md-quickslot-clear {
  position: absolute; top: -6px; right: -6px; width: 16px; height: 16px; border-radius: 50%;
  background: #E14F4F; color: #fff; font-size: 9px; display: flex; align-items: center; justify-content: center;
  cursor: pointer; border: 1.5px solid rgba(0,0,0,0.4);
}
.md-quickslot-popover { margin-top: 8px; padding: 8px; border-radius: 12px; border: 1.5px solid var(--violet-deep); background: rgba(20,12,30,0.92); }


/* ---- character equipment / inventory redesign ---- */
.md-shared-overlay-open { overflow:hidden; overscroll-behavior:none; }
.md-shared-overlay { position:absolute; inset:0; z-index:20; min-width:0; min-height:0; display:flex; flex-direction:column; background:rgba(6,3,15,.82); isolation:isolate; }
.md-shared-overlay-panel { flex:1 1 auto; min-width:0; min-height:0; display:flex; flex-direction:column; overflow:hidden; background:linear-gradient(180deg,#30204f 0%,#1b1233 72%,#120b24 100%); }
.md-shared-overlay-header { flex:0 0 auto; position:sticky; top:0; z-index:6; min-height:58px; padding:max(8px,var(--safe-top)) max(10px,var(--safe-right)) 8px max(10px,var(--safe-left)); display:grid; grid-template-columns:44px minmax(0,1fr) 44px; align-items:center; gap:8px; border-bottom:1px solid rgba(255,209,102,.28); background:linear-gradient(180deg,rgba(20,29,64,.99),rgba(10,14,38,.98)); box-shadow:0 7px 18px rgba(0,0,0,.24); }
.md-shared-overlay-heading { min-width:0; text-align:center; }
.md-shared-overlay-heading h2 { margin:0; color:var(--gold); font:800 21px/1.1 'Baloo 2'; overflow-wrap:anywhere; }
.md-shared-overlay-heading p { margin:2px 0 0; color:var(--ink-soft); font-size:10px; line-height:1.2; overflow-wrap:anywhere; }
.md-shared-overlay-back,.md-shared-overlay-close { width:44px; height:44px; padding:0; display:grid; place-items:center; border:1px solid rgba(255,209,102,.42); border-radius:12px; background:rgba(4,12,31,.76); color:#ffe098; font-size:25px; line-height:1; cursor:pointer; touch-action:manipulation; }
.md-shared-overlay-back { justify-self:start; }
.md-shared-overlay-close { justify-self:end; }
.md-shared-overlay-body { flex:1 1 auto; min-width:0; min-height:0; overflow-y:auto; overscroll-behavior:contain; -webkit-overflow-scrolling:touch; padding:12px max(14px,var(--safe-right)) max(16px,var(--safe-bottom)) max(14px,var(--safe-left)); }
.md-shared-overlay-error,.md-shared-overlay-loading { flex:0 0 auto; margin:10px max(14px,var(--safe-right)) 0 max(14px,var(--safe-left)); padding:10px 12px; border:1px solid rgba(255,107,123,.5); border-radius:12px; background:rgba(91,24,42,.72); color:#ffd7dd; text-align:center; font-size:12px; font-weight:800; }
.md-shared-overlay-loading { border-color:rgba(113,232,255,.4); background:rgba(7,48,69,.72); color:#c9f8ff; }
.md-shared-overlay-footer { flex:0 0 auto; padding:6px max(var(--md-page-pad),var(--safe-right)) max(var(--md-page-pad),var(--safe-bottom)) max(var(--md-page-pad),var(--safe-left)); background:linear-gradient(180deg,rgba(9,13,35,.86),rgba(5,8,24,.98)); }
.md-shared-overlay-footer > .md-hub-dock { margin:0; }
.md-shared-overlay-body.md-equip-sheet { width:100%; max-height:none; border:0; border-radius:0; box-shadow:none; }
.md-shared-overlay-body.md-panel { z-index:auto; border-top:0; }
.md-mail-page { gap:10px; }
.md-mail-claim-all { flex:0 0 auto; }
@media (min-width:700px) {
  .md-shared-overlay { padding:18px max(18px,var(--safe-right)) max(18px,var(--safe-bottom)) max(18px,var(--safe-left)); align-items:center; justify-content:center; }
  .md-shared-overlay-panel { width:min(100%,760px); max-height:min(92dvh,920px); border:1.5px solid var(--gold-deep); border-radius:24px; box-shadow:0 22px 70px rgba(0,0,0,.56); }
  .md-shared-overlay-heading h2 { font-size:27px; }
  .md-shared-overlay-heading p { font-size:12px; }
}
.md-equip-overlay { position:absolute; inset:0; z-index:20; background:rgba(6,3,15,0.82); display:flex; align-items:flex-end; justify-content:center; }
.md-equip-sheet { width:100%; max-height:96%; overflow-y:auto; background:linear-gradient(180deg,#30204f 0%,#1b1233 72%,#120b24 100%); border:1.5px solid var(--gold-deep); border-bottom:none; border-radius:22px 22px 0 0; padding:12px 12px 18px; box-shadow:0 -12px 35px rgba(0,0,0,.45); }
.md-equip-head { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px; }
.md-equip-head-title { font-family:'Baloo 2'; font-size:19px; font-weight:800; color:var(--gold); margin:0; }
.md-equip-head-sub { font-size:10px; color:var(--ink-soft); font-weight:800; }
.md-equip-stage { position:relative; min-height:320px; margin:4px 0 10px; border:1px solid rgba(255,209,102,.22); border-radius:18px; background:radial-gradient(circle at 50% 46%,rgba(139,106,232,.20),transparent 34%),linear-gradient(180deg,rgba(10,6,22,.22),rgba(10,6,22,.58)); overflow:hidden; }
.md-equip-stage:before { content:''; position:absolute; left:50%; bottom:34px; width:150px; height:22px; transform:translateX(-50%); border-radius:50%; background:rgba(0,0,0,.38); filter:blur(2px); }
.md-equip-character { position:absolute; left:50%; top:50%; transform:translate(-50%,-45%); display:flex; align-items:center; justify-content:center; width:108px; height:132px; z-index:2; }
.md-equip-character .md-sprite-wrap { transform:scale(1.55); transform-origin:center bottom; }
.md-equip-character .md-sprite-name { display:none; }
.md-equip-slots { position:absolute; inset:12px; z-index:3; }
.md-equip-slot { position:absolute; width:72px; min-height:70px; padding:6px 4px; border:1.5px solid rgba(255,209,102,.48); border-radius:13px; background:rgba(10,6,22,.78); box-shadow:0 4px 12px rgba(0,0,0,.28); cursor:pointer; text-align:center; }
.md-equip-slot.empty { border-style:dashed; opacity:.72; }
.md-equip-slot.selected { border-color:var(--gold); box-shadow:0 0 0 2px var(--gold-glow),0 5px 14px rgba(0,0,0,.35); }
.md-equip-slot.weapon { left:2px; top:50%; transform:translateY(-50%); }
.md-equip-slot.accessory { right:2px; top:50%; transform:translateY(-50%); }
.md-equip-slot.helmet { left:50%; top:4px; transform:translateX(-50%); }
.md-equip-slot.chest { left:2px; top:16px; }
.md-equip-slot.gloves { right:2px; top:16px; }
.md-equip-slot.boots { left:50%; bottom:3px; transform:translateX(-50%); }
.md-equip-slot-icon { font-size:22px; line-height:22px; }
.md-equip-slot-label { font-size:9px; color:var(--ink-soft); font-weight:800; margin-top:2px; }
.md-equip-slot-name { font-size:9px; color:var(--gold); font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:2px; max-width: 100%; }
.md-equip-slot-stat { font-size:8px; color:var(--ink-soft); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.md-equip-slot-hint { font-size:7.5px; color:var(--ink-soft); opacity:0.7; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.md-blacksmith-slots { display:grid; grid-template-columns: repeat(3, 1fr); gap:8px; padding:10px; }
.md-blacksmith-slots .md-equip-slot { position: static !important; left:auto !important; right:auto !important; top:auto !important; bottom:auto !important; transform:none !important; width:100% !important; min-height:76px; }
.md-equip-grid { display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(3, auto); gap: 8px; align-items: stretch; padding: 8px 2px; position: relative; }
.md-equip-grid .md-equip-slot { position: static !important; left:auto !important; right:auto !important; top:auto !important; bottom:auto !important; transform:none !important; width:100% !important; min-height:72px; }
.md-equip-grid .md-equip-hero { grid-column: 2; grid-row: 2 / span 2; display: flex; align-items: flex-end; justify-content: center; pointer-events: none; }
.md-equip-grid .md-equip-slot-soon { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; border-radius: 12px; border: 1.5px dashed rgba(255,209,102,0.3); background: rgba(0,0,0,0.18); min-height: 72px; opacity: 0.55; }
.md-equip-grid .md-equip-slot-soon .icon { font-size: 20px; }
.md-equip-grid .md-equip-slot-soon .label { font-size: 9px; font-weight: 800; color: var(--ink-soft); }
.md-equip-summary { display:flex; justify-content:center; gap:7px; flex-wrap:wrap; margin:0 0 8px; }
.md-equip-stat-chip { border:1px solid rgba(255,209,102,.28); background:rgba(0,0,0,.22); border-radius:999px; padding:3px 8px; font-size:10px; font-weight:800; color:var(--ink-soft); white-space: nowrap; flex-shrink: 0; }
.md-equip-stat-chip b { color:var(--gold); }
.md-inventory-header { display:flex; align-items:center; justify-content:space-between; gap:8px; margin:7px 0; }
.md-inventory-header > div:first-child { min-width: 0; overflow: hidden; }
.md-inventory-title { font-family:'Baloo 2'; font-size:16px; font-weight:800; color:var(--gold); white-space: nowrap; }
.md-inventory-count { font-size:10px; color:var(--ink-soft); font-weight:800; white-space: nowrap; }
.md-inventory-grid { display:grid; grid-template-columns:repeat(5,1fr); gap:6px; }
.md-inventory-cell { min-width:0; aspect-ratio:1/1; border-radius:11px; border:1px solid rgba(255,209,102,.22); background:rgba(255,255,255,.035); position:relative; display:flex; align-items:center; justify-content:center; cursor:pointer; }
.md-inventory-cell.empty { cursor:default; opacity:.55; }
.md-inventory-cell.selected { border:2px solid var(--gold); background:rgba(255,209,102,.11); box-shadow:0 0 0 2px var(--gold-glow); }
.md-inventory-cell.rare { border-color:rgba(111,207,151,.58); }
.md-inventory-cell.unique { border-color:rgba(79,168,224,.7); }
.md-inventory-cell.elite { border-color:rgba(255,184,77,.78); }
.md-inventory-cell-icon { font-size:22px; line-height:1; }
.md-inventory-cell-num { position:absolute; left:4px; top:3px; font-size:8px; color:var(--ink-soft); font-weight:800; }
.md-inventory-cell-qty { position:absolute; right:4px; bottom:3px; font-size:8px; color:var(--gold); font-weight:800; }
.md-inventory-cell-stars { position:absolute; left:50%; bottom:3px; transform:translateX(-50%) scale(.72); transform-origin:center; white-space:nowrap; }
.md-inventory-toggle { width:100%; margin-top:6px; padding:6px; border-radius:10px; border:1px dashed rgba(255,209,102,.4); background:rgba(255,255,255,.03); color:var(--ink-soft); font-family:'Baloo 2'; font-size:10.5px; font-weight:800; cursor:pointer; }
.md-inventory-toggle:active { background:rgba(255,209,102,.1); }
.md-item-detail { margin-top:8px; padding:9px 10px; border:1px solid rgba(255,209,102,.28); border-radius:13px; background:rgba(0,0,0,.22); min-height:54px; }
.md-item-detail-name { font-size:12px; font-weight:800; color:var(--gold); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.md-item-detail-sub { font-size:10px; color:var(--ink-soft); font-weight:700; margin-top:2px; }
.md-item-actions { display:grid; grid-template-columns:repeat(4, 1fr); gap:5px; margin-top:8px; }
.md-item-actions .md-btn { min-height:42px; padding:6px 3px; font-size:10.5px; }
.md-equip-close { margin-top:8px; }
@media (max-width:380px) {
  .md-equip-stage { min-height:300px; }
  .md-equip-slot { width:65px; min-height:65px; }
  .md-equip-character .md-sprite-wrap { transform:scale(1.35); }
}

/* ---- Inventory V2: responsive equipment stage + popup details ---- */
.md-inventory-art { background-image:var(--inventory-ui-image); background-repeat:no-repeat; background-position:center; background-size:100% 100%; }
.md-inv2-overlay { align-items:stretch; justify-content:stretch; flex-direction:column; padding:0; background:linear-gradient(180deg,rgba(3,8,25,.34),rgba(3,8,25,.7)),url("ui/character-select-background.webp") center/cover no-repeat; }
.md-inv2-overlay .md-shared-overlay-panel { background:linear-gradient(180deg,rgba(7,13,33,.32),rgba(6,7,22,.7)); }
.md-inv2-overlay .md-shared-overlay-body.md-inv2-sheet { width:100%; max-height:none; border:0; border-radius:0; box-shadow:none; }
.md-inv2-overlay > .md-status { flex:0 0 auto; z-index:3; }
.md-inv2-sheet { flex:1 1 auto; min-height:0; max-height:none; border-radius:0; border:0; padding:8px max(14px,var(--safe-right)) max(14px,var(--safe-bottom)) max(14px,var(--safe-left)); background:linear-gradient(180deg,rgba(7,13,33,.32),rgba(6,7,22,.7)); box-shadow:none; }
.md-inv2-overlay > .md-hub-dock { flex:0 0 auto; z-index:3; margin:0 max(var(--md-page-pad),var(--safe-right)) max(var(--md-page-pad),var(--safe-bottom)) max(var(--md-page-pad),var(--safe-left)); }
.md-inv2-header { min-height:54px; padding:4px 2px 8px; }
.md-inv2-title { grid-column:2; min-width:0; justify-self:center; text-align:center; }
.md-inv2-header h2 { margin:0; color:var(--gold); font:800 22px/1.1 'Baloo 2'; }
.md-inv2-header p { margin:2px 0 0; color:var(--ink-soft); font-size:11px; }
.md-inv2-ornament { display:block; width:110px; height:8px; margin-top:2px; }
.md-inv2-close { justify-self:start; }
.md-inv2-popup-close { width:34px; height:34px; border:1px solid rgba(221,176,65,.64); border-radius:10px; background:rgba(3,12,31,.92); color:#ffe098; font-size:18px; font-weight:900; cursor:pointer; }
.md-inv2-equipment { position:relative; height:var(--md-inv-stage-height); margin:0 auto 10px; overflow:hidden; border:1px solid rgba(255,209,102,.28); border-radius:20px; background:radial-gradient(circle at 50% 40%,rgba(68,188,199,.15),transparent 28%),rgba(4,3,14,.42); }
.md-inv2-hero { position:absolute; z-index:1; inset:0; width:100%; height:100%; display:flex; align-items:center; justify-content:center; pointer-events:none; }
.md-phaser-hero-preview { position:relative; width:100%; height:100%; overflow:visible; pointer-events:none; }
.md-phaser-hero-preview-canvas,.md-phaser-hero-preview-fallback { position:absolute; inset:0; width:100%; height:100%; }
.md-phaser-hero-preview-canvas canvas { display:block; width:100% !important; height:100% !important; }
.md-phaser-hero-preview-fallback { display:flex; align-items:center; justify-content:center; }
.md-inv2-hero .md-sprite-wrap { transform:scale(var(--md-inv-hero-scale)); transform-origin:center; }
.md-inv2-hero .md-sprite-name { display:none; }
.md-inv2-slots { position:absolute; inset:10px; z-index:2; }
.md-inv2-equip-slot { position:absolute; width:var(--md-inv-slot-width); height:var(--md-inv-slot-height); padding:4px; border:1.5px solid rgba(255,209,102,.52); border-radius:13px; background-color:rgba(9,6,24,.86); color:var(--ink); cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; touch-action:manipulation; }
.md-inv2-equip-slot.left { left:0; } .md-inv2-equip-slot.right { right:0; }
.md-inv2-equip-slot.l1,.md-inv2-equip-slot.r1 { top:0; }
.md-inv2-equip-slot.l2,.md-inv2-equip-slot.r2 { top:var(--md-inv-slot-step); }
.md-inv2-equip-slot.l3,.md-inv2-equip-slot.r3 { top:calc(var(--md-inv-slot-step) * 2); }
.md-inv2-equip-slot.l4 { top:calc(var(--md-inv-slot-step) * 3); }
.md-inv2-equip-slot.empty { opacity:.7; border-style:dashed; }
.md-inv2-equip-slot.rare { border-color:#459cff; } .md-inv2-equip-slot.unique { border-color:#a66cff; }
.md-inv2-equip-slot.elite { border-color:#ff9a3d; } .md-inv2-equip-slot.mythic { border-color:#ffd166; box-shadow:0 0 12px rgba(255,209,102,.25); }
.md-inv2-slot-icon { height:32px; display:flex; align-items:center; justify-content:center; font-size:22px; }
.md-inv2-slot-label { max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ink-soft); font-size:8px; font-weight:800; }
.md-inv2-badge { position:absolute; z-index:2; right:5px; top:3px; color:#71e8ff; font:900 12px/1 'Baloo 2'; text-shadow:0 1px 3px #000; }
.md-inv2-overflow-banner { width:100%; min-height:42px; margin:0 0 8px; padding:6px 12px; display:flex; align-items:center; justify-content:flex-start; gap:9px; border:1px solid #ef8b62; border-radius:12px; background-color:rgba(112,31,26,.72); color:#ffe2d2; font-weight:900; cursor:pointer; }
.md-inv2-overflow-icon { width:28px; height:28px; flex:0 0 28px; display:inline-flex; align-items:center; justify-content:center; border-radius:7px; background-size:contain; background-position:center; background-repeat:no-repeat; font-size:20px; }
.md-inv2-overflow-icon.has-art { font-size:0; }
.md-inv2-overflow-label { min-width:0; text-align:left; }
.md-inv2-tools { margin-top:4px; }
.md-inv2-tool-buttons { display:flex; gap:6px; }
.md-inv2-icon-btn { width:44px; height:44px; padding:3px; border:1px solid rgba(255,209,102,.42); border-radius:11px; background-color:rgba(15,9,31,.82); background-size:contain; color:var(--ink); font-size:22px; font-weight:800; cursor:pointer; }
.md-inv2-icon-btn.has-art { color:transparent; font-size:0; border-color:transparent; background-color:transparent; }
.md-inv2-cell { overflow:hidden; }
.md-inv2-cell.rare { border-color:#459cff; } .md-inv2-cell.unique { border-color:#a66cff; }
.md-inv2-cell.elite { border-color:#ff9a3d; } .md-inv2-cell.mythic { border-color:#ffd166; box-shadow:inset 0 0 10px rgba(255,209,102,.18); }
.md-inv2-rarity-dot { position:absolute; left:4px; bottom:4px; width:7px; height:7px; border-radius:50%; background:#aaa; }
.md-inv2-rarity-dot.rare { background:#459cff; } .md-inv2-rarity-dot.unique { background:#a66cff; }
.md-inv2-rarity-dot.elite { background:#ff9a3d; } .md-inv2-rarity-dot.mythic { background:#ffd166; }
.md-inv2-favorite { position:absolute; top:1px; right:4px; color:var(--gold); font-size:11px; }
.md-inventory-cell-qty.enhance { right:auto; left:4px; color:#68dfe8; }
.md-inv2-modal-layer { position:fixed; inset:0; z-index:120; display:flex; align-items:center; justify-content:center; padding:calc(14px + var(--safe-top)) calc(14px + var(--safe-right)) calc(14px + var(--safe-bottom)) calc(14px + var(--safe-left)); background:rgba(2,1,9,.76); }
.md-inv2-detail-layer { align-items:center; padding-top:calc(14px + var(--safe-top)); background:rgba(2,1,9,.76); }
.md-inv2-detail-layer .md-inv2-detail { max-height:min(92dvh,760px); border-radius:20px; box-shadow:0 16px 45px rgba(0,0,0,.55); }
.md-inv2-popup { position:relative; width:min(100%,420px); max-height:calc(100dvh - 28px - var(--safe-top) - var(--safe-bottom)); overflow-y:auto; overscroll-behavior:contain; padding:18px; border:1.5px solid var(--gold-deep); border-radius:20px; background-color:#18102d; color:var(--ink); box-shadow:0 16px 45px rgba(0,0,0,.55); }
.md-inv2-popup h3 { margin:0 0 10px; color:var(--gold); font:800 19px 'Baloo 2'; }
.md-inv2-popup-close { position:absolute !important; right:10px; top:10px; width:32px; height:32px; z-index:4 !important; }
.md-inv2-filter-row { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:7px 0; color:var(--ink-soft); font-size:12px; font-weight:800; }
.md-inv2-filter-row select { width:54%; min-height:36px; border:1px solid rgba(255,209,102,.35); border-radius:9px; background:#100a20; color:var(--ink); padding:5px 8px; }
.md-inv2-popup-actions,.md-inv2-detail-actions { display:flex; gap:8px; margin-top:14px; }
.md-inv2-popup-actions button,.md-inv2-detail-actions button,.md-inv2-overflow-row button { flex:1; min-height:40px; border:1px solid rgba(255,209,102,.5); border-radius:11px; background:#27183d; color:var(--ink); font-weight:800; cursor:pointer; }
.md-inv2-detail { padding:14px 16px 12px; isolation:isolate; border-color:#aaa; overflow-x:hidden; overflow-y:auto; overscroll-behavior:contain; -webkit-overflow-scrolling:touch; } .md-inv2-detail.rare { border-color:#459cff; } .md-inv2-detail.unique { border-color:#a66cff; }
.md-inv2-detail.elite { border-color:#ff9a3d; } .md-inv2-detail.mythic { border-color:#ffd166; }
.md-inv2-detail::before { content:""; position:absolute; z-index:0; inset:18px; border-radius:14px; background:rgba(17,11,37,.9); box-shadow:inset 0 0 22px rgba(0,0,0,.24); pointer-events:none; }
.md-inv2-detail > :not(.md-inv2-popup-close):not(.md-inv2-favorite-toggle) { position:relative; z-index:1; }
.md-inv2-detail-head { display:flex; align-items:center; gap:12px; margin-top:24px; }
.md-inv2-detail-head h3 { margin:0; overflow-wrap:anywhere; font-family:inherit; font-weight:800; line-height:1.12; } .md-inv2-detail-head p { margin:2px 0 0; color:var(--ink-soft); font-size:11px; }
.md-inv2-detail.rare .md-inv2-detail-head h3 { color:#65adff; }
.md-inv2-detail.unique .md-inv2-detail-head h3 { color:#bd8cff; }
.md-inv2-detail.elite .md-inv2-detail-head h3 { color:#ffad5c; }
.md-inv2-detail.mythic .md-inv2-detail-head h3 { color:#ffe28a; }
.md-inv2-detail-icon { width:62px; height:62px; }
.md-inv2-stat-list { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; margin-top:14px; } .md-inv2-stat-sections { margin-top:14px; } .md-inv2-stat-section { margin-top:10px; } .md-inv2-stat-section:first-child { margin-top:0; } .md-inv2-stat-section h4 { margin:0 0 5px; color:#91a9c3; font-size:8px; letter-spacing:.08em; } .md-inv2-stat-section-refine h4 { color:#ffd166; } .md-inv2-stat-section-enchant h4 { color:#b893ff; } .md-inv2-signature { margin-top:9px; padding:7px 9px; border:1px solid rgba(255,209,102,.38); border-radius:9px; background:rgba(255,209,102,.08); color:#ffe28a; font-size:10px; line-height:1.25; overflow-wrap:anywhere; }
.md-inv2-stat-list > div,.md-inv2-compare-row { display:flex; justify-content:space-between; gap:8px; padding:7px 9px; border-radius:9px; background:rgba(255,255,255,.055); font-size:11px; }
.positive { color:#49e3ff !important; } .negative { color:#ff6b6b !important; }
.md-inv2-enchants { margin-top:12px; padding:10px; border:1px solid rgba(166,108,255,.38); border-radius:11px; }
.md-inv2-enchants h4 { margin:0 0 6px; color:#b893ff; font-size:10px; letter-spacing:.08em; }
.md-inv2-enchants > div { padding:3px 0; font-size:11px; color:#d8c8ff; }
.md-enchant-val { color:var(--ink); font-weight:800; }
.md-enchant-val.max { color:var(--enchant-max); text-shadow:0 0 9px var(--enchant-max-glow); }
.md-enchant-val.min { color:var(--enchant-min); text-shadow:0 0 9px var(--enchant-min-glow); }
.md-inv2-compare { margin-top:12px; padding:12px; border:1.5px solid rgba(221,176,65,.78); border-radius:16px; background:linear-gradient(155deg,rgba(18,18,47,.98),rgba(7,18,43,.98)); box-shadow:inset 0 0 0 1px rgba(255,225,145,.08),0 8px 24px rgba(0,0,0,.22); min-width:0; }
.md-inv2-compare-head { display:grid; grid-template-columns:112px minmax(0,1fr); align-items:center; gap:14px; margin-bottom:12px; color:var(--gold); font-size:11px; font-weight:800; }
.md-inv2-compare-selected-icon-frame { position:relative; display:flex; align-items:center; justify-content:center; width:112px; height:112px; min-width:0; border:2px solid rgba(255,209,102,.9); border-radius:15px; background:radial-gradient(circle at 50% 42%,rgba(68,52,103,.95),rgba(5,14,37,.98) 74%); box-shadow:inset 0 0 0 2px rgba(8,14,35,.8),0 0 0 1px rgba(255,225,145,.14); overflow:hidden; }
.md-inv2-compare-selected-icon-frame::after { content:""; position:absolute; inset:4px; border:1px solid rgba(255,209,102,.24); border-radius:9px; pointer-events:none; }
.md-inv2-compare-selected-icon-frame .md-game-icon { width:94px; height:94px; object-fit:contain; vertical-align:middle; flex:0 0 94px; }
.md-inv2-compare-selected-copy { min-width:0; display:flex; flex-direction:column; align-items:flex-start; gap:4px; overflow-wrap:anywhere; }
.md-inv2-compare-selected-title { display:block; color:#ffe098; font-size:clamp(15px,3.8vw,21px); line-height:1.12; font-weight:900; }
.md-inv2-compare-rarity { display:inline-flex; align-items:center; padding:3px 10px; border:1px solid rgba(213,125,255,.7); border-radius:999px; background:rgba(109,48,157,.28); color:#e8a5ff; font-size:11px; line-height:1.1; }
.md-inv2-compare-selected-copy small { display:block; color:var(--ink-soft); font-size:10px; line-height:1.25; font-weight:700; }
.md-inv2-compare-equipped-note { display:block; margin-top:2px; padding:3px 9px; border:1px solid rgba(126,105,255,.6); border-radius:999px; background:rgba(76,54,155,.25); color:#d5c8ff; font-size:10px; }
.md-inv2-compare-icon { width:94px; height:94px; flex:0 0 94px; }
.md-inv2-compare-columns,.md-inv2-compare-row { display:grid; grid-template-columns:minmax(0,1.15fr) minmax(0,.72fr) minmax(0,1fr); align-items:center; column-gap:5px; min-width:0; }
.md-inv2-compare-columns { padding:4px 7px; color:#91a9c3; font-size:7px; font-weight:900; text-transform:uppercase; }
.md-inv2-compare-row { min-height:27px; padding:3px 7px; border-top:1px solid rgba(102,160,218,.18); border-radius:0; background:rgba(4,20,49,.42); font-size:9px; }
.md-inv2-compare-columns > :nth-child(n+2),.md-inv2-compare-row > :nth-child(n+2) { text-align:right; }
.md-inv2-compare-row > :first-child { overflow-wrap:anywhere; }
.md-inv2-compare-one-screen { margin-top:8px; padding:12px; }
.md-inv2-compare-one-screen .md-inv2-compare-head { gap:10px; margin-bottom:10px; }
.md-inv2-compare-one-screen .md-inv2-compare-row b { font-size:9px; font-variant-numeric:tabular-nums; }
.md-inv2-compare-delta { display:inline; margin-left:2px; font-size:8px; font-weight:900; white-space:nowrap; }
.md-inv2-compare-new-value { display:flex; align-items:baseline; justify-content:flex-end; flex-wrap:wrap; gap:1px; min-width:0; }
.md-inv2-compare-new-value small { font-size:8px; }
.md-inv2-compare-columns > :nth-child(2),.md-inv2-compare-row > :nth-child(2) { text-align:right; }
.md-inv2-compare-columns > :nth-child(3),.md-inv2-compare-row > :nth-child(3) { text-align:right; }
.md-inv2-compare-legend { margin-top:5px; color:#91a9c3; font-size:7px; line-height:1.2; text-align:center; }
.md-inv2-compare-row .positive { color:#71e8ff; }
.md-inv2-compare-row .negative { color:#ff7777; }
.md-inv2-compare-row .md-inv2-compare-delta.positive { color:#71e8ff; }
.md-inv2-compare-row .md-inv2-compare-delta.negative { color:#ff7777; }
@media (max-width:430px) {
  .md-inv2-detail-layer { padding-left:8px; padding-right:8px; }
  .md-inv2-detail { width:min(100%,400px); }
  .md-inv2-compare-head { grid-template-columns:84px minmax(0,1fr); gap:9px; }
  .md-inv2-compare-selected-icon-frame { width:84px; height:84px; border-radius:12px; }
  .md-inv2-compare-selected-icon-frame .md-game-icon,.md-inv2-compare-icon { width:68px; height:68px; flex-basis:68px; }
  .md-inv2-compare-selected-title { font-size:15px; }
  .md-inv2-compare-selected-copy small { font-size:8px; }
  .md-inv2-compare-rarity,.md-inv2-compare-equipped-note { font-size:8px; }
  .md-inv2-compare-columns,.md-inv2-compare-row { grid-template-columns:minmax(0,1.1fr) minmax(0,.7fr) minmax(0,1fr); column-gap:3px; }
  .md-inv2-compare-one-screen .md-inv2-compare-row { min-height:25px; padding:3px 4px; font-size:8px; }
  .md-inv2-compare-one-screen .md-inv2-compare-row b { font-size:8px; }
}
@media (max-height:650px) {
  .md-inv2-detail-layer { align-items:flex-start; overflow-y:auto; }
  .md-inv2-detail { max-height:calc(100dvh - 24px); overflow-y:auto; }
}
.md-inv2-favorite-toggle { position:absolute !important; z-index:3 !important; top:10px; left:10px; width:32px; height:32px; padding:2px; border:1px solid rgba(255,209,102,.45); border-radius:50%; background-color:rgba(12,8,27,.92); background-size:contain; color:var(--gold); font-size:19px; cursor:pointer; }
.md-inv2-favorite-toggle.has-art { color:transparent; font-size:0; }
.md-inv2-favorite-toggle.active { filter:brightness(1.25) drop-shadow(0 0 7px rgba(255,209,102,.75)); }
.md-inv2-salvage-preview { margin-top:12px; padding:9px 10px; display:grid; grid-template-columns:1fr auto auto; align-items:center; gap:8px; border:1px solid rgba(86,205,231,.35); border-radius:10px; background:rgba(4,31,55,.52); color:#dcecff; font-size:10px; }
.md-inv2-salvage-preview strong { color:#71e8ff; }
.md-inv2-salvage-preview span { display:inline-flex; align-items:center; gap:3px; white-space:nowrap; }
.md-inv2-detail-actions button:disabled,.md-inv2-overflow-row button:disabled { opacity:.38; cursor:not-allowed; }
.md-inv2-message { color:#ff9b9b; font-size:11px; text-align:center; }
.md-inv2-overflow-popup > p { color:var(--ink-soft); font-size:11px; }
.md-inv2-overflow-list { display:flex; flex-direction:column; gap:6px; max-height:45vh; overflow-y:auto; }
.md-inv2-overflow-row { display:grid; grid-template-columns:34px 1fr auto; align-items:center; gap:8px; padding:7px; border-radius:10px; background:rgba(255,255,255,.05); font-size:11px; }
.md-inv2-overflow-row button { min-width:65px; min-height:34px; padding:4px 8px; }

/* Responsive tokens are layout-specific: never scale the complete mobile UI. */
@media (min-width:431px) and (max-width:700px) {
  .md-root {
    max-width:700px;
    --md-page-pad:clamp(14px,2.8vw,20px);
    --md-page-gap:clamp(10px,1.8vw,13px);
    --md-control-min:50px;
    --md-common-icon:24px;
    --md-dock-height:88px;
    --md-dock-hit:70px;
    --md-dock-icon:44px;
    --md-dock-label:11px;
    --md-dock-gap:7px;
    --md-inv-slot-width:clamp(82px,14vw,96px);
    --md-inv-slot-height:clamp(72px,12vw,84px);
    --md-inv-slot-step:clamp(86px,14.2vw,100px);
    --md-inv-stage-height:calc(var(--md-inv-slot-step) * 3 + var(--md-inv-slot-height) + 20px);
    --md-inv-hero-width:clamp(180px,32vw,225px);
    --md-inv-hero-height:clamp(280px,48vw,340px);
    --md-inv-hero-scale:2.05;
  }
  .md-hub-topbar { padding:12px 14px; border-radius:20px; }
  .md-hub-mark { width:52px; height:52px; flex-basis:52px; }
  .md-hub-profile-copy > strong { font-size:23px; }
  .md-hub-character-meta b,.md-hub-character-meta span { font-size:11px; }
  .md-hub-icon-btn { width:52px; height:52px; font-size:25px; }
  .md-hub-resources button { min-height:44px; padding:7px 9px; font-size:11px; }
  .md-hub-world { min-height:430px; border-radius:26px; }
  .md-hub-gate-focus strong { font-size:72px; }
  .md-hub-town-btn,.md-hub-enter-btn { min-height:78px; }
  .md-hub-town-btn span { font-size:26px; }
  .md-hub-town-btn b { font-size:14px; }
  .md-hub-enter-btn span { font-size:24px; }
  .md-hub-enter-btn small { font-size:10px; }
  .md-hub-more-panel { padding:14px; }
  .md-hub-more-head { font-size:18px; }
  .md-hub-more-head button { width:44px; height:44px; }
  .md-hub-more-grid button { min-height:70px; font-size:24px; }
  .md-hub-more-grid button span { font-size:11px; }

  .md-town-title { min-width:150px; padding:5px 24px 6px; font-size:26px; }
  .md-town-leaderboard { width:122px; }
  .md-town-leaderboard img { width:92px; height:66px; }
  .md-town-leaderboard span { font-size:10px; }
  .md-town-hotspot { min-height:43px; padding:6px 14px; gap:6px; }
  .md-town-hotspot strong { font-size:14px; }
  .md-town-hotspot-icon { font-size:18px; }
  .md-town-dungeon { min-width:205px; min-height:52px; padding:21px 22px 5px; }
  .md-town-dungeon span { font-size:13px; }
  .md-town-chat { width:58px; height:58px; }
  .md-town-chat b { font-size:10px; }

  .md-character-page-title { min-height:60px; grid-template-columns:58px 1fr 58px; }
  .md-character-page-title button { width:52px; height:52px; font-size:39px; }
  .md-character-page-title h1 { font-size:30px; }
  .md-character-summary { padding:14px 17px 12px; }
  .md-character-summary-main strong { font-size:26px; }
  .md-character-summary-main b { font-size:18px; }
  .md-character-level { font-size:14px; }
  .md-character-exp { font-size:11px; }
  .md-character-tabs { min-height:54px; }
  .md-character-tabs button { font-size:17px; }
  .md-stat-card,.md-upgrade-card,.md-skill-list { border-radius:17px; }
  .md-stat-card { padding:12px 13px 9px; }
  .md-stat-card h2,.md-upgrade-head h2 { font-size:15px; }
  .md-derived-row { min-height:33px; font-size:11.5px; }
  .md-upgrade-card { padding:12px; }
  .md-upgrade-row { min-height:46px; grid-template-columns:minmax(110px,1fr) 40px minmax(105px,auto) 40px; gap:8px; }
  .md-upgrade-name { font-size:13px; }
  .md-upgrade-value { font-size:12px; }
  .md-upgrade-row button,.md-skill-level-control button { width:38px; height:36px; }
  .md-character-actions button { min-height:56px; font-size:14px; }
  .md-skill-toolbar { min-height:52px; font-size:17px; }
  .md-skill-filters { min-height:48px; }
  .md-skill-filters button { font-size:12px; }
  .md-skill-upgrade { min-height:82px; grid-template-columns:54px minmax(0,1fr) auto; padding:10px; gap:10px; }
  .md-skill-upgrade-icon { width:52px; height:52px; font-size:29px; }
  .md-skill-upgrade-copy strong { font-size:15px; }
  .md-skill-upgrade-copy small { font-size:10.5px; }
  .md-skill-level-control { grid-template-columns:38px minmax(72px,auto) 38px; }
  .md-skill-level-control > span { font-size:11px; }

  .md-pet-page { min-height:0; height:auto; overflow:hidden; padding:max(var(--md-page-pad),var(--safe-top)) max(var(--md-page-pad),var(--safe-right)) max(var(--md-page-pad),var(--safe-bottom)) max(var(--md-page-pad),var(--safe-left)); }
  .md-friend-page { min-height:0; height:auto; overflow:hidden; padding:max(var(--md-page-pad),var(--safe-top)) max(var(--md-page-pad),var(--safe-right)) max(var(--md-page-pad),var(--safe-bottom)) max(var(--md-page-pad),var(--safe-left)); }
  .md-chat-page { min-height:0; height:auto; overflow:hidden; padding:max(var(--md-page-pad),var(--safe-top)) max(var(--md-page-pad),var(--safe-right)) max(var(--md-page-pad),var(--safe-bottom)) max(var(--md-page-pad),var(--safe-left)); }
  .md-guild-page { min-height:0; height:auto; overflow-y:auto; }
  .md-pet-card { padding:12px 10px 14px; }
  .md-pet-layout { grid-template-columns:minmax(0,1fr) 116px; gap:10px; }
  .md-pet-roster-item { min-height:82px; grid-template-columns:40px minmax(0,1fr); padding:8px 6px; }
  .md-pet-roster-icon { font-size:30px; }
  .md-pet-roster-copy strong { font-size:12px; }
  .md-pet-roster-copy small { font-size:10px; }
  .md-pet-profile { width:min(100%,420px); margin-inline:auto; }
  .md-pet-name-row strong { font-size:20px; }
  .md-pet-name-row span,.md-pet-exp-copy { font-size:11px; }
  .md-pet-role { font-size:9px; }
  .md-pet-role-icon { width:34px; height:34px; }
  .md-pet-star { width:24px; height:24px; }
  .md-pet-primary-stats small { font-size:9px; }
  .md-pet-primary-stats strong { font-size:14px; }
  .md-pet-detail-tabs button { min-height:42px; font-size:12px; }
  .md-pet-secondary-stats div { padding:9px 11px; font-size:12px; }
  .md-pet-skill-copy { font-size:11px; }
  .md-pet-actions .md-buy-btn { min-height:44px; font-size:13px; }

  .md-dungeon-map-header { min-height:66px; grid-template-columns:56px 1fr 56px; }
  .md-dungeon-map-header > button { width:50px; height:50px; font-size:36px; }
  .md-dungeon-map-header h1 { font-size:28px; }
  .md-dungeon-map-header p { font-size:10.5px; }
  .md-dungeon-floor-world { border-radius:23px; }
  .md-dungeon-floor-node { width:142px; min-height:160px; }
  .md-dungeon-door { width:108px; height:132px; }
  .md-dungeon-floor-node.boss .md-dungeon-door { width:118px; height:142px; }
  .md-dungeon-floor-number { min-width:50px; height:29px; font-size:17px; }
  .md-dungeon-floor-state { min-height:21px; font-size:9px; }
  .md-floor-detail-sheet { width:min(100%,620px); margin-inline:auto; padding:18px 20px max(18px,var(--safe-bottom)); }

  .md-inv2-sheet { padding-left:max(22px,var(--safe-left)); padding-right:max(22px,var(--safe-right)); }
  .md-inv2-header { min-height:66px; }
  .md-inv2-header h2 { font-size:28px; }
  .md-inv2-header p { font-size:13px; }
  .md-inv2-ornament { width:145px; height:11px; }
  .md-inv2-equipment { width:min(100%,640px); border-radius:24px; }
  .md-inv2-slots { inset:12px; }
  .md-inv2-slot-icon { height:42px; font-size:28px; }
  .md-inv2-slot-label { font-size:10px; }
  .md-inv2-badge { right:7px; top:5px; font-size:15px; }
  .md-inv2-tools { margin-top:8px; }
  .md-inventory-title { font-size:20px; }
  .md-inventory-count { font-size:12px; }
  .md-inv2-icon-btn { width:52px; height:52px; border-radius:13px; font-size:26px; }
  .md-inv2-grid { grid-template-columns:repeat(auto-fill,minmax(72px,1fr)); gap:8px; }
  .md-inventory-toggle { min-height:44px; font-size:13px; }
  .md-inv2-popup { width:min(100%,540px); padding:24px; }
  .md-inv2-popup h3 { font-size:24px; }
  .md-inv2-popup-close,.md-inv2-favorite-toggle { width:44px; height:44px; }
  .md-inv2-filter-row { padding:9px 0; font-size:14px; }
  .md-inv2-filter-row select { min-height:44px; font-size:14px; }
  .md-inv2-popup-actions button,.md-inv2-detail-actions button { min-height:48px; font-size:14px; }
  .md-inv2-detail-head h3 { font-size:23px; }
  .md-inv2-detail-head p,.md-inv2-stat-list > div,.md-inv2-compare-row { font-size:13px; }
  .md-inv2-compare-columns { font-size:10px; }
}
@media (min-width:701px) {
  .md-root {
    max-width:820px;
    --md-page-pad:24px;
    --md-page-gap:14px;
    --md-control-min:56px;
    --md-common-icon:28px;
    --md-dock-height:100px;
    --md-dock-hit:80px;
    --md-dock-icon:50px;
    --md-dock-label:12px;
    --md-dock-gap:10px;
    --md-inv-slot-width:108px;
    --md-inv-slot-height:94px;
    --md-inv-slot-step:116px;
    --md-inv-stage-height:462px;
    --md-inv-hero-width:270px;
    --md-inv-hero-height:390px;
    --md-inv-hero-scale:2.45;
  }
  .md-hub-topbar { padding:14px 18px; border-radius:22px; }
  .md-hub-mark { width:58px; height:58px; flex-basis:58px; }
  .md-hub-profile-copy > strong { font-size:27px; }
  .md-hub-character-meta b,.md-hub-character-meta span { font-size:12px; }
  .md-hub-icon-btn { width:58px; height:58px; font-size:28px; }
  .md-hub-resources button { min-height:46px; padding:8px 11px; font-size:12px; }
  .md-hub-world { min-height:480px; border-radius:28px; }
  .md-hub-gate-focus strong { font-size:82px; }
  .md-hub-world-actions { left:18px; right:18px; bottom:18px; gap:14px; }
  .md-hub-town-btn,.md-hub-enter-btn { min-height:88px; }
  .md-hub-town-btn span { font-size:30px; }
  .md-hub-town-btn b { font-size:16px; }
  .md-hub-enter-btn span { font-size:28px; }
  .md-hub-enter-btn small { font-size:11px; }
  .md-hub-more-panel { padding:16px; }
  .md-hub-more-head { font-size:20px; }
  .md-hub-more-head button { width:48px; height:48px; }
  .md-hub-more-grid button { min-height:78px; font-size:27px; }
  .md-hub-more-grid button span { font-size:12px; }

  .md-town-title { min-width:166px; padding:6px 28px 7px; font-size:29px; }
  .md-town-leaderboard { width:136px; }
  .md-town-leaderboard img { width:104px; height:74px; }
  .md-town-leaderboard span { font-size:11px; }
  .md-town-hotspot { min-height:48px; padding:7px 17px; gap:7px; }
  .md-town-hotspot strong { font-size:16px; }
  .md-town-hotspot-icon { font-size:20px; }
  .md-town-dungeon { min-width:230px; min-height:58px; padding:24px 25px 6px; }
  .md-town-dungeon span { font-size:14px; }
  .md-town-chat { width:64px; height:64px; }
  .md-town-chat b { font-size:11px; }

  .md-character-page-title { min-height:66px; grid-template-columns:64px 1fr 64px; }
  .md-character-page-title button { width:58px; height:58px; font-size:42px; }
  .md-character-page-title h1 { font-size:34px; }
  .md-character-summary { padding:16px 20px 14px; }
  .md-character-summary-main strong { font-size:29px; }
  .md-character-summary-main b { font-size:20px; }
  .md-character-level { font-size:15px; }
  .md-character-exp { font-size:12px; }
  .md-character-tabs { min-height:60px; }
  .md-character-tabs button { font-size:19px; }
  .md-stat-card,.md-upgrade-card,.md-skill-list { border-radius:18px; }
  .md-stat-card { padding:14px 16px 11px; }
  .md-stat-card h2,.md-upgrade-head h2 { font-size:17px; }
  .md-derived-row { min-height:37px; font-size:13px; }
  .md-upgrade-card { padding:14px; }
  .md-upgrade-row { min-height:50px; grid-template-columns:minmax(130px,1fr) 44px minmax(120px,auto) 44px; gap:10px; }
  .md-upgrade-name { font-size:15px; }
  .md-upgrade-value { font-size:14px; }
  .md-upgrade-row button,.md-skill-level-control button { width:42px; height:40px; }
  .md-character-actions button { min-height:62px; font-size:15px; }
  .md-skill-toolbar { min-height:58px; font-size:19px; }
  .md-skill-filters { min-height:52px; }
  .md-skill-filters button { font-size:14px; }
  .md-skill-upgrade { min-height:90px; grid-template-columns:60px minmax(0,1fr) auto; padding:12px; gap:12px; }
  .md-skill-upgrade-icon { width:58px; height:58px; font-size:32px; }
  .md-skill-upgrade-copy strong { font-size:17px; }
  .md-skill-upgrade-copy small { font-size:12px; }
  .md-skill-level-control { grid-template-columns:42px minmax(82px,auto) 42px; }
  .md-skill-level-control > span { font-size:12px; }

  .md-pet-page { min-height:0; height:auto; overflow:hidden; padding:max(var(--md-page-pad),var(--safe-top)) max(var(--md-page-pad),var(--safe-right)) max(var(--md-page-pad),var(--safe-bottom)) max(var(--md-page-pad),var(--safe-left)); }
  .md-friend-page { min-height:0; height:auto; overflow:hidden; padding:max(var(--md-page-pad),var(--safe-top)) max(var(--md-page-pad),var(--safe-right)) max(var(--md-page-pad),var(--safe-bottom)) max(var(--md-page-pad),var(--safe-left)); }
  .md-chat-page { min-height:0; height:auto; overflow:hidden; padding:max(var(--md-page-pad),var(--safe-top)) max(var(--md-page-pad),var(--safe-right)) max(var(--md-page-pad),var(--safe-bottom)) max(var(--md-page-pad),var(--safe-left)); }
  .md-guild-page { min-height:0; height:auto; overflow-y:auto; }
  .md-pet-card { padding:14px 12px 16px; }
  .md-pet-layout { grid-template-columns:minmax(0,1fr) 132px; gap:14px; }
  .md-pet-roster-item { min-height:90px; grid-template-columns:42px minmax(0,1fr); padding:9px 7px; }
  .md-pet-roster-icon { font-size:34px; }
  .md-pet-roster-copy strong { font-size:13px; }
  .md-pet-roster-copy small { font-size:11px; }
  .md-pet-profile { width:min(100%,460px); margin-inline:auto; }
  .md-pet-name-row strong { font-size:22px; }
  .md-pet-name-row span,.md-pet-exp-copy { font-size:12px; }
  .md-pet-role { font-size:10px; }
  .md-pet-role-icon { width:38px; height:38px; }
  .md-pet-star { width:27px; height:27px; }
  .md-pet-primary-stats small { font-size:10px; }
  .md-pet-primary-stats strong { font-size:16px; }
  .md-pet-detail-tabs button { min-height:46px; font-size:13px; }
  .md-pet-secondary-stats div { padding:10px 12px; font-size:13px; }
  .md-pet-skill-copy { font-size:12px; }
  .md-pet-actions .md-buy-btn { min-height:48px; font-size:14px; }

  .md-dungeon-map-header { min-height:72px; grid-template-columns:62px 1fr 62px; }
  .md-dungeon-map-header > button { width:56px; height:56px; font-size:40px; }
  .md-dungeon-map-header h1 { font-size:31px; }
  .md-dungeon-map-header p { font-size:12px; }
  .md-dungeon-floor-world { border-radius:25px; }
  .md-dungeon-floor-node { width:154px; min-height:174px; }
  .md-dungeon-door { width:118px; height:144px; }
  .md-dungeon-floor-node.boss .md-dungeon-door { width:130px; height:154px; }
  .md-dungeon-floor-number { min-width:54px; height:31px; font-size:19px; }
  .md-dungeon-floor-state { min-height:23px; font-size:10px; }
  .md-floor-detail-sheet { width:min(100%,700px); margin-inline:auto; padding:20px 24px max(20px,var(--safe-bottom)); }

  .md-inv2-sheet { padding-left:max(34px,var(--safe-left)); padding-right:max(34px,var(--safe-right)); }
  .md-inv2-header { min-height:72px; }
  .md-inv2-header h2 { font-size:32px; }
  .md-inv2-header p { font-size:14px; }
  .md-inv2-ornament { width:165px; height:12px; }
  .md-inv2-equipment { width:min(100%,720px); border-radius:26px; }
  .md-inv2-slots { inset:14px; }
  .md-inv2-slot-icon { height:50px; font-size:32px; }
  .md-inv2-slot-label { font-size:11px; }
  .md-inv2-badge { right:8px; top:6px; font-size:17px; }
  .md-inv2-tools { margin-top:10px; }
  .md-inventory-title { font-size:23px; }
  .md-inventory-count { font-size:13px; }
  .md-inv2-icon-btn { width:58px; height:58px; border-radius:15px; font-size:29px; }
  .md-inv2-grid { grid-template-columns:repeat(auto-fill,minmax(82px,1fr)); gap:10px; }
  .md-inventory-toggle { min-height:48px; font-size:14px; }
  .md-inv2-popup { width:min(100%,620px); padding:28px; }
  .md-inv2-popup h3 { font-size:27px; }
  .md-inv2-popup-close,.md-inv2-favorite-toggle { width:48px; height:48px; }
  .md-inv2-filter-row { padding:10px 0; font-size:15px; }
  .md-inv2-filter-row select { min-height:48px; font-size:15px; }
  .md-inv2-popup-actions button,.md-inv2-detail-actions button { min-height:52px; font-size:15px; }
  .md-inv2-detail-head h3 { font-size:26px; }
  .md-inv2-detail-head p,.md-inv2-stat-list > div,.md-inv2-compare-row { font-size:14px; }
  .md-inv2-compare-columns { font-size:11px; }
}
@media (min-width:431px) and (max-height:700px) {
  .md-root {
    --md-page-pad:10px;
    --md-page-gap:7px;
    --md-dock-height:72px;
    --md-dock-hit:56px;
    --md-dock-icon:36px;
    --md-dock-label:9px;
    --md-inv-slot-width:80px;
    --md-inv-slot-height:68px;
    --md-inv-slot-step:82px;
    --md-inv-stage-height:334px;
    --md-inv-hero-width:175px;
    --md-inv-hero-height:250px;
    --md-inv-hero-scale:1.82;
  }
  .md-hub-world { min-height:340px; }
  .md-character-page-title,.md-dungeon-map-header { min-height:50px; }
  .md-character-summary { padding-block:9px; }
  .md-inv2-sheet { padding-top:4px; }
  .md-inv2-header { min-height:48px; padding-bottom:4px; }
  .md-inv2-popup { max-height:calc(100dvh - 16px - var(--safe-top) - var(--safe-bottom)); padding:16px 20px; }
  .md-pet-page { overflow-y:auto; }
  .md-friend-page { overflow-y:auto; }
  .md-chat-page { overflow-y:auto; }
  .md-guild-page { overflow-y:auto; }
}
@media (max-width:380px) {
  .md-inv2-sheet { padding-left:9px; padding-right:9px; }
  .md-inv2-equipment { height:306px; }
  .md-inv2-equip-slot { width:66px; height:60px; }
  .md-inv2-equip-slot.l2,.md-inv2-equip-slot.r2 { top:71px; }
  .md-inv2-equip-slot.l3,.md-inv2-equip-slot.r3 { top:142px; }
  .md-inv2-equip-slot.l4 { top:213px; }
  .md-inv2-hero { inset:0; width:100%; height:100%; top:0; bottom:0; transform:none; }
  .md-inv2-hero .md-sprite-wrap { transform:scale(1.56); }
  .md-inv2-grid { gap:5px; }
  .md-inv2-detail { padding:22px 20px 18px; }
  .md-inv2-compare-head { grid-template-columns:72px minmax(0,1fr); gap:8px; }
  .md-inv2-compare-selected-icon-frame { width:72px; height:72px; }
  .md-inv2-compare-selected-icon-frame .md-game-icon,.md-inv2-compare-icon { width:58px; height:58px; flex-basis:58px; }
  .md-inv2-compare-columns,.md-inv2-compare-row { grid-template-columns:minmax(0,1.1fr) minmax(0,.7fr) minmax(0,1fr); padding-inline:6px; }
  .md-inv2-salvage-preview { grid-template-columns:1fr 1fr; }
  .md-inv2-salvage-preview strong { grid-column:1 / -1; }
}

/* ---- manifest-backed item icons ---- */
.md-game-icon { width:1.35em; height:1.35em; object-fit:contain; object-position:center; display:inline-block; vertical-align:-0.28em; flex:0 0 auto; }
.md-game-icon.fallback { width:auto; height:auto; object-fit:initial; vertical-align:baseline; }
.md-game-icon.md-inv2-detail-icon { width:62px; height:62px; }
.md-game-icon.md-inv2-compare-icon { width:34px; height:34px; flex:0 0 34px; }
.md-resource-icon { width:18px; height:18px; vertical-align:-4px; }
.md-inline-item-icon { width:20px; height:20px; vertical-align:-5px; margin-right:2px; }
.md-shop-item-icon, .md-detail-item-icon, .md-drop-item-icon { width:28px; height:28px; vertical-align:-8px; margin-right:3px; }
.md-equipped-item-icon { width:34px; height:34px; margin:auto; }
.md-inventory-item-icon { width:34px; height:34px; }
.md-quickslot-item-icon { width:30px; height:30px; vertical-align:middle; }
@media (min-width:431px) and (max-width:700px) {
  .md-resource-icon { width:22px; height:22px; }
  .md-inline-item-icon { width:24px; height:24px; }
  .md-equipped-item-icon,.md-inventory-item-icon { width:42px; height:42px; }
  .md-game-icon.md-inv2-detail-icon { width:78px; height:78px; }
  .md-game-icon.md-inv2-compare-icon { width:40px; height:40px; flex-basis:40px; }
}
@media (min-width:701px) {
  .md-resource-icon { width:25px; height:25px; }
  .md-inline-item-icon { width:28px; height:28px; }
  .md-equipped-item-icon,.md-inventory-item-icon { width:50px; height:50px; }
  .md-game-icon.md-inv2-detail-icon { width:90px; height:90px; }
  .md-game-icon.md-inv2-compare-icon { width:46px; height:46px; flex-basis:46px; }
}
@media (max-width:380px) {
  .md-game-icon.md-inv2-compare-icon { width:28px; height:28px; flex-basis:28px; }
}
.md-floor-reward-icon { width:28px; height:28px; vertical-align:middle; }
.md-mail-reward-icons { display:flex; flex-wrap:wrap; align-items:center; gap:6px 10px; }
.md-mail-reward-icons > span { display:inline-flex; align-items:center; gap:3px; }
.md-equip-stat-chip, .md-hub-resources > button, .md-status-chip, .md-shop-lv { display:inline-flex; align-items:center; gap:3px; }
.md-inventory-cell-icon { display:flex; align-items:center; justify-content:center; }
@media (max-width:380px) {
  .md-resource-icon { width:16px; height:16px; }
  .md-inline-item-icon { width:18px; height:18px; }
  .md-shop-item-icon, .md-detail-item-icon, .md-drop-item-icon { width:24px; height:24px; }
  .md-equipped-item-icon, .md-inventory-item-icon { width:30px; height:30px; }
  .md-quickslot-item-icon { width:26px; height:26px; }
}


/* Raid content must scroll inside the viewport-fit game shell, not the document. */
.md-raid-scroll-panel { min-height:0; max-height:100%; overflow-x:hidden; overflow-y:auto; overscroll-behavior:contain; -webkit-overflow-scrolling:touch; padding-bottom:max(14px,var(--safe-bottom)); }
/* Desktop character selection fits its shell without an unnecessary scrollbar. */
@media (max-height:700px) { .md-character-select-wrap { overflow-y:auto; justify-content:flex-start; } }

/* ---- mobile web polish ---- */
@media (max-width: 480px) {
  body { padding: 0 !important; }
  .md-root { max-width: 100%; min-height: 100vh; min-height: 100dvh; border-radius: 0; box-shadow: none; }
}
.md-btn { min-height: 46px; }
.md-raid-boss-sprite { display:block; width:min(72vw, 280px); height:clamp(180px, 42vh, 310px); margin:10px auto 4px; object-fit:contain; object-position:center; user-select:none; -webkit-user-drag:none; }
.md-raid-boss-fallback { display:flex; align-items:center; justify-content:center; min-height:180px; border:1px dashed rgba(255,209,102,.45); border-radius:18px; background:radial-gradient(circle, rgba(167,139,240,.22), rgba(16,18,32,.18) 70%); color:var(--gold); font-size:22px; font-weight:900; letter-spacing:.18em; }
.md-toast { position: sticky; top: 4px; z-index: 20; margin: 0 auto 10px; padding: 10px 14px; border-radius: 12px; background: linear-gradient(135deg, var(--violet-deep), var(--violet)); border: 1px solid var(--gold-glow); color: var(--ink); font-size: 13px; text-align: center; box-shadow: 0 6px 16px rgba(0,0,0,0.4); animation: mdToastIn 0.25s ease-out; }
.md-save-state { position:fixed; z-index:90; top:max(8px,var(--safe-top-eff)); left:50%; transform:translateX(-50%); max-width:calc(100% - 24px); padding:6px 11px; border-radius:999px; background:rgba(25,18,45,.94); border:1px solid rgba(255,209,102,.5); color:var(--ink-soft); font-size:11px; line-height:1.3; text-align:center; box-shadow:0 4px 16px rgba(0,0,0,.36); pointer-events:none; }
.md-save-state-failed { background:rgba(82,20,35,.96); border-color:#ef7a8f; color:#fff; }
.md-daily-toast-overlay { position:absolute; inset:0; z-index:20; background:transparent; display:flex; align-items:center; justify-content:center; padding:20px; }
.md-daily-toast-card { position:relative; width:100%; max-width:320px; background:linear-gradient(180deg,#30204f 0%,#1b1233 100%); border:1.5px solid var(--gold-deep); border-radius:18px; padding:18px 16px 14px; box-shadow:0 10px 32px rgba(0,0,0,.5), 0 0 0 1px rgba(255,209,102,0.15); text-align:center; animation: mdToastIn 0.25s ease-out; }
.md-daily-toast-card-wide { max-width:360px; max-height:88vh; overflow-y:auto; }
.md-daily-toast-close { position:absolute; top:8px; right:10px; background:none; border:none; color:var(--ink-soft); font-size:18px; line-height:1; padding:4px; cursor:pointer; }
.md-daily-toast-hint { font-size:11px; color:var(--ink-soft); margin-top:10px; }
.md-daily-calendar { display:grid; grid-template-columns:repeat(4, 1fr); gap:6px; margin-top:12px; }
.md-daily-day { border-radius:12px; padding:6px 3px 7px; border:1px solid rgba(255,209,102,.25); background:rgba(0,0,0,.22); display:flex; flex-direction:column; align-items:center; gap:3px; }
.md-daily-day-num { font-size:9.5px; font-weight:800; color:var(--ink-soft); }
.md-daily-day-reward { font-size:9px; color:var(--ink); min-height:14px; display:flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:1px; }
.md-daily-day-badge { font-size:13px; }
.md-daily-day-claimed { border-color:rgba(120,220,150,.55); background:rgba(70,180,110,.16); }
.md-daily-day-claimed .md-daily-day-num { color:#9BE6B4; }
.md-daily-day-claimable { border-color:var(--gold); background:rgba(255,209,102,.16); box-shadow:0 0 0 1px rgba(255,209,102,.3); animation: mdToastIn 0.4s ease-out; }
.md-daily-day-claimable .md-daily-day-num { color:var(--gold); }
.md-daily-day-locked { opacity:.55; }
.md-daily-countdown { font-size:12px; color:var(--ink-soft); margin:2px 0 0; font-weight:700; }
.md-daily-countdown-time { font-family:'Baloo 2'; font-size:16px; font-weight:800; color:var(--gold); letter-spacing:0.5px; }
@keyframes mdToastIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
.md-fab, .md-buy-btn, select.md-select { touch-action: manipulation; }
/* ---- blacksmith anvil result animation ---- */
@keyframes anvil-success-flash {
  0% { box-shadow: 0 0 0 0 rgba(255,209,102,0.0); transform: scale(1); }
  30% { box-shadow: 0 0 22px 6px rgba(255,209,102,0.65); transform: scale(1.05); }
  100% { box-shadow: 0 0 0 0 rgba(255,209,102,0.0); transform: scale(1); }
}
@keyframes anvil-fail-shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-6px); }
  40% { transform: translateX(6px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(4px); }
}
.md-anvil-result-success { animation: anvil-success-flash 0.6s ease-out; }
.md-anvil-result-fail { animation: anvil-fail-shake 0.4s ease-in-out; border-color: #ff5566 !important; }
.md-blacksmith-icon { font-size: 40px; text-align: center; margin: 6px 0; transition: transform 0.15s ease; }
.md-forge-phaser-presentation { position:relative; width:100%; height:96px; overflow:hidden; pointer-events:none; }
.md-forge-phaser-presentation canvas { display:block; width:100% !important; height:100% !important; }
.md-friend-player-cell { display:flex; align-items:center; gap:6px; min-width:0; }
.md-friend-online-dot { flex:0 0 auto; }
.md-player-card-trigger { display:inline-flex; align-items:center; gap:6px; min-height:44px; padding:3px 6px; border:0; border-radius:10px; background:transparent; color:var(--ink-soft); font:inherit; font-weight:800; text-align:left; cursor:pointer; }
.md-player-card-trigger:hover, .md-player-card-trigger:focus-visible { background:rgba(255,209,102,.13); outline:2px solid rgba(255,209,102,.55); outline-offset:1px; }
.md-player-card-trigger img { width:28px; height:28px; object-fit:contain; border-radius:50%; background:#101e38; }
.md-player-card-trigger small { color:var(--gold); font-size:10px; white-space:nowrap; }
.md-chat-sender .md-player-card-trigger { min-height:30px; padding:0 4px; color:var(--ink-soft); }
.md-chat-sender .md-player-card-trigger img { width:22px; height:22px; }
.md-player-card-overlay {
  --ink:#F3EEFF;
  --ink-soft:#B9AEDD;
  --gold:#FFD166;
  position:fixed;
  inset:0;
  z-index:140;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:max(14px,var(--safe-top-eff)) max(10px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(10px,env(safe-area-inset-left));
  background:rgba(4,8,24,.48);
  backdrop-filter:blur(2px);
  color:var(--ink);
  font-family:'Baloo 2',sans-serif;
}
.md-player-card-overlay,
.md-player-card-overlay * { box-sizing:border-box; }
.md-player-card {
  position:relative;
  width:min(94vw,760px);
  aspect-ratio:8/5;
  min-height:0;
  max-height:calc(100dvh - max(28px,var(--safe-top-eff)) - max(28px,env(safe-area-inset-bottom)));
  padding:7.5% 5.5% 4.5%;
  border:0;
  border-radius:22px;
  background-image:var(--player-card-bg);
  background-size:100% 100%;
  background-position:center;
  box-shadow:0 18px 60px rgba(0,0,0,.62);
  overflow:hidden;
}
.md-player-card::before { display:none; }
.md-player-card > * { position:relative; z-index:1; }
.md-player-card-close { position:absolute; z-index:3; top:2.2%; right:2.2%; width:clamp(36px,7vw,56px); aspect-ratio:1; padding:0; border:0; background:transparent; cursor:pointer; }
.md-player-card-close img { width:100%; height:100%; object-fit:contain; }
.md-player-card-main { display:grid; grid-template-columns:34% 1fr; gap:4.5%; align-items:center; height:68%; min-height:0; }
.md-player-card-identity { display:flex; flex-direction:column; align-items:center; justify-content:center; min-width:0; height:100%; }
.md-player-card-avatar { position:relative; width:min(82%,190px); aspect-ratio:1; margin:0 auto 7%; border-radius:50%; background:#101e38; overflow:hidden; isolation:isolate; }
.md-player-card-avatar-frame { position:absolute; inset:0; width:100%; height:100%; object-fit:contain; z-index:20; pointer-events:none; }
.md-player-card-placeholder, .md-player-card-avatar > img:not(.md-player-card-avatar-frame) { position:absolute; left:50%; top:50%; width:82%; height:82%; object-fit:contain; transform:translate(-50%,-50%); }
.md-player-card-nameplate { width:92%; min-height:0; aspect-ratio:4.1/1; display:flex; align-items:center; justify-content:center; padding:4% 8%; background-image:var(--player-card-name-plate); background-size:100% 100%; background-position:center; text-align:center; }
.md-player-card-nameplate h2 { margin:0; color:#fff0a8; font-size:clamp(14px,3.2vw,23px); line-height:1; overflow-wrap:anywhere; }
.md-player-card-details { width:100%; min-width:0; height:88%; margin:0; padding:7% 6%; border-radius:14px; background-image:var(--player-card-detail-panel); background-size:100% 100%; background-position:center; color:var(--ink-soft); display:flex; flex-direction:column; justify-content:center; }
.md-player-card-details > div { display:flex; align-items:center; justify-content:space-between; gap:10px; min-height:20%; border-bottom:1px solid rgba(160,197,243,.16); font-size:clamp(12px,2.5vw,18px); }
.md-player-card-details > div:last-child { border-bottom:0; }
.md-player-card-details span { color:#b7cbe9; }
.md-player-card-details strong, .md-player-card-guild-link { color:#fff0a8; font-weight:900; text-align:right; overflow-wrap:anywhere; }
.md-player-card-guild-link { padding:0; border:0; background:transparent; font:inherit; cursor:pointer; text-decoration:underline; text-underline-offset:3px; }
.md-player-card-actions { display:grid; grid-template-columns:1fr 1fr; gap:4%; align-items:center; width:76%; margin:1.2% auto 0; }
.md-player-card-guild-button,
.md-player-card-friend-button {
  min-height:0;
  aspect-ratio:3.9/1;
  border:0;
  background-size:100% 100%;
  background-position:center;
  background-repeat:no-repeat;
  font:inherit;
  font-size:clamp(12px,2.35vw,17px);
  font-weight:1000;
  letter-spacing:.01em;
  line-height:1.05;
  -webkit-font-smoothing:antialiased;
  text-align:center;
  cursor:pointer;
  padding:0 8%;
  display:flex;
  align-items:center;
  justify-content:center;
}
.md-player-card-guild-button { background-image:var(--player-card-button-primary); color:#fff7d6; text-shadow:0 1px 2px rgba(63,35,0,.85),0 0 3px rgba(0,0,0,.55); }
.md-player-card-friend-button { background-image:var(--player-card-button-secondary); color:#ffffff; text-shadow:0 1px 2px rgba(0,0,0,.9),0 0 3px rgba(0,32,80,.8); }
.md-player-card-guild-button:disabled,
.md-player-card-friend-button:disabled { opacity:.72; cursor:default; }

.md-arena-player-card-overlay .md-player-card { width:min(98vw,800px); aspect-ratio:8/5.5; padding:7% 4.5% 3.8%; }
.md-arena-player-card-overlay .md-player-card-main { grid-template-columns:32% minmax(0,1fr); gap:3%; height:72%; }
.md-arena-player-card-overlay .md-player-card-details { height:100%; padding:5.5% 4.5%; }
.md-arena-player-card-details > div { min-height:14%; font-size:clamp(11px,2.25vw,16px); }
.md-arena-player-card-details strong { max-width:66%; min-width:0; }
.md-arena-card-equipment { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.md-arena-card-equipment-row { min-width:0; min-height:26% !important; flex-direction:column; align-items:stretch !important; justify-content:center !important; gap:3px !important; }
.md-arena-card-equipment-row > span { line-height:1; }
.md-arena-equipment-icons { width:100%; max-width:none; min-width:0; display:flex; flex-wrap:nowrap; justify-content:flex-end; gap:3px; overflow:hidden; }
.md-arena-equipment-icon { position:relative; flex:1 1 26px; min-width:0; max-width:26px; width:auto; height:auto; aspect-ratio:1; display:grid; place-items:center; border:1px solid rgba(255,209,102,.35); border-radius:8px; background:rgba(4,13,35,.72); }
.md-arena-equipment-item-icon { width:82%; height:82%; max-width:25px; max-height:25px; object-fit:contain; }
.md-arena-equipment-icon i { position:absolute; right:-2px; bottom:-3px; min-width:15px; padding:0 2px; border-radius:6px; background:#071126; color:#ffe49a; font-size:8px; font-style:normal; font-weight:900; line-height:13px; }
.md-arena-page-header { flex:0 0 auto; min-height:54px; display:grid; grid-template-columns:44px 42px minmax(0,1fr); align-items:center; gap:8px; }
.md-arena-page-header > button { grid-column:1; }
.md-arena-brand-emblem { grid-column:2; width:42px; height:42px; object-fit:contain; filter:drop-shadow(0 2px 6px rgba(0,0,0,.42)); }
.md-arena-page-header h1 { grid-column:3; justify-self:start; margin:0; padding:3px 0 3px 2px; }
/* Arena uses a real flow footer so the dock reserves layout space instead of covering the scroll surface. */
/* Arena follows Inventory V2's flow-footer shell: scrollable content flexes, GameDock reserves its own space. */
.md-arena-v2 { display:flex; flex-direction:column; flex:1 1 auto; min-height:0; max-height:100%; overflow:hidden; padding-bottom:max(8px,var(--safe-bottom)); position:relative; }
.md-arena-global-currency { flex:0 0 auto; }
.md-arena-scroll { flex:1 1 auto; min-height:0; overflow-y:auto; overscroll-behavior:contain; scrollbar-width:thin; display:flex; flex-direction:column; gap:8px; padding:0 max(var(--md-page-pad),var(--safe-right)) 10px max(var(--md-page-pad),var(--safe-left)); }
.md-arena-v2 > .md-hub-dock { position:static; flex:0 0 auto; min-height:var(--md-dock-height); width:auto; max-width:none; margin:0 max(var(--md-page-pad),var(--safe-right)) max(var(--md-page-pad),var(--safe-bottom)) max(var(--md-page-pad),var(--safe-left)); z-index:20; transform:none; }
.md-arena-v2 > .md-hub-more-panel { position:absolute; left:var(--md-page-pad); right:var(--md-page-pad); bottom:calc(var(--md-dock-height) + var(--safe-bottom) + 14px); width:auto; max-width:none; transform:none; z-index:91; margin:0; }
.md-arena-hub-panel,.md-arena-hub-row { position:relative; isolation:isolate; border:0 !important; background:transparent !important; box-shadow:none !important; }
.md-arena-hub-panel::before,.md-arena-hub-row::before { content:""; position:absolute; inset:0; z-index:-1; pointer-events:none; background:rgba(5,15,36,.9); }
.md-arena-hub-panel::before { border:20px solid transparent; border-image-source:var(--arena-panel-frame); border-image-slice:64 fill; border-image-width:20px; border-image-repeat:stretch; }
.md-arena-hub-row::before { border:12px solid transparent; border-image-source:var(--arena-row-frame); border-image-slice:48 fill; border-image-width:12px; border-image-repeat:stretch; background:rgba(5,15,36,.72); }
.md-arena-hub-panel.md-card { padding:14px 16px; }
.md-arena-summary-panel { padding-top:12px !important; padding-bottom:12px !important; }
.md-arena-battle-panel { display:flex; flex-direction:column; gap:7px; }
.md-arena-battle-panel > .md-btn { align-self:center; }
.md-arena-hub-row { min-height:54px; margin:0; padding:10px 12px; border-radius:0; }
.md-arena-ranking-row,.md-arena-history-row { display:flex; align-items:center; min-height:48px; }
.md-arena-tab-row { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:4px; }
.md-arena-tab-row .md-arena-tab { min-width:0; min-height:68px; padding:5px 2px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:2px; border:9px solid transparent; border-image-slice:22 fill; border-image-width:9px; border-image-repeat:stretch; border-radius:0; background:rgba(5,15,36,.78) !important; box-shadow:none !important; color:#e8edf7; white-space:nowrap; }
.md-arena-tab-row .md-arena-tab.active { border-image-source:var(--arena-tab-active); color:#fff4c0; }
.md-arena-tab-row .md-arena-tab.inactive { border-image-source:var(--arena-tab-inactive); color:#c2c9d6; }
.md-arena-tab-icon { width:28px; height:28px; object-fit:contain; flex:0 0 28px; pointer-events:none; }
.md-arena-tab-label { font-size:9px; line-height:1; font-weight:900; letter-spacing:.25px; pointer-events:none; }
.md-arena-tab:active:not(:disabled) { transform:translateY(1px); }
.md-arena-art-btn { min-height:42px; display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:6px 12px; border:8px solid transparent !important; border-image-slice:32 fill !important; border-image-width:8px !important; border-image-repeat:stretch !important; border-radius:0 !important; background:transparent !important; box-shadow:none !important; color:#f4f7ff; text-shadow:0 1px 2px rgba(0,0,0,.75); }
.md-arena-art-btn.primary { border-image-source:var(--arena-button-primary) !important; color:#fff1ad; }
.md-arena-art-btn.secondary { border-image-source:var(--arena-button-secondary) !important; }
.md-arena-art-btn.danger { border-image-source:var(--arena-button-danger) !important; color:#ffe7e7; }
.md-arena-art-btn:disabled { opacity:.56; filter:saturate(.72); }
.md-arena-action-icon { width:20px; height:20px; flex:0 0 20px; object-fit:contain; pointer-events:none; }
.md-arena-info-button { align-self:flex-start; min-width:138px; }
.md-arena-refresh-button { min-width:132px; }
.md-arena-player-card-btn { min-width:126px; }
.md-arena-summary-hint { margin:0; color:#9fb0c8; font-size:9px; font-weight:800; }
.md-arena-skill-setup-grid { display:grid; grid-template-columns:1fr 1fr; gap:7px; margin:9px 0; }
.md-arena-setup-picker { position:relative; min-width:0; border:1px solid rgba(255,209,102,.36); border-radius:11px; background:rgba(3,13,34,.86); }
.md-arena-setup-picker > summary { min-width:0; min-height:48px; display:flex; align-items:center; gap:8px; padding:6px 9px; list-style:none; color:#eef7ff; cursor:pointer; touch-action:manipulation; }
.md-arena-setup-picker > summary::-webkit-details-marker { display:none; }
.md-arena-pet-picker > summary > span:not(.md-arena-pet-avatar) { min-width:0; flex:1; display:flex; flex-direction:column; color:#aebed4; font-size:8px; font-weight:900; }
.md-arena-setup-picker > summary b { overflow:hidden; color:#eef7ff; font-size:11px; text-overflow:ellipsis; white-space:nowrap; }
.md-arena-setup-picker > summary i { color:#ffe39a; font-size:8px; font-style:normal; font-weight:900; }
.md-arena-pet-picker { margin:8px 0; }
.md-arena-pet-avatar { width:36px; height:36px; flex:0 0 36px; display:grid; place-items:center; border:1px solid rgba(100,196,255,.32); border-radius:8px; background:radial-gradient(circle,rgba(79,168,224,.22),rgba(3,13,34,.9)); font-size:21px; }
.md-arena-setup-options { position:absolute; z-index:35; top:calc(100% + 4px); left:0; right:0; max-height:min(42dvh,310px); padding:6px; display:grid; gap:5px; overflow-y:auto; border:1px solid rgba(255,209,102,.5); border-radius:11px; background:rgba(5,13,34,.99); box-shadow:0 12px 28px rgba(0,0,0,.58); }
.md-arena-setup-options button { min-width:0; min-height:48px; padding:5px 8px; display:grid; grid-template-columns:38px minmax(0,1fr) auto; align-items:center; gap:7px; border:1px solid rgba(111,177,226,.23); border-radius:9px; background:rgba(255,255,255,.035); color:#eaf4ff; text-align:left; cursor:pointer; }
.md-arena-setup-options button.selected { border-color:#ffe39a; background:rgba(255,209,102,.11); }\n.md-arena-setup-options button:disabled { opacity:.38; cursor:not-allowed; filter:saturate(.65); }
.md-arena-setup-options button b { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.md-arena-setup-options button small { color:#aebed4; white-space:nowrap; }
.md-arena-skill-setup-slot { position:relative; min-width:0; min-height:56px; padding:6px 9px 6px 50px; display:flex; align-items:center; gap:8px; border:1px solid rgba(255,209,102,.36); border-radius:11px; background:rgba(3,13,34,.86); color:#eef7ff; text-align:left; cursor:pointer; touch-action:manipulation; font:inherit; }
.md-arena-skill-setup-slot.empty { border-style:dashed; opacity:.74; }
.md-arena-skill-setup-slot:hover,.md-arena-skill-setup-slot[aria-expanded="true"] { opacity:1; border-color:rgba(255,209,102,.7); }
.md-arena-setup-options-portal { position:fixed !important; z-index:2147483647 !important; top:auto; left:auto; right:auto; width:auto; max-width:calc(100vw - 28px); }
.md-arena-skill-slot-number { position:absolute; left:3px; top:3px; z-index:2; min-width:15px; height:15px; display:grid; place-items:center; border-radius:50%; background:#071126; color:#ffe39a; font-size:8px; font-weight:900; }
.md-arena-setup-skill-icon { position:absolute; left:7px; top:50%; width:36px; height:36px; transform:translateY(-50%); }

.md-arena-skill-name { min-width:0; flex:1; overflow:hidden; color:#eef7ff; font-size:10px; font-weight:900; text-overflow:ellipsis; white-space:nowrap; }


.md-arena-loadout { margin:8px 0 10px; padding:9px; display:grid; grid-template-columns:68px minmax(0,1fr); align-items:center; gap:8px; border:1px solid rgba(100,174,226,.22); border-radius:11px; background:rgba(3,13,34,.68); }
.md-arena-loadout > strong { color:#aebed4; font-size:9px; }
.md-arena-loadout-slots { min-width:0; display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:4px; }
.md-arena-loadout-slot { position:relative; width:100%; max-width:42px; aspect-ratio:1; justify-self:center; display:grid; place-items:center; border:1px solid rgba(255,209,102,.3); border-radius:9px; background:rgba(4,12,30,.82); overflow:visible; }
.md-arena-loadout-slot.empty { border-style:dashed; border-color:rgba(151,173,204,.26); background:rgba(4,12,30,.44); }
.md-arena-loadout-placeholder { color:#70839f; font-size:18px; opacity:.72; }
.md-arena-loadout .md-game-icon { width:min(32px,82%); height:min(32px,82%); }
.md-arena-loadout i { position:absolute; right:-2px; bottom:-2px; padding:1px 3px; border-radius:5px; background:#06122d; color:#ffe39a; font-size:7px; font-style:normal; font-weight:900; }
.md-arena-action-controls { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:7px; }
.md-arena-action-controls > .md-arena-surrender-btn { grid-column:1 / -1; }
.md-arena-skill-control { min-width:0; display:flex; align-items:center; justify-content:flex-start; gap:7px; padding:5px 8px; text-align:left; }
.md-arena-skill-control > span:last-child { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.md-arena-battle-skill-icon { width:36px; height:36px; }
.md-arena-summary { flex-wrap:nowrap; gap:10px; margin:2px 0 8px; }
.md-arena-tier-badge { width:58px; height:58px; flex:0 0 58px; object-fit:contain; filter:drop-shadow(0 2px 5px rgba(0,0,0,.45)); }
.md-arena-summary-details { min-width:0; display:flex; flex-wrap:wrap; align-items:center; gap:6px 12px; }
.md-arena-season-line { display:inline-flex; align-items:center; gap:4px; }
.md-arena-inline-icon { width:20px; height:20px; flex:0 0 20px; object-fit:contain; }
.md-arena-milestone-panel { display:grid; gap:6px; margin-top:4px; padding-top:7px; border-top:1px solid rgba(172,194,220,.16); }
.md-arena-milestone-row { display:grid; grid-template-columns:32px minmax(0,1fr) 50px; align-items:center; gap:7px; min-height:46px; }
.md-arena-milestone-icon { width:32px; height:32px; object-fit:contain; filter:drop-shadow(0 2px 3px rgba(0,0,0,.4)); }
.md-arena-milestone-main { min-width:0; }
.md-arena-milestone-copy { display:flex; justify-content:space-between; gap:8px; margin-bottom:3px; color:#e8edf7; font-size:10px; font-weight:900; }
.md-arena-milestone-copy span { color:#c7cfe0; white-space:nowrap; }
.md-arena-progress-shell { --arena-progress:0%; position:relative; height:17px; border:5px solid transparent; border-image-source:var(--arena-progress-frame); border-image-slice:16 fill; border-image-width:5px; border-image-repeat:stretch; background:rgba(4,12,30,.72); overflow:hidden; }
.md-arena-progress-fill { position:absolute; left:4px; top:3px; bottom:3px; width:0; max-width:calc(100% - 8px); background-color:#2f8dff; background-image:var(--arena-progress-fill,none),linear-gradient(90deg,#2f8dff,#67dcff); background-size:100% 100%; background-repeat:no-repeat; background-position:left center; transition:width .18s ease; }
.md-arena-reward-slot { width:48px; height:48px; display:grid; grid-template-columns:1fr; grid-template-rows:1fr auto; place-items:center; padding:5px 6px 4px; background-image:var(--arena-reward-slot); background-size:contain; background-position:center; background-repeat:no-repeat; color:#fff1ad; font-size:8px; line-height:1; text-shadow:0 1px 2px #000; }
.md-arena-reward-coin { width:20px; height:20px; object-fit:contain; }
.md-arena-ranking-row { gap:7px; }
.md-arena-ranking-tier { width:30px; height:30px; flex:0 0 30px; object-fit:contain; }
.md-arena-ranking-main { min-width:0; flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:#edf2ff; }
.md-arena-ranking-meta { margin-left:auto; color:#c9bddf; white-space:nowrap; font-size:10px; }
.md-arena-history-group + .md-arena-history-group { margin-top:10px; }
.md-arena-history-heading { display:flex; align-items:center; gap:7px; margin:2px 0 5px; font-size:13px; }
.md-arena-history-icon { width:28px; height:28px; object-fit:contain; }
.md-arena-history-row { justify-content:space-between; gap:8px; }
.md-arena-history-result { min-width:0; display:flex; flex-direction:column; overflow-wrap:anywhere; }
.md-arena-history-result b { color:#eef4ff; font-size:11px; }
.md-arena-history-result small { color:#aebbd0; font-size:9px; }
.md-arena-surrender-btn { min-height:44px; padding:6px 18px; border:10px solid transparent !important; border-image-source:var(--arena-surrender-button) !important; border-image-slice:32 fill !important; border-image-width:10px !important; border-image-repeat:stretch !important; border-radius:0 !important; background:transparent !important; box-shadow:none !important; color:#ffe6e9 !important; text-shadow:0 1px 2px rgba(0,0,0,.82); }
.md-arena-surrender-btn:disabled { opacity:.56; filter:saturate(.72); }
.md-arena-result-card { display:flex; flex-direction:column; align-items:center; gap:5px; text-align:center; }
.md-arena-result-emblem { display:block; width:min(76%,240px); max-height:120px; margin:0 auto -2px; object-fit:contain; filter:drop-shadow(0 4px 10px rgba(0,0,0,.42)); pointer-events:none; }
.md-arena-result-title { margin:0 0 2px; text-transform:uppercase; color:#fff0a8; }
.md-arena-result-card > .md-sub { width:100%; margin:2px 0; text-align:left; }
.md-arena-result-card > .md-btn { margin-top:5px; }
/* ---- Arena battle: one-screen layout (no vertical scrolling during a match) ---- */
.md-arena-scroll > [data-arena-battle-header="true"] { display:none; }
.md-arena-sr-only { position:absolute; width:1px; height:1px; margin:-1px; padding:0; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; border:0; }
/* flex-shrink 0: on very short screens the page scrolls instead of the stage/info/dock overlapping. */
.md-arena-scroll > .md-arena-battle-card { flex:1 0 auto; display:flex; flex-direction:column; gap:6px; padding:8px 10px; }
.md-arena-scroll > .md-arena-action-dock, .md-arena-scroll > .md-arena-log-strip { flex:0 0 auto; }
.md-arena-battle-top { display:flex; align-items:center; gap:8px; min-height:42px; }
.md-arena-battle-title { margin:0; flex:1 1 auto; min-width:0; font-size:clamp(15px,4.4vw,18px); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.md-arena-battle-top .md-arena-speed-toggle { margin:0; flex:0 0 auto; min-width:56px; }
.md-arena-battle-top .md-arena-surrender-btn { flex:0 0 auto; white-space:nowrap; }
.md-arena-battle-note { margin:0; }
.md-arena-battle-card .md-arena-turn-order { margin:0; flex:0 0 auto; }
.md-arena-battle-card .md-arena-phaser-stage { flex:1 1 auto; min-height:230px; }
.md-arena-battle-info { flex:0 0 auto; display:flex; flex-direction:column; gap:5px; }
.md-arena-log-strip { all:unset; box-sizing:border-box; display:flex; align-items:center; gap:8px; min-height:38px; padding:5px 10px; border:1px solid rgba(255,209,102,.22); border-radius:10px; background:rgba(3,9,24,.36); color:#c7d2ee; font-size:12px; line-height:1.3; cursor:pointer; }
.md-arena-log-strip > span { flex:1 1 0; min-width:0; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
.md-arena-log-strip > span + span { display:none; }
.md-arena-log-strip > b { flex:0 0 auto; font-size:11px; letter-spacing:.08em; color:var(--gold); }
.md-arena-log-sheet { position:fixed; inset:0; z-index:1600; display:flex; align-items:flex-end; justify-content:center; padding:12px; background:rgba(4,8,20,.72); }
.md-arena-log-sheet-card { width:min(100%,560px); max-height:min(70dvh,560px); display:flex; flex-direction:column; gap:8px; }
.md-arena-log-sheet-list { flex:1 1 auto; min-height:0; overflow-y:auto; overscroll-behavior:contain; }
.md-arena-log-sheet-list .md-sub { margin:0 0 6px; }
/* Arena log colours: unit names by side + hero/pet, skill, damage/heal numbers, status. Display-only. */
.md-alog-name { font-weight:700; }
.md-alog-name.ally.hero { color:#5ee08a; }
.md-alog-name.ally.pet { color:#9fe8c3; font-style:italic; }
.md-alog-name.enemy.hero { color:#ff6f7d; }
.md-alog-name.enemy.pet { color:#ff6f7d; font-style:italic; }
.md-alog-skill { color:#ffd86b; }
.md-alog-dmg { font-weight:800; }
.md-alog-dmg.ally { color:#5cc8ff; }
.md-alog-dmg.ally.crit { color:#2b7fff; font-weight:900; text-shadow:0 0 6px rgba(43,127,255,.55); }
.md-alog-dmg.enemy { color:#ffb347; }
.md-alog-dmg.enemy.crit { color:#ff7a18; font-weight:900; text-shadow:0 0 6px rgba(255,122,24,.55); }
.md-alog-heal { color:#5eead4; font-weight:800; }
.md-alog-status { color:#c79bff; font-weight:700; }
.md-alog-dmg.poison { color:#c79bff; font-weight:800; }
.md-arena-skill-control.locked { opacity:.55; filter:grayscale(.55); }
.md-arena-skill-control .md-arena-skill-lock { display:block; margin-top:1px; font-size:10px; line-height:1; color:#ffd86b; letter-spacing:.2px; }
.md-alog-nested { padding-left:14px; font-size:.94em; opacity:.95; }
.md-alog-round { color:var(--gold); font-weight:800; margin-top:4px; padding-top:4px; border-top:1px solid rgba(255,209,102,.22); }
.md-alog-battle_start, .md-alog-battle_end { opacity:.7; }
/* Arena ATB bar: our side green, enemy side red; Pets use a dashed ring. */
.md-turn-queue-item.side-ally .md-turn-queue-icon { border:2px solid #4ade80; background:rgba(34,197,94,.24); box-shadow:0 0 6px rgba(74,222,128,.7), inset 0 0 6px rgba(74,222,128,.35); }
.md-turn-queue-item.side-enemy .md-turn-queue-icon { border:2px solid #ff5d6c; background:rgba(239,68,68,.24); box-shadow:0 0 6px rgba(255,93,108,.7), inset 0 0 6px rgba(255,93,108,.35); }
.md-turn-queue-item.pet.side-ally .md-turn-queue-icon, .md-turn-queue-item.pet.side-enemy .md-turn-queue-icon { border-style:dashed; }
.md-turn-queue-item.side-ally::after, .md-turn-queue-item.side-enemy::after { content:""; position:absolute; left:22%; right:22%; bottom:3px; height:3px; border-radius:2px; }
.md-turn-queue-item.side-ally::after { background:#4ade80; }
.md-turn-queue-item.side-enemy::after { background:#ff5d6c; }
.md-turn-queue-item.active.side-ally .md-turn-queue-icon { box-shadow:0 0 0 2px #4ade80, 0 0 10px rgba(74,222,128,.9); }
.md-turn-queue-item.active.side-enemy .md-turn-queue-icon { box-shadow:0 0 0 2px #ff5d6c, 0 0 10px rgba(255,93,108,.9); }
/* Action dock: ATTACK + AUTO on the first row, the four skills below in one compact row. */
.md-arena-action-dock { grid-template-columns:repeat(4,minmax(0,1fr)); gap:6px; padding:8px 10px; }
.md-arena-action-dock > .md-arena-attack-btn { grid-column:span 2; }
.md-arena-action-dock > .md-arena-auto-btn { grid-column:span 2; }
.md-arena-action-dock > .md-arena-skill-control { flex-direction:column; justify-content:center; align-items:center; gap:2px; padding:4px 2px; text-align:center; font-size:10.5px; line-height:1.15; }
.md-arena-action-dock > .md-arena-skill-control > span:last-child { max-width:100%; }
.md-arena-action-dock .md-arena-battle-skill-icon { width:28px; height:28px; }
@media (max-height: 700px) {
  .md-arena-battle-card .md-arena-phaser-stage { min-height:210px; }
  .md-arena-battle-top { min-height:38px; }
  .md-arena-battle-card { gap:4px; padding:6px 8px; }
  .md-arena-log-strip { min-height:30px; padding:3px 8px; }
  .md-arena-log-strip > span { -webkit-line-clamp:1; }
  .md-arena-action-dock { gap:5px; padding:6px 8px; }
  .md-arena-action-dock .md-arena-battle-skill-icon { width:24px; height:24px; }
}
.md-arena-phaser-stage { position:relative; width:100%; min-height:clamp(300px,48dvh,430px); overflow:hidden; border:1px solid rgba(255,209,102,.2); border-radius:14px; background:rgba(3,9,24,.24); }
.md-arena-phaser-stage .md-phaser-battlefield { position:absolute; inset:0; width:100%; height:100%; }
.md-arena-phaser-error { position:absolute; inset:auto 10px 10px; z-index:5; padding:7px 9px; border:1px solid rgba(255,107,123,.55); border-radius:9px; background:rgba(45,10,24,.88); color:#ffc2c9; font-size:10px; font-weight:800; text-align:center; }
.md-arena-battle-start { position:absolute; inset:0; z-index:6; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; background:radial-gradient(circle at 50% 45%, rgba(26,36,70,.72), rgba(5,8,18,.82)); color:#fff; text-align:center; cursor:pointer; animation:md-arena-start-in .22s ease-out both; }
.md-arena-battle-start small { font-size:11px; letter-spacing:.28em; color:#9fb2d8; }
.md-arena-battle-start b { font-size:clamp(24px,8vw,38px); letter-spacing:.14em; color:#ffd36b; text-shadow:0 2px 12px rgba(255,190,70,.55); }
.md-arena-battle-start span { font-size:15px; font-weight:700; }
.md-arena-battle-start.is-leaving { opacity:0; transition:opacity .25s ease-out; pointer-events:none; }
@keyframes md-arena-start-in { from { opacity:0; transform:scale(1.06); } to { opacity:1; transform:scale(1); } }
@media (prefers-reduced-motion: reduce) { .md-arena-battle-start { animation:none; } .md-arena-battle-start.is-leaving { transition:none; } }
.md-arena-turn-order { margin:4px 0 7px; min-height:38px; border:1px solid rgba(255,209,102,.18); border-radius:10px; background:rgba(3,9,24,.32); overflow:hidden; }
.md-arena-speed-toggle { margin:0 0 6px; min-width:58px; color:var(--gold); border-color:rgba(255,209,102,.45); }
.md-arena-fatal-overlay { position:fixed; inset:0; z-index:200; display:flex; align-items:center; justify-content:center; padding:max(18px,var(--safe-top-eff)) max(14px,env(safe-area-inset-right,0px)) max(18px,env(safe-area-inset-bottom,0px)) max(14px,env(safe-area-inset-left,0px)); background:rgba(2,5,16,.76); backdrop-filter:blur(4px); }
.md-arena-fatal-card { width:min(92vw,520px); max-height:min(82dvh,680px); display:flex; flex-direction:column; overflow:hidden; border:1px solid rgba(255,139,139,.72); border-radius:16px; background:rgba(24,14,35,.98); box-shadow:0 18px 55px rgba(0,0,0,.68); color:#FFD6D6; }
.md-arena-fatal-head { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:11px 13px; border-bottom:1px solid rgba(255,139,139,.35); color:#FF9E9E; }
.md-arena-fatal-close { width:36px; height:36px; flex:0 0 36px; border:0; border-radius:10px; background:rgba(255,255,255,.08); color:#fff; font-size:23px; line-height:1; cursor:pointer; }
.md-arena-fatal-copy { margin:0; padding:12px 14px 0; color:#FFE8E8; font-size:12px; line-height:1.45; }
.md-arena-fatal-detail { margin:12px 14px; padding:10px; max-height:42dvh; overflow:auto; border:1px solid rgba(255,139,139,.25); border-radius:10px; background:rgba(4,8,20,.72); color:#FFD6D6; font:11px/1.45 monospace; white-space:pre-wrap; word-break:break-word; }
.md-arena-fatal-actions { display:flex; justify-content:flex-end; gap:8px; padding:0 14px 14px; }
.md-arena-v2-art {
  min-height:0;
  background-color:#071126;
  background-image:linear-gradient(180deg,rgba(3,7,20,.18),rgba(3,7,20,.48) 46%,rgba(3,7,20,.72)),var(--arena-ui-background);
  background-position:center;
  background-size:cover;
  background-repeat:no-repeat;
}
.md-arena-v2-art > * { position:relative; z-index:1; }
.md-arena-summary { display:flex; flex-wrap:wrap; align-items:center; gap:7px 10px; margin:2px 0 10px; color:var(--ink-soft); font-size:12px; font-weight:800; }
.md-arena-summary-text { white-space:nowrap; }
.md-arena-currency-chip { display:inline-flex; align-items:center; gap:5px; min-height:28px; padding:3px 8px 3px 5px; border:1px solid rgba(255,209,102,.32); border-radius:999px; background:rgba(5,12,31,.68); color:#ffe59a; }
.md-arena-currency-icon { width:22px; height:22px; object-fit:contain; flex:0 0 22px; }
.md-arena-unlock-overlay {
  --ink:#F3EEFF;
  --ink-soft:#B9AEDD;
  --gold:#FFD166;
  position:fixed;
  inset:0;
  z-index:145;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:max(16px,var(--safe-top-eff)) max(12px,env(safe-area-inset-right,0px)) max(16px,env(safe-area-inset-bottom,0px)) max(12px,env(safe-area-inset-left,0px));
  background:rgba(4,8,24,.72);
  backdrop-filter:blur(3px);
}
.md-arena-unlock-overlay, .md-arena-unlock-overlay * { box-sizing:border-box; }
.md-arena-unlock-card { width:min(90vw,360px); padding:24px 20px; text-align:center; border:1px solid rgba(255,209,102,.5); box-shadow:0 18px 60px rgba(0,0,0,.62); }
.md-arena-unlock-card .md-title { margin:4px 0 8px; color:#fff0a8; }
.md-arena-unlock-card .md-sub { margin:0 0 16px; line-height:1.45; }
.md-arena-unlock-icon { font-size:44px; line-height:1; margin-bottom:8px; }
@media (max-width:430px) {
  .md-arena-page-header { min-height:50px; gap:6px; }
  .md-arena-brand-emblem { width:38px; height:38px; flex-basis:38px; }
  .md-arena-tab-row .md-arena-tab { min-height:66px; }
  .md-arena-tab-icon { width:26px; height:26px; flex-basis:26px; }
  .md-arena-hub-panel.md-card { padding-left:14px; padding-right:14px; }
  .md-arena-player-card-overlay .md-player-card { width:98vw; aspect-ratio:8/5.7; padding:7.5% 4% 3.5%; }
  .md-arena-player-card-overlay .md-player-card-main { grid-template-columns:31% minmax(0,1fr); gap:2.5%; height:73%; }
  .md-arena-player-card-overlay .md-player-card-details { padding:5% 3.5%; }
  .md-arena-equipment-icon { flex-basis:24px; max-width:24px; }
  .md-arena-equipment-item-icon { width:82%; height:82%; max-width:22px; max-height:22px; }
  .md-hub-resources.with-arena button { min-height:40px; font-size:8px; }
  .md-player-card { width:min(96vw,720px); padding:8% 4.5% 4%; }
  .md-player-card-main { grid-template-columns:35% 1fr; gap:3.5%; }
  .md-player-card-avatar { width:88%; margin-bottom:8%; }
  .md-player-card-details { height:90%; padding:7% 5%; }
  .md-player-card-actions { width:78%; gap:3.5%; margin-top:1%; }
}
@media (max-width:360px), (max-height:620px) {
  .md-arena-skill-setup-grid { grid-template-columns:1fr; }
  .md-arena-tab-row { gap:2px; }
  .md-arena-tab-row .md-arena-tab { min-height:62px; border-width:8px; border-image-width:8px; }
  .md-arena-tab-icon { width:24px; height:24px; flex-basis:24px; }
  .md-arena-tab-label { font-size:8px; }
  .md-player-card { width:96vw; }
  .md-player-card-details > div { font-size:11px; }
  .md-player-card-nameplate h2 { font-size:13px; }
  .md-player-card-actions { width:80%; }
}
.md-guild-profile-overlay { --ink:#F3EEFF; --ink-soft:#B9AEDD; --gold:#FFD166; --gold-deep:#C9932A; position:fixed; inset:0; z-index:150; display:flex; align-items:center; justify-content:center; box-sizing:border-box; padding:max(16px,var(--safe-top-eff)) max(12px,env(safe-area-inset-right,0px)) max(16px,env(safe-area-inset-bottom,0px)) max(12px,env(safe-area-inset-left,0px)); background:rgba(4,8,24,.76); backdrop-filter:blur(4px); }
.md-guild-profile-overlay, .md-guild-profile-overlay * { box-sizing:border-box; }
.md-guild-profile { position:relative; width:min(92vw,460px); max-height:min(88dvh,620px); overflow:auto; padding:28px 22px 22px; border:1px solid rgba(255,209,102,.45); border-radius:22px; background:linear-gradient(160deg,rgba(35,31,72,.98),rgba(9,24,58,.99)); box-shadow:0 18px 60px rgba(0,0,0,.6); }
.md-guild-profile-close { position:absolute; top:10px; right:10px; width:44px; height:44px; border:0; border-radius:10px; background:rgba(255,255,255,.08); color:var(--ink); font-size:20px; cursor:pointer; }
.md-guild-profile .md-title { margin:0 44px 4px 0; color:#fff0a8; overflow-wrap:anywhere; }
.md-guild-profile-grid { margin-top:16px; padding:12px 14px; border:1px solid rgba(160,197,243,.2); border-radius:14px; background:rgba(5,15,38,.6); }
.md-guild-profile-grid > div { display:flex; justify-content:space-between; gap:12px; min-height:38px; padding:8px 0; border-bottom:1px solid rgba(160,197,243,.16); }
.md-guild-profile-grid > div:last-child { border-bottom:0; }
.md-guild-profile-grid span { color:var(--ink-soft); }
.md-guild-profile-grid strong { color:#fff0a8; text-align:right; overflow-wrap:anywhere; }
.md-guild-profile-state, .md-guild-profile-notice { margin:12px 0 0; padding:10px 12px; border-radius:10px; background:rgba(255,209,102,.1); color:#ffe9a3; text-align:center; font-weight:800; }
.md-guild-profile-notice { color:#ffd0a3; background:rgba(255,139,74,.12); }
@media (max-width:380px) {
  .md-guild-profile { width:96vw; padding:24px 14px 16px; }
  .md-guild-profile-grid { padding:8px 10px; }
  .md-guild-profile-grid > div { min-height:34px; font-size:12px; }
}

/* W5.2 modifier pill mobile centering */
@media (max-width: 480px) {
  .md-modifier-chip {
    max-width:84%;
    margin:0 auto 3px;
    padding:2px 8px;
    font-size:10px;
  }
}

/* Arena Replay: the stage keeps the same proportions as the live battle (the scene needs ~300px of height or the heroes'
   heads clip); the card scrolls if the screen is short and the Arena art buttons stay pinned to the bottom. */
.md-arena-replay-overlay {
  box-sizing: border-box;
  align-items: center;
  overflow: hidden !important;
}
.md-arena-replay-overlay > .md-card {
  box-sizing: border-box;
  width: min(100%, 760px);
  max-height: calc(100dvh - var(--safe-top-eff) - env(safe-area-inset-bottom, 0px) - 20px);
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 12px;
}
.md-arena-replay-overlay > .md-card > .md-title,
.md-arena-replay-overlay > .md-card > .md-sub {
  flex: 0 0 auto;
  margin: 0;
}
.md-arena-replay-overlay > .md-card > .md-sub[aria-live="polite"] {
  max-height: clamp(48px, 9dvh, 84px);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 4px 8px;
  border-radius: 8px;
  background: rgba(0,0,0,.24);
  font-size: 12px;
  line-height: 1.3;
}
.md-arena-replay-overlay > .md-card > .md-sub[aria-live="polite"] p { margin: 2px 0; }
/* The battlefield is position:absolute (inset:0): it needs its own positioned stage with a real height. */
.md-arena-replay-overlay .md-arena-replay-stage {
  flex: 0 0 auto;
  width: 100%;
  height: clamp(280px, 46dvh, 430px);
  min-height: 280px;
  isolation: isolate;
}
.md-arena-replay-overlay .md-arena-replay-stage .md-phaser-battlefield,
.md-arena-replay-overlay .md-arena-replay-stage .md-phaser-battlefield canvas { pointer-events: none; }
/* Controls: only layout here; the look comes from the shared .md-arena-art-btn Arena buttons. */
.md-arena-replay-overlay .md-arena-action-controls {
  position: sticky;
  bottom: 0;
  z-index: 3;
  flex: 0 0 auto;
  display: grid !important;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px !important;
  padding-top: 6px;
  background: linear-gradient(to bottom, rgba(10,16,34,0), rgba(10,16,34,.92) 28%);
}
.md-arena-replay-overlay .md-arena-action-controls .md-btn { min-width: 0; width: 100%; }
@media (max-width: 400px) {
  .md-arena-replay-overlay .md-arena-action-controls { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 480px) {
  .md-arena-replay-overlay { padding: max(8px, var(--safe-top-eff)) 8px max(8px, env(safe-area-inset-bottom)) !important; }
  .md-arena-replay-overlay > .md-card { padding: 10px 8px; gap: 6px; border-radius: 16px; }
}
/* Landscape phones: stage on the left, status + log + controls on the right. */
@media (max-height: 480px) and (orientation: landscape) {
  .md-arena-replay-overlay > .md-card {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
    grid-template-rows: auto auto minmax(0, 1fr) auto;
    column-gap: 10px;
    row-gap: 6px;
    overflow: hidden;
  }
  .md-arena-replay-overlay .md-arena-replay-stage { grid-column: 1; grid-row: 1 / -1; height: 100%; min-height: 0; }
  .md-arena-replay-overlay > .md-card > :not(.md-arena-replay-stage) { grid-column: 2; }
  .md-arena-replay-overlay > .md-card > .md-sub[aria-live="polite"] { max-height: none; min-height: 0; }
  .md-arena-replay-overlay .md-arena-action-controls { grid-template-columns: repeat(2, minmax(0, 1fr)); position: static; background: none; }
}

/* Inventory compare: Base/Refine and Enchant live in separate panels with readable CURRENT / NEW columns. */
.md-inv2-compare-one-screen .md-inv2-compare-panel { margin-top:8px; padding:7px 7px 5px; border:1px solid rgba(221,176,65,.38); border-radius:12px; background:rgba(4,14,38,.5); }
.md-inv2-compare-panel h4 { margin:0 0 4px 3px; display:flex; justify-content:space-between; align-items:baseline; gap:8px; color:var(--gold); font-size:11px; letter-spacing:.14em; font-weight:900; text-transform:uppercase; }
.md-inv2-compare-panel h4 span { color:#91a9c3; font-size:9.5px; letter-spacing:.02em; font-weight:700; text-transform:none; }
.md-inv2-compare-one-screen .md-inv2-compare-panel .md-inv2-compare-columns { padding:2px 8px 3px; font-size:9.5px; letter-spacing:.1em; color:#9fb4cf; }
.md-inv2-compare-one-screen .md-inv2-compare-panel .md-inv2-compare-row { min-height:32px; margin-top:3px; padding:4px 8px; border:1px solid rgba(102,160,218,.16); border-radius:9px; background:rgba(8,26,60,.62); font-size:12.5px; }
.md-inv2-compare-one-screen .md-inv2-compare-panel .md-inv2-compare-row b { font-size:12.5px; }
.md-inv2-compare-stat { display:flex; align-items:center; gap:6px; min-width:0; font-weight:800; }
.md-inv2-compare-tag { font-style:normal; font-size:8.5px; letter-spacing:.1em; padding:1px 5px; border-radius:6px; background:rgba(255,255,255,.1); color:#b9c8e4; }
.md-inv2-compare-row .md-inv2-compare-empty { color:#6f81ac; font-weight:600; }
.md-inv2-compare-panel .md-inv2-compare-new-value { display:flex; flex-direction:row-reverse; justify-content:flex-start; align-items:baseline; flex-wrap:nowrap; gap:5px; text-align:right; }
.md-inv2-compare-new-number,.md-inv2-compare-current { font-variant-numeric:tabular-nums; }
.md-inv2-compare-panel .md-inv2-compare-delta { display:inline-block; margin-left:0; padding:0; background:none; font-size:10.5px; color:#9fb4cf; }
.md-inv2-compare-panel .md-inv2-compare-delta.positive { background:none; color:#71e8ff; }
.md-inv2-compare-panel .md-inv2-compare-delta.negative { background:none; color:#ff7777; }
@media (max-width:430px) {
  .md-inv2-compare-one-screen .md-inv2-compare-panel .md-inv2-compare-row { min-height:30px; padding:3px 6px; font-size:12px; }
  .md-inv2-compare-one-screen .md-inv2-compare-panel .md-inv2-compare-row b { font-size:12px; }
}
@media (max-height:650px) {
  .md-inv2-compare-one-screen .md-inv2-compare-panel { margin-top:6px; padding:5px 6px 4px; }
  .md-inv2-compare-one-screen .md-inv2-compare-panel .md-inv2-compare-row { min-height:27px; padding:2px 6px; font-size:11.5px; }
  .md-inv2-compare-one-screen .md-inv2-compare-panel .md-inv2-compare-row b { font-size:11.5px; }
}

.md-inv2-compare-signature { margin:8px 0 0; padding:6px 9px; font-size:11px; font-weight:800; }
.md-inv2-compare-signature em { margin-right:6px; font-style:normal; font-size:8.5px; letter-spacing:.1em; padding:1px 5px; border-radius:6px; background:rgba(255,255,255,.1); color:#b9c8e4; }
.md-inv2-compare-one-screen > .md-inv2-compare-cp { margin:8px 0 0; padding:4px 15px; border:1px solid rgba(221,176,65,.38); border-radius:12px; background:rgba(4,14,38,.5); color:var(--gold); font-weight:800; min-height:32px; }
.md-shop-stock-bar { display:flex; align-items:center; justify-content:space-between; gap:8px; margin:0 0 8px; }
.md-shop-stock-timer { min-width:0; font-size:12px; font-weight:800; color:var(--ink-soft); font-variant-numeric:tabular-nums; }
.md-shop-stock-timer.urgent { color:var(--gold); }
.md-shop-stock-timer.expired { color:var(--coral); }
.md-shop-refresh-btn {
  flex:0 0 auto; min-width:128px; min-height:38px; padding:4px 12px; border:1px solid var(--gold-deep); border-radius:10px;
  background:rgba(255,209,102,.14); color:var(--gold); font:800 12px/1.1 'Baloo 2',sans-serif; font-variant-numeric:tabular-nums;
}
.md-shop-refresh-btn:disabled { opacity:.55; color:var(--ink-soft); border-color:rgba(255,209,102,.24); background:rgba(255,255,255,.035); }

/* v1.1.30: Portaled Compare is independent of the clipped Inventory shell. */
body > .md-inv2-detail-layer {
  --ink:#F3EEFF;
  --ink-soft:#B9AEDD;
  --gold:#FFD166;
  --gold-deep:#C9932A;
  --coral:#FF6B6B;
  --violet:#8B6AE8;
  color:var(--ink);
  font-family:'Baloo 2',sans-serif;
  --safe-top: env(safe-area-inset-top, 0px);
  --safe-right: env(safe-area-inset-right, 0px);
  --safe-bottom: env(safe-area-inset-bottom, 0px);
  --safe-left: env(safe-area-inset-left, 0px);
  z-index:210;
  overflow:hidden;
  touch-action:pan-y;
}
body > .md-inv2-detail-layer .md-inv2-detail {
  width:min(100%,420px);
  min-height:0;
  max-height:calc(100dvh - 28px - var(--safe-top) - var(--safe-bottom));
  overflow-y:auto;
  touch-action:pan-y;
  -webkit-overflow-scrolling:touch;
}
/* v1.1.29: Compare uses the popup's own bounded scroll area; never clip action buttons. */
.md-inv2-detail-layer .md-inv2-detail {
  max-height:min(92dvh,760px,calc(100dvh - 28px - var(--safe-top) - var(--safe-bottom)));
  overflow-x:hidden;
  overflow-y:auto;
  overscroll-behavior:contain;
  -webkit-overflow-scrolling:touch;
  scrollbar-width:thin;
}
.md-inv2-detail-layer .md-inv2-detail-actions { padding-bottom:max(4px,var(--safe-bottom)); }
/* Shared three-column page headings remain visually centered between Back and Close. */
.md-character-page-title > h1 { min-width:0; max-width:100%; text-align:center; }
/* Issue #169 viewport-fit authority. These late overrides intentionally neutralize older
   breakpoint minimums: the document never scrolls, while designated content panels do. */
.md-root,
.md-root-combat { height:100%; min-height:0; max-height:100%; }
.md-hub-shell,
.md-town-shell,
.md-character-page,
.md-dungeon-map-page,
.md-pet-page,
.md-friend-page,
.md-chat-page,
.md-arena-v2 { flex:1 1 auto; min-height:0; max-height:100%; height:auto; overflow:hidden; }
.md-hub-world,
.md-town-world { flex:1 1 auto; min-height:0; }
.md-pet-page > .md-pet-card,
.md-friend-page > .md-card:last-of-type { flex:1 1 auto; min-height:0; overflow-y:auto; overscroll-behavior:contain; }

@media (max-width:480px) {
  body { padding:0 !important; }
  .md-root { max-width:100%; height:100%; min-height:0; max-height:100%; border-radius:0; box-shadow:none; }
}

@media (max-height:700px) {
  .md-root {
    --md-page-pad:6px;
    --md-page-gap:6px;
    --md-dock-height:62px;
    --md-dock-hit:48px;
    --md-dock-icon:28px;
    --md-dock-label:8px;
  }
  .md-app-currency { padding-top:max(5px,var(--safe-top-eff)); }
  .md-hub-topbar { padding:5px 7px; }
  .md-hub-mark { width:34px; height:34px; flex-basis:34px; }
  .md-hub-profile-copy > strong { font-size:16px; }
  .md-hub-icon-btn { width:44px; height:44px; }
  .md-hub-world-actions { left:6px; right:6px; bottom:6px; gap:6px; }
  .md-hub-town-btn,.md-hub-enter-btn { min-height:52px; }
  .md-hub-town-btn span,.md-hub-enter-btn span { font-size:17px; }
  .md-hub-town-btn b,.md-hub-enter-btn small { font-size:8px; }
  .md-character-page-title,.md-dungeon-map-header { min-height:46px; }
  .md-character-summary { padding-block:7px; }
  .md-town-title { font-size:18px; }
  .md-login-wrap,.md-character-select-wrap { justify-content:flex-start; }
  .md-arena-v2 > .md-hub-dock { min-height:var(--md-dock-height); }
}

@media (max-height:480px) and (orientation:landscape) {
  .md-root {
    --md-page-pad:5px;
    --md-page-gap:4px;
    --md-dock-height:54px;
    --md-dock-hit:44px;
    --md-dock-icon:24px;
    --md-dock-label:7px;
  }
  .md-app-currency { padding-top:max(3px,var(--safe-top-eff)); }
  .md-hub-resources button { min-height:30px; padding-block:3px; }
  .md-hub-topbar { padding:3px 6px; }
  .md-hub-mark { width:30px; height:30px; flex-basis:30px; }
  .md-hub-character-meta { margin-top:2px; }
  .md-hub-icon-btn { width:40px; height:40px; }
  .md-hub-world-actions { grid-template-columns:1fr 1.35fr; }
  .md-hub-town-btn,.md-hub-enter-btn { min-height:44px; padding:4px 6px; }
  .md-character-page-title,.md-dungeon-map-header { min-height:44px; }
  .md-character-summary { padding:5px 10px; }
  .md-character-tabs { min-height:44px; }
  .md-login-wrap,.md-character-select-wrap { padding-top:max(6px,var(--safe-top)); padding-bottom:max(6px,var(--safe-bottom)); }
  .md-login-emblem { width:52px; height:52px; margin-bottom:3px; }
  .md-login-brand p { margin-top:3px; }
  .md-character-select-title { padding-bottom:4px; }
}

.md-checkpoint-recovery-layer { position:absolute; inset:0; z-index:120; display:flex; align-items:center; justify-content:center; padding:calc(18px + var(--safe-top)) calc(18px + var(--safe-right)) calc(18px + var(--safe-bottom)) calc(18px + var(--safe-left)); background:rgba(3,7,20,.78); backdrop-filter:blur(5px); }
.md-checkpoint-recovery-card { width:min(100%,350px); padding:22px 18px 18px; border:1.5px solid rgba(255,209,102,.72); border-radius:20px; background:linear-gradient(160deg,rgba(38,27,66,.98),rgba(12,9,28,.99)); box-shadow:0 18px 48px rgba(0,0,0,.55); text-align:center; }
.md-checkpoint-recovery-eyebrow { color:#FFD166; font-size:10px; font-weight:800; letter-spacing:1.6px; }
.md-checkpoint-recovery-card h2 { margin:8px 0 6px; color:#FFF2C2; font-size:21px; line-height:1.25; }
.md-checkpoint-recovery-card p { margin:0; color:#D8D0EA; font-size:14px; line-height:1.5; }
.md-checkpoint-recovery-error { margin-top:12px; padding:8px 10px; border-radius:10px; background:rgba(225,79,79,.14); color:#FFB5B5; font-size:12px; }
.md-checkpoint-recovery-actions { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:20px; }
.md-checkpoint-recovery-actions button { min-height:46px; border-radius:12px; font:800 14px 'Baloo 2',sans-serif; cursor:pointer; }
.md-checkpoint-recovery-resume { border:1px solid #E5B94F; background:linear-gradient(180deg,#FFE49A,#D69B31); color:#2A1A08; }
.md-checkpoint-recovery-discard { border:1px solid rgba(207,194,231,.55); background:rgba(255,255,255,.08); color:#E5DDF4; }


/* Blacksmith Wave 3.1 — full-page forge layout with artwork-ready CSS hooks. */
.md-root-blacksmith { min-height:100dvh; }
.md-blacksmith-page { position:relative;z-index:3;display:flex;flex-direction:column;gap:10px;width:100%;max-width:760px;min-height:calc(100dvh - var(--md-currency-height,58px));margin:0 auto;padding:10px max(10px,var(--safe-left)) max(8px,var(--safe-bottom)) max(10px,var(--safe-right));color:var(--ink); }
.md-blacksmith-header { display:grid;grid-template-columns:40px 1fr auto;align-items:center;gap:8px;flex:0 0 auto; }
.md-blacksmith-inventory { min-height:38px;border:1px solid rgba(255,209,102,.38);border-radius:11px;color:var(--gold);background:linear-gradient(180deg,rgba(66,43,93,.94),rgba(25,16,44,.96));font-weight:900; }
.md-blacksmith-inventory { padding:0 10px;font-size:10px; }
.md-blacksmith-heading { min-width:0;text-align:center; }.md-blacksmith-kicker { color:#b8a1e8;font-size:8px;font-weight:900;letter-spacing:.22em; }
.md-blacksmith-heading h1 { margin:0;color:var(--gold);font-family:'Baloo 2',system-ui,sans-serif;font-size:22px;line-height:1.05;letter-spacing:.08em;text-shadow:0 2px 10px rgba(255,184,74,.24); }
.md-blacksmith-heading p { margin:2px 0 0;color:var(--ink-soft);font-size:9px;font-weight:800; }
.md-blacksmith-workbench { display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:9px;min-height:210px;flex:0 0 auto; }
.md-blacksmith-forge { position:relative;isolation:isolate;display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0;min-height:210px;overflow:hidden;border:1px solid rgba(255,209,102,.5);border-radius:18px;background:radial-gradient(ellipse at 50% 72%,rgba(235,104,35,.25),transparent 48%),linear-gradient(155deg,rgba(53,35,76,.98),rgba(17,11,31,.98));box-shadow:inset 0 0 32px rgba(0,0,0,.45),0 8px 24px rgba(0,0,0,.24); }
.md-blacksmith-forge::before { content:"";position:absolute;inset:8px;border:1px solid rgba(255,209,102,.12);border-radius:12px;pointer-events:none; }
.md-blacksmith-forge-glow { position:absolute;z-index:-1;width:74%;aspect-ratio:1;bottom:-25%;border-radius:50%;background:radial-gradient(circle,rgba(255,128,37,.42),rgba(180,63,32,.12) 42%,transparent 70%);filter:blur(8px);animation:md-blacksmith-ember 2.8s ease-in-out infinite alternate; }
.md-blacksmith-forge-art { color:#ffd27c;font-size:clamp(58px,16vw,92px);line-height:1;filter:drop-shadow(0 4px 3px rgba(0,0,0,.65)) drop-shadow(0 0 15px rgba(255,137,47,.55));animation:md-blacksmith-hammer 2.4s ease-in-out infinite; }
.md-blacksmith-forge-caption { margin-top:10px;color:var(--gold);font-size:10px;font-weight:1000;letter-spacing:.2em; }.md-blacksmith-forge-subtitle { max-width:90%;overflow:hidden;color:var(--ink-soft);font-size:9px;text-overflow:ellipsis;white-space:nowrap; }
.md-blacksmith-forge .md-forge-phaser-presentation { position:absolute;inset:0;z-index:2;width:100%;height:100%;pointer-events:none; }
.md-blacksmith-equipped { display:flex;flex-direction:column;min-width:0;padding:8px;border:1px solid rgba(255,209,102,.28);border-radius:16px;background:linear-gradient(180deg,rgba(43,29,66,.96),rgba(18,12,33,.96)); }
.md-blacksmith-section-title { display:flex;justify-content:space-between;align-items:center;gap:4px;margin-bottom:7px;color:var(--gold);font-size:9px;font-weight:1000;letter-spacing:.08em; }.md-blacksmith-section-title small { color:var(--ink-soft);font-size:8px; }
.md-blacksmith-gear-grid { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;align-content:start; }
.md-blacksmith-gear-cell { position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:0;min-height:77px;padding:6px 3px;border:1px solid rgba(255,255,255,.13);border-radius:12px;color:var(--ink);background:linear-gradient(145deg,rgba(63,48,85,.94),rgba(24,17,40,.98));cursor:pointer; }
.md-blacksmith-gear-cell.common { border-color:rgba(194,194,204,.32); }.md-blacksmith-gear-cell.rare { border-color:rgba(79,160,255,.65); }.md-blacksmith-gear-cell.epic { border-color:rgba(169,105,255,.72); }.md-blacksmith-gear-cell.legendary { border-color:rgba(255,187,75,.75); }.md-blacksmith-gear-cell.mythic { border-color:rgba(255,104,180,.78); }
.md-blacksmith-gear-cell.selected { outline:2px solid var(--gold);background:linear-gradient(145deg,rgba(105,73,126,.98),rgba(40,25,59,.98));box-shadow:0 0 14px rgba(255,209,102,.28),inset 0 0 12px rgba(255,209,102,.12); }
.md-blacksmith-gear-icon { display:grid;place-items:center;width:34px;height:34px;border-radius:9px;background:rgba(0,0,0,.24); }.md-blacksmith-gear-icon img { width:29px;height:29px;object-fit:contain; }
.md-blacksmith-gear-slot { color:#b9a8d2;font-size:7px;font-weight:900; }.md-blacksmith-gear-name { width:100%;overflow:hidden;color:var(--ink);font-size:8px;font-weight:800;text-align:center;text-overflow:ellipsis;white-space:nowrap; }.md-blacksmith-gear-level { position:absolute;top:3px;right:5px;color:var(--gold);font-size:8px;font-weight:1000; }
.md-blacksmith-empty-gear,.md-blacksmith-no-selection { display:grid;place-items:center;min-height:90px;padding:12px;color:var(--ink-soft);font-size:10px;text-align:center; }
.md-blacksmith-detail { flex:0 0 auto;overflow:hidden;border:1px solid rgba(255,209,102,.32);border-radius:14px;background:linear-gradient(180deg,rgba(39,26,59,.98),rgba(17,11,30,.98)); }
.md-blacksmith-detail-toggle { display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;min-height:42px;padding:8px 12px;border:0;color:var(--gold);background:transparent;font-size:10px;font-weight:1000;text-align:left; }.md-blacksmith-detail-toggle span:last-child { color:#c6b3df;font-size:9px;white-space:nowrap; }
.md-blacksmith-detail-body { padding:0 11px 10px; }.md-blacksmith-item-summary { display:flex;align-items:center;gap:9px;min-width:0;padding:8px 0;border-top:1px solid rgba(255,255,255,.08); }
.md-blacksmith-item-summary>.md-game-icon { width:42px;height:42px;object-fit:contain; }.md-blacksmith-item-summary>div { display:flex;flex:1;flex-direction:column;min-width:0; }.md-blacksmith-item-summary strong { overflow:hidden;color:var(--ink);font-size:11px;text-overflow:ellipsis;white-space:nowrap; }.md-blacksmith-item-summary small { color:var(--ink-soft);font-size:8px; }.md-blacksmith-item-summary em { color:var(--gold);font-size:8px; }
.md-blacksmith-options { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:7px 0; }.md-blacksmith-option { min-height:31px;padding:4px 6px;overflow:hidden;border:1px solid rgba(154,121,207,.42);border-radius:8px;color:var(--ink-soft);background:rgba(94,68,132,.18);font-size:8px;font-weight:800;text-overflow:ellipsis;white-space:nowrap; }.md-blacksmith-option.filled { color:var(--ink);background:rgba(112,82,157,.32); }.md-blacksmith-option.locked { border-color:#ffd166;color:#ffe3a0;background:rgba(153,105,38,.24); }
.md-blacksmith-protection { display:flex;align-items:center;gap:7px;margin:8px 0;color:var(--ink-soft);font-size:9px; }
.md-blacksmith-actions { display:grid;grid-template-columns:1fr 1fr;gap:8px;flex:0 0 auto; }.md-blacksmith-actions button { display:flex;flex-direction:column;justify-content:center;min-height:48px;padding:6px;font-size:11px;font-weight:1000; }.md-blacksmith-actions button small { margin-top:3px;color:rgba(255,255,255,.78);font-size:8px;font-weight:700; }
.md-blacksmith-action-refine { border:1px solid rgba(255,209,102,.55); }.md-blacksmith-action-enchant { border:1px solid rgba(180,130,255,.65); }
.md-blacksmith-message { padding:6px 9px;border:1px solid rgba(255,209,102,.24);border-radius:9px;color:var(--ink);background:rgba(0,0,0,.24);font-size:9px;text-align:center; }
.md-blacksmith-page>.md-hub-dock { position:static;flex:0 0 auto;min-height:var(--md-dock-height);width:auto;max-width:none;margin:0;z-index:20;transform:none; }.md-blacksmith-page>.md-hub-dock button { min-height:var(--md-dock-hit); }
.md-blacksmith-forge.is-success .md-blacksmith-forge-art { animation:md-blacksmith-success .65s ease-out; }.md-blacksmith-forge.is-fail .md-blacksmith-forge-art { animation:md-blacksmith-fail .4s ease-in-out; }
@keyframes md-blacksmith-ember { from{transform:scale(.88);opacity:.7}to{transform:scale(1.12);opacity:1} } @keyframes md-blacksmith-hammer { 0%,100%{transform:rotate(-5deg) translateY(0)}50%{transform:rotate(5deg) translateY(-4px)} }
@keyframes md-blacksmith-success { 0%{transform:scale(.8);filter:brightness(1)}45%{transform:scale(1.16);filter:brightness(1.8) drop-shadow(0 0 22px #ffd166)}100%{transform:scale(1)} } @keyframes md-blacksmith-fail { 0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)} }
@media(max-width:380px){.md-blacksmith-page{gap:7px;padding-left:7px;padding-right:7px}.md-blacksmith-workbench{gap:6px}.md-blacksmith-forge{min-height:185px}.md-blacksmith-equipped{padding:6px}.md-blacksmith-gear-cell{min-height:69px}.md-blacksmith-heading h1{font-size:19px}}
@media(min-width:700px){.md-blacksmith-page{gap:14px;padding-top:16px}.md-blacksmith-workbench{min-height:300px}.md-blacksmith-forge{min-height:300px}.md-blacksmith-gear-cell{min-height:95px}}


/* Blacksmith mobile fit: compact workbench and bounded detail expansion. */
.md-blacksmith-page { flex:1 1 auto; height:0; min-height:0; overflow-y:auto; overscroll-behavior:contain; scrollbar-width:none; }
.md-blacksmith-page::-webkit-scrollbar { display:none; }
.md-blacksmith-header { grid-template-columns:40px minmax(0,1fr); gap:8px; }
.md-blacksmith-heading { min-height:58px; display:flex; flex-direction:column; justify-content:center; padding:7px 12px; border:1px solid rgba(255,209,102,.42); border-radius:13px; background:linear-gradient(145deg,rgba(35,22,55,.94),rgba(13,9,26,.96)); box-shadow:inset 0 0 18px rgba(255,209,102,.07),0 5px 16px rgba(0,0,0,.28); }
.md-blacksmith-workbench { height:min(43dvh,360px); max-height:min(43dvh,360px); min-height:0; flex:0 0 auto; align-items:stretch; }
.md-blacksmith-forge { min-height:0; height:100%; }
.md-blacksmith-forge-art { font-size:clamp(42px,11vw,68px); }
.md-blacksmith-forge-caption { margin-top:7px; }
.md-blacksmith-equipped { min-height:0; max-height:100%; overflow-y:auto; overscroll-behavior:contain; scrollbar-width:thin; }
.md-blacksmith-section-title { flex:0 0 auto; margin-bottom:5px; }
.md-blacksmith-gear-grid { gap:5px; }
.md-blacksmith-gear-cell { min-height:clamp(52px,6.8dvh,66px); padding:4px 3px; gap:1px; }
.md-blacksmith-gear-icon { width:30px; height:30px; }
.md-blacksmith-gear-icon img { width:26px; height:26px; }
.md-blacksmith-detail { max-height:58px; transition:max-height .28s cubic-bezier(.2,.75,.25,1); }
.md-blacksmith-detail.expanded { max-height:min(36dvh,300px); }
.md-blacksmith-detail-body { max-height:calc(min(36dvh,300px) - 48px); overflow-y:auto; overscroll-behavior:contain; scrollbar-width:thin; }
.md-blacksmith-page>.md-hub-dock { position:sticky; bottom:0; flex-shrink:0; margin-top:auto; }
@media(max-width:380px) {
 .md-blacksmith-workbench { height:min(42dvh,330px); max-height:min(42dvh,330px); }
 .md-blacksmith-detail.expanded { max-height:min(38dvh,290px); }
 .md-blacksmith-detail-body { max-height:calc(min(38dvh,290px) - 48px); }
}

/* Blacksmith V2.1: reference-matched layout (Ver 1.1.67). --bs-forge-art is the art hook: set it to the approved Forge image URL when the asset lands; until then CSS shapes stand in. Presentation only. */
.md-blacksmith-page { --bs-gold-edge:#d9a441; --bs-gold-hi:#ffe08a; --bs-panel-bg:linear-gradient(180deg,rgba(33,21,52,.98),rgba(13,9,25,.99)); --bs-glow-purple:rgba(150,92,255,.5); --bs-glow-gold:rgba(255,190,80,.45); --bs-forge-art:none; gap:8px; }
.md-blacksmith-header { position:relative; grid-template-columns:44px minmax(0,1fr); gap:8px; min-height:48px; padding-bottom:8px; }
.md-blacksmith-header::after { content:""; position:absolute; left:4%; right:4%; bottom:0; height:1px; background:linear-gradient(90deg,transparent,rgba(217,164,65,.75),transparent); }
.md-blacksmith-heading { min-height:0; padding:0 4px; align-items:flex-start; border:0; background:none; box-shadow:none; text-align:left; }
.md-blacksmith-heading h1 { font-size:22px; letter-spacing:.1em; }
.md-blacksmith-workbench { grid-template-columns:minmax(0,1.6fr) minmax(0,1fr); gap:8px; }
.md-blacksmith-forge { justify-content:flex-end; padding-bottom:8px; border:2px solid var(--bs-gold-edge); border-radius:12px; background:var(--bs-forge-art) center/cover no-repeat,radial-gradient(ellipse at 26% 60%,rgba(255,120,30,.5),transparent 38%),radial-gradient(ellipse at 50% 100%,rgba(255,150,50,.5),transparent 55%),linear-gradient(180deg,#1a0f22 0%,#2a1218 55%,#4a1c10 100%); box-shadow:inset 0 0 28px rgba(0,0,0,.6),0 0 12px rgba(217,164,65,.25); }
.md-blacksmith-forge::after { content:""; position:absolute; inset:4px; z-index:3; pointer-events:none; border-radius:8px; background:linear-gradient(var(--bs-gold-edge),var(--bs-gold-edge)) top left/14px 2px no-repeat,linear-gradient(var(--bs-gold-edge),var(--bs-gold-edge)) top left/2px 14px no-repeat,linear-gradient(var(--bs-gold-edge),var(--bs-gold-edge)) top right/14px 2px no-repeat,linear-gradient(var(--bs-gold-edge),var(--bs-gold-edge)) top right/2px 14px no-repeat,linear-gradient(var(--bs-gold-edge),var(--bs-gold-edge)) bottom left/14px 2px no-repeat,linear-gradient(var(--bs-gold-edge),var(--bs-gold-edge)) bottom left/2px 14px no-repeat,linear-gradient(var(--bs-gold-edge),var(--bs-gold-edge)) bottom right/14px 2px no-repeat,linear-gradient(var(--bs-gold-edge),var(--bs-gold-edge)) bottom right/2px 14px no-repeat; }
.md-blacksmith-anvil { position:relative; display:block; width:78%; height:46px; margin-top:auto; z-index:1; }
.md-blacksmith-anvil-top { position:absolute; left:0; right:0; top:0; height:18px; border-radius:4px 14px 4px 4px; background:linear-gradient(180deg,#8a8a9c,#3b3b4c 70%,#22222e); box-shadow:0 -2px 14px rgba(255,160,60,.5); }
.md-blacksmith-anvil-base { position:absolute; left:22%; right:22%; top:16px; bottom:0; background:linear-gradient(180deg,#2d2d3a,#14141c); clip-path:polygon(0 0,100% 0,85% 100%,15% 100%); }
.md-blacksmith-forge-item { position:absolute; left:50%; bottom:64px; z-index:1; transform:translateX(-50%); filter:drop-shadow(0 0 14px rgba(255,160,60,.8)); }
.md-blacksmith-forge-item .md-forge-item-icon { width:56px; height:56px; object-fit:contain; }
.md-blacksmith-forge-caption { position:absolute; top:10px; left:0; right:0; z-index:3; margin:0; text-align:center; }
.md-blacksmith-forge-subtitle { margin-top:6px; }
.md-blacksmith-equipped { padding:6px; border:2px solid var(--bs-gold-edge); border-radius:12px; background:var(--bs-panel-bg); }
.md-blacksmith-section-title { justify-content:center; padding:4px 6px; border:1px solid rgba(217,164,65,.6); border-radius:8px; background:linear-gradient(180deg,rgba(120,84,30,.5),rgba(40,26,10,.6)); font-size:10px; letter-spacing:.12em; text-align:center; }
.md-blacksmith-gear-grid { gap:5px; }
.md-blacksmith-gear-cell { height:42px; min-height:0; padding:2px 3px 1px; justify-content:space-between; border-width:2px; border-radius:10px; }
.md-blacksmith-gear-icon { flex:1 1 auto; width:100%; height:auto; min-height:0; background:transparent; }
.md-blacksmith-gear-icon img { width:min(100%,26px); height:100%; max-height:26px; object-fit:contain; }
.md-blacksmith-gear-icon .md-game-icon { max-width:26px; max-height:26px; }
.md-blacksmith-gear-level { top:2px; right:3px; padding:0 3px; border-radius:6px; background:rgba(0,0,0,.6); }
.md-blacksmith-detail { border:2px solid var(--bs-gold-edge); border-radius:12px; background:var(--bs-panel-bg); }
.md-blacksmith-detail.collapsed { max-height:44px; }
.md-blacksmith-detail.expanded { max-height:none; }
.md-blacksmith-detail-body { max-height:none; overflow:visible; }
.md-blacksmith-detail-toggle { min-height:40px; padding:6px 12px; border-bottom:1px solid rgba(217,164,65,.25); background:linear-gradient(180deg,rgba(70,48,100,.6),rgba(30,20,48,.4)); font-size:11px; letter-spacing:.06em; }
.md-blacksmith-detail-title { display:flex; align-items:center; gap:8px; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.md-blacksmith-detail-hammer { color:var(--bs-gold-hi); }
.md-blacksmith-detail-toggle span.md-blacksmith-detail-arrow { color:var(--bs-gold-hi); font-size:14px; }
.md-blacksmith-options { grid-template-columns:1fr; gap:6px; margin:8px 0; }
.md-blacksmith-option { min-height:34px; padding:6px 10px; border-radius:8px; font-size:10px; text-align:left; }
.md-blacksmith-options.placeholder .md-blacksmith-option { border-style:dashed; opacity:.45; }
.md-blacksmith-empty-detail { padding:0 11px 10px; }
.md-blacksmith-no-selection { display:flex; flex-direction:column; align-items:center; gap:2px; min-height:0; padding:6px 8px 4px; text-align:center; }
.md-blacksmith-empty-hammer { color:rgba(217,164,65,.55); font-size:26px; line-height:1; }
.md-blacksmith-no-selection strong { color:var(--ink); font-size:11px; }
.md-blacksmith-no-selection small { color:var(--ink-soft); font-size:9px; }
.md-blacksmith-actions { gap:10px; }
.md-blacksmith-actions button { flex-direction:row; align-items:center; justify-content:center; gap:8px; min-height:52px; padding:6px 10px; border-width:2px; border-radius:14px; font-size:12px; letter-spacing:.06em; box-shadow:0 0 0 1px rgba(0,0,0,.5),inset 0 0 0 1px rgba(255,255,255,.12),0 4px 14px rgba(0,0,0,.4); }
.md-blacksmith-actions button.md-blacksmith-action-enchant { border-color:#b48cff; color:#fff; background:linear-gradient(180deg,#5b34a8,#2f1a63); box-shadow:0 0 0 1px rgba(0,0,0,.5),inset 0 0 0 1px rgba(255,255,255,.12),0 0 14px var(--bs-glow-purple); }
.md-blacksmith-actions button.md-blacksmith-action-refine { border-color:var(--bs-gold-edge); color:#fff1c9; background:linear-gradient(180deg,#9a6a2c,#4f3014); box-shadow:0 0 0 1px rgba(0,0,0,.5),inset 0 0 0 1px rgba(255,255,255,.12),0 0 14px var(--bs-glow-gold); }
.md-blacksmith-actions button:disabled { box-shadow:none; opacity:.55; filter:saturate(.7); }
.md-blacksmith-action-icon { font-size:20px; line-height:1; }
.md-blacksmith-action-text { display:flex; flex-direction:column; align-items:flex-start; min-width:0; text-align:left; }
/* Blacksmith V2.2 (Ver 1.1.68): scroll region is separate from actions + dock so buttons never sit under the nav bar; wireframe-style detail panel; result popup. */
.md-blacksmith-page { overflow:hidden; }
.md-blacksmith-workbench { height:186px; max-height:186px; }
.md-blacksmith-scroll { flex:1 1 auto; min-height:0; display:flex; flex-direction:column; gap:8px; overflow-y:auto; overscroll-behavior:contain; scrollbar-width:none; }
.md-blacksmith-scroll::-webkit-scrollbar { display:none; }
.md-blacksmith-page>.md-hub-dock { position:static; margin-top:0; }
.md-blacksmith-detail-layout { display:grid; grid-template-columns:84px minmax(0,1fr); gap:7px 10px; align-items:center; margin:8px 0; }
.md-blacksmith-detail-icon { display:grid; place-items:center; width:84px; height:76px; min-height:0; border:2px solid rgba(217,164,65,.8); border-radius:10px; background:rgba(0,0,0,.28); }
.md-blacksmith-detail-icon .md-game-icon,.md-blacksmith-detail-icon img { width:52px; height:52px; object-fit:contain; }
.md-blacksmith-detail-icon.placeholder,.md-blacksmith-detail-name.placeholder { border-style:dashed; opacity:.55; }
.md-blacksmith-detail-rows { display:contents; }
.md-blacksmith-detail-name { grid-column:2; align-self:center; min-width:0; max-width:100%; padding:4px 10px; border:2px solid rgba(217,164,65,.8); border-radius:7px; background:rgba(0,0,0,.28); }
.md-blacksmith-detail-name strong { display:block; overflow:hidden; color:var(--ink); font-size:12px; text-overflow:ellipsis; white-space:nowrap; }
.md-blacksmith-detail-name small { display:block; overflow:hidden; color:var(--ink-soft); font-size:8px; text-overflow:ellipsis; white-space:nowrap; }
.md-blacksmith-detail-rows .md-blacksmith-options { grid-column:1 / -1; margin:0; gap:6px; }
.md-blacksmith-detail-rows .md-blacksmith-option { min-height:36px; padding:6px 12px; border-width:2px; font-size:11px; }
.md-blacksmith-unique { grid-column:1 / -1; min-height:36px; padding:8px 12px; border:2px solid rgba(217,164,65,.8); border-radius:7px; background:rgba(0,0,0,.28); color:#ffe098; font-size:11px; font-weight:800; overflow-wrap:anywhere; }
.md-blacksmith-unique.none { border-style:dashed; color:var(--ink-soft); opacity:.55; }
.md-blacksmith-result { padding:20px 18px 16px; text-align:center; }
.md-blacksmith-result h3 { margin:0 0 6px; font-size:21px; }
.md-blacksmith-result.success { border-color:#7ee0a0; box-shadow:0 0 22px rgba(80,220,140,.35),0 16px 45px rgba(0,0,0,.55); }
.md-blacksmith-result.success h3 { color:#8bf0b1; }
.md-blacksmith-result.fail { border-color:#ff8a8a; box-shadow:0 0 22px rgba(255,90,90,.3),0 16px 45px rgba(0,0,0,.55); }
.md-blacksmith-result.fail h3 { color:#ff9a9a; }
.md-blacksmith-result-levels { margin:0 0 6px; color:var(--gold); font-size:18px; font-weight:900; }
.md-blacksmith-result-msg { margin:0; color:var(--ink); font-size:12px; line-height:1.4; }
/* Blacksmith V2.4 (Ver 1.1.70): lock as checkbox, option range hint, detail name = rarity only, odds popup. */
.md-blacksmith-detail-name { display:flex; align-items:center; gap:8px; }
.md-blacksmith-detail-name-text { flex:1 1 auto; min-width:0; }
.md-blacksmith-info-btn { flex:0 0 auto; width:30px; height:30px; padding:0; border:1px solid rgba(255,209,102,.5); border-radius:50%; background:rgba(4,12,31,.76); color:#ffe098; font-size:17px; line-height:1; cursor:pointer; touch-action:manipulation; }
.md-blacksmith-detail-rows .md-blacksmith-option.filled { display:flex; align-items:center; gap:8px; }
.md-blacksmith-detail-rows .md-blacksmith-option.filled.fixed { filter:grayscale(1); opacity:.45; }
.md-blacksmith-lock.placeholder { visibility:hidden; }
.md-blacksmith-option-text { flex:1 1 auto; min-width:0; overflow:hidden; text-overflow:ellipsis; }
.md-blacksmith-option-range { flex:0 0 auto; color:var(--ink-soft); font-size:9px; font-weight:700; }
.md-blacksmith-lock { flex:0 0 auto; display:flex; align-items:center; gap:4px; min-height:32px; padding-left:6px; cursor:pointer; }
.md-blacksmith-lock-icon { display:inline-block; width:18px; font-size:14px; line-height:1; text-align:center; }
.md-blacksmith-lock input:disabled { opacity:.4; }
.md-blacksmith-lock input { width:20px; height:20px; margin:0; accent-color:#d9a441; }
.md-blacksmith-info h3 { text-align:center; }
.md-blacksmith-info h4 { margin:12px 0 4px; color:var(--gold); font-size:13px; }
.md-blacksmith-info p { margin:0 0 6px; color:var(--ink-soft); font-size:11px; line-height:1.4; }
.md-blacksmith-odds-row { display:flex; flex-direction:column; gap:2px; margin-bottom:4px; padding:6px 8px; border:1px solid rgba(154,121,207,.42); border-radius:8px; background:rgba(94,68,132,.18); }
.md-blacksmith-odds-row strong { color:var(--ink); font-size:11px; }
.md-blacksmith-odds-row span { color:var(--ink-soft); font-size:10px; line-height:1.35; }
/* Blacksmith V2.6 (Ver 1.1.73): neutral "waiting for the server" strike while a request is in flight. */
@keyframes md-forge-struck { 0%,60%,100% { transform:translateX(-50%); } 32% { transform:translateX(-50%) translateY(3px) scale(.96); } }
.md-blacksmith-forge.is-pending .md-blacksmith-forge-item { animation:md-forge-struck .33s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .md-blacksmith-forge.is-pending .md-blacksmith-forge-item { animation:none; } }
@media(max-height:800px) {
 .md-blacksmith-page { gap:6px; padding-top:6px; }
 .md-blacksmith-actions button { min-height:46px; }
}

`;