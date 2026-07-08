const Ye = '@import"https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap";:host{--navy: #141d3d;--navy2: #0e1630;--panel: #232e57;--panel2: #1b2548;--line: #34406f;--text: #eef2ff;--muted: #98a4cf;--gold: #ffc43d;--orange: #ff7a18;--mint: #3ddc97;--danger: #ff5a5f;--shadow: 0 8px 0 rgba(0,0,0,.18), 0 14px 28px rgba(0,0,0,.3);display:block;width:100%;height:100%;font-family:Fredoka,system-ui,-apple-system,sans-serif;color:var(--text);background:radial-gradient(1200px 700px at 50% -10%,#20305f,var(--navy) 55%,var(--navy2));-webkit-user-select:none;user-select:none;overflow:hidden}*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}#app{position:relative;width:100%;height:100%;overflow:hidden}.screen{position:absolute;top:0;right:0;bottom:0;left:0;display:none}.screen.active{display:flex}.btn{font-family:inherit;font-weight:600;font-size:16px;color:#16203f;background:linear-gradient(180deg,#f4f7ff,#d8e0f5);border:none;border-radius:14px;padding:12px 18px;min-height:46px;cursor:pointer;box-shadow:0 5px #0000002e;transition:transform .06s,box-shadow .06s,filter .12s}.btn:hover{filter:brightness(1.04)}.btn:active{transform:translateY(3px);box-shadow:0 2px #0000002e}.btn:disabled{opacity:.45;cursor:not-allowed;box-shadow:0 5px #0000001f}.btn.primary{background:linear-gradient(180deg,var(--gold),var(--orange));color:#43240a}.btn.ghost{background:#ffffff0f;color:var(--muted);box-shadow:0 5px #0000001f}.btn.small{font-size:14px;padding:9px 12px;min-height:40px;border-radius:11px}.btn.big{font-size:22px;padding:16px 40px;min-height:60px;border-radius:18px}#screen-menu{flex-direction:column;align-items:center;justify-content:center;gap:26px;padding:24px;text-align:center}.logo{line-height:.95}.logo .l1{display:block;font-size:clamp(40px,11vw,96px);font-weight:700;letter-spacing:1px;background:linear-gradient(180deg,#fff,var(--gold));-webkit-background-clip:text;background-clip:text;color:transparent;transform:rotate(-3deg);filter:drop-shadow(0 6px 0 rgba(0,0,0,.25))}.logo .l2{display:block;font-size:clamp(40px,11vw,96px);font-weight:700;letter-spacing:4px;background:linear-gradient(180deg,var(--orange),var(--danger));-webkit-background-clip:text;background-clip:text;color:transparent;transform:rotate(-3deg) translate(8px);filter:drop-shadow(0 6px 0 rgba(0,0,0,.25));margin-top:-6px}.tagline{color:var(--muted);font-size:16px;max-width:420px}.menu-btns{display:flex;flex-direction:column;gap:14px;width:min(300px,80vw)}.badge{position:absolute;top:14px;right:14px;background:var(--mint);color:#04331f;font-weight:700;font-size:11px;padding:5px 10px;border-radius:999px;letter-spacing:.5px;z-index:5}#screen-loading{flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;text-align:center}#screen-loading p{color:var(--muted);font-size:15px;margin:0}.spinner{width:34px;height:34px;border-radius:50%;border:4px solid rgba(255,255,255,.15);border-top-color:var(--gold);animation:spin .9s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}.modal{position:absolute;top:0;right:0;bottom:0;left:0;background:#080c1cb3;display:none;align-items:center;justify-content:center;padding:20px;z-index:50}.modal.open{display:flex}.modal-card{background:var(--panel);border:2px solid var(--line);border-radius:20px;padding:24px;max-width:460px;width:100%;box-shadow:var(--shadow)}.modal-card h2{margin:0 0 12px}.modal-card ul{margin:0;padding-left:18px;line-height:1.7;color:var(--muted)}.modal-card ul b{color:var(--text)}#screen-shop{flex-direction:column;padding:0}.topbar{display:flex;align-items:center;gap:12px;padding:14px 18px;border-bottom:2px solid var(--line);background:#0d132a99;flex-wrap:wrap}.topbar h1{margin:0;font-size:22px}.topbar .spacer{flex:1}.pill{display:inline-flex;align-items:center;gap:7px;background:var(--panel2);border:1.5px solid var(--line);padding:7px 13px;border-radius:999px;font-size:14px}.pill b{color:var(--gold)}.pill.slots b{color:var(--mint)}.shop-scroll{flex:1;overflow-y:auto;padding:18px}.section-label{color:var(--muted);font-size:13px;letter-spacing:1.5px;text-transform:uppercase;margin:4px 2px 12px}.weapon-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}.weapon-card{background:var(--panel);border:2px solid var(--line);border-radius:16px;padding:15px;box-shadow:0 5px #00000029}.weapon-card.equipped{border-color:var(--mint);box-shadow:0 5px #3ddc9740}.wc-head{display:flex;align-items:center;gap:9px;margin-bottom:10px}.wc-dot{width:14px;height:14px;border-radius:50%;box-shadow:0 0 0 3px #ffffff14}.wc-name{font-weight:600;font-size:17px;flex:1}.wc-lv{font-size:12px;background:var(--panel2);padding:3px 9px;border-radius:999px;color:var(--gold)}.wc-stats{display:flex;gap:14px;margin-bottom:8px;font-size:12px;color:var(--muted)}.wc-stats b{color:var(--text);font-size:15px;display:block}.wc-note{font-size:12.5px;color:var(--muted);margin-bottom:12px;min-height:17px}.wc-actions{display:flex;gap:8px;flex-wrap:wrap}.wc-actions .btn{flex:1}.maxed{display:inline-flex;align-items:center;justify-content:center;flex:1;font-weight:700;color:var(--mint);font-size:14px}.loadout-strip{display:flex;align-items:center;gap:10px;padding:12px 18px;border-top:2px solid var(--line);background:#0d132ab3;flex-wrap:wrap}.loadout-strip .lbl{color:var(--muted);font-size:13px}.loadout-bar{display:flex;gap:8px;flex:1;flex-wrap:wrap}#screen-game{padding:0}#gameCanvas{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block;touch-action:none;cursor:crosshair}.hud{position:absolute;left:0;right:0;top:0;padding:12px 14px;display:flex;align-items:center;gap:12px;pointer-events:none}.hud-stats{display:flex;gap:12px}.hud-buttons{display:flex;gap:8px}.hud-card{background:#10162ec7;border:1.5px solid var(--line);border-radius:13px;padding:8px 13px;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}.hp-wrap{min-width:190px}.hp-top{display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-bottom:5px}.hp-bar{height:13px;background:#0006;border-radius:999px;overflow:hidden}.hp-fill{height:100%;width:100%;border-radius:999px;transition:width .15s;background:linear-gradient(90deg,#3ddc97,#2ec27e)}.stat{text-align:center}.stat .k{font-size:10px;color:var(--muted);letter-spacing:1px;text-transform:uppercase}.stat .v{font-size:19px;font-weight:700}.hud .spacer{flex:1}.icon-btn{pointer-events:auto;background:#10162ed9;border:1.5px solid var(--line);color:var(--text);width:42px;height:42px;border-radius:12px;font-size:17px;font-family:inherit;cursor:pointer}.icon-btn:active{transform:translateY(2px)}.hud-card.flash-red{animation:flashRed .4s}@keyframes flashRed{0%,to{background:#10162ec7}40%{background:#ff4650d9}}.hint{position:absolute;bottom:16px;left:50%;transform:translate(-50%);color:#ffffffb3;font-size:12.5px;background:#10162ea6;padding:5px 12px;border-radius:999px;pointer-events:none}#screen-over{flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;overflow-y:auto}.over-card{background:var(--panel);border:2px solid var(--line);border-radius:22px;padding:26px;width:min(440px,92vw);box-shadow:var(--shadow);text-align:center}.over-card h1{margin:0 0 4px;font-size:30px;color:var(--danger)}.big-score{font-size:52px;font-weight:700;line-height:1;background:linear-gradient(180deg,#fff,var(--gold));-webkit-background-clip:text;background-clip:text;color:transparent;margin:6px 0}.over-sub{color:var(--muted);font-size:14px;margin-bottom:16px}.breakdown{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px}.bd{background:var(--panel2);border-radius:11px;padding:9px}.bd .k{font-size:11px;color:var(--muted)}.bd .v{font-size:17px;font-weight:700}.mini-stats{display:flex;justify-content:center;gap:22px;margin-bottom:18px}.mini-stats .k{font-size:11px;color:var(--muted)}.mini-stats .v{font-size:20px;font-weight:700}.over-actions{display:flex;gap:10px}.over-actions .btn{flex:1}.lb-card{background:var(--panel);border:2px solid var(--line);border-radius:18px;padding:18px;width:min(440px,92vw);box-shadow:var(--shadow)}.lb-card h2{margin:0 0 12px;font-size:19px;text-align:center}.lb-row{display:flex;align-items:center;gap:12px;padding:9px 12px;border-radius:11px}.lb-row:nth-child(odd){background:var(--panel2)}.lb-row.you{background:linear-gradient(90deg,#3ddc9738,#3ddc9714);border:1.5px solid var(--mint)}.lb-rank{width:24px;font-weight:700;color:var(--gold)}.lb-name{flex:1}.lb-score{font-weight:700}@media(max-width:600px){.weapon-grid{grid-template-columns:1fr}.topbar h1{font-size:18px;width:100%}.hud{padding:8px 10px;gap:8px;flex-wrap:wrap}.hud-card{border-radius:11px}.hud-card.hp-wrap{order:1;flex:1 1 120px;min-width:110px;padding:7px 11px}.hp-top{font-size:10px}.hp-bar{height:11px}.hud .spacer{display:none}.hud-buttons{order:2;gap:6px}.hud-buttons .icon-btn{width:40px;height:40px;font-size:16px;border-radius:11px}.hud-stats{order:3;flex:0 0 100%;width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.hud-stats .hud-card{padding:6px 4px;min-width:0}.hud-stats .stat .k{font-size:9px;letter-spacing:.5px}.hud-stats .stat .v{font-size:15px}.hint{font-size:10.5px;padding:4px 10px;bottom:12px;max-width:92%;line-height:1.3}}@media(max-width:430px){.hud-stats .stat .k{font-size:10px}.hud-stats .stat .v{font-size:17px}}@media(max-width:340px){.hud-buttons .icon-btn{width:36px;height:36px;font-size:15px}.hud-stats .stat .v{font-size:16px}}', De = `
<div id="app">
  <!-- LOADING (until init from config) -->
  <section id="screen-loading" class="screen active">
    <div class="spinner"></div>
    <p>Загрузка…</p>
  </section>

  <!-- MENU -->
  <section id="screen-menu" class="screen">
    <div class="badge" id="userBadge">Гость</div>
    <div class="logo"><span class="l1">BomBom</span><span class="l2">Base</span></div>
    <p class="tagline">Buy turrets, hold the line, climb the leaderboard. How long can your base survive?</p>
    <div class="menu-btns">
      <button id="btnPlay" class="btn primary big">Play</button>
      <button id="btnHow" class="btn">How to play</button>
    </div>
  </section>

  <!-- SHOP -->
  <section id="screen-shop" class="screen">
    <div class="topbar">
      <h1>Upgrades</h1>
      <div class="spacer"></div>
    </div>
    <div class="shop-scroll">
      <div class="section-label">Upgrade any weapon (5 levels). Upgrades apply instantly, even to guns already firing on the wall.</div>
      <div id="weaponList" class="weapon-grid"></div>
    </div>
    <div class="loadout-strip">
      <span class="lbl">Each gun is a plaque on the wall — tap its ▶ in-game to switch it on.</span>
      <button id="btnShopBack" class="btn small ghost">Menu</button>
      <button id="btnDeploy" class="btn primary">Deploy →</button>
    </div>
  </section>

  <!-- GAME -->
  <section id="screen-game" class="screen">
    <canvas id="gameCanvas"></canvas>
    <div class="hud">
      <div class="hud-card hp-wrap">
        <div class="hp-top"><span>BASE</span><span id="hpText">100 / 100</span></div>
        <div class="hp-bar"><div id="hpFill" class="hp-fill"></div></div>
      </div>
      <div class="hud-stats">
        <div class="hud-card stat"><div class="k">Wave</div><div class="v" id="hudWave">0</div></div>
        <div class="hud-card stat"><div class="k">Score</div><div class="v" id="hudScore">0</div></div>
        <div class="hud-card stat"><div class="k">Kills</div><div class="v" id="hudKills">0</div></div>
      </div>
      <div class="spacer"></div>
      <div class="hud-buttons">
        <button id="btnArmory" class="icon-btn" title="Armory">🛒</button>
        <button id="btnSound" class="icon-btn" title="Sound">🔊</button>
        <button id="btnPause" class="icon-btn" title="Pause">II</button>
        <button id="btnQuit" class="icon-btn" title="End run">✕</button>
      </div>
    </div>
    <div class="hint">On each gun's plaque: ▶ / II activates or pauses · ↻ toggles auto-renew · tap an enemy to focus fire</div>
  </section>

  <!-- GAME OVER -->
  <section id="screen-over" class="screen">
    <div class="over-card">
      <h1>Base Destroyed</h1>
      <div class="over-sub">Final score</div>
      <div class="big-score" id="ovScore">0</div>
      <div class="mini-stats">
        <div><div class="k">Wave reached</div><div class="v" id="ovWave">0</div></div>
        <div><div class="k">Kills</div><div class="v" id="ovKills">0</div></div>
        <div><div class="k">Best</div><div class="v" id="ovBest">0</div></div>
      </div>
      <div class="breakdown">
        <div class="bd"><div class="k">Enemy kills</div><div class="v" id="bdKills">0</div></div>
        <div class="bd"><div class="k">Wave bonus</div><div class="v" id="bdWave">0</div></div>
        <div class="bd"><div class="k">Survival</div><div class="v" id="bdSurv">0</div></div>
        <div class="bd"><div class="k">Base health</div><div class="v" id="bdBase">0</div></div>
      </div>
      <div class="over-actions">
        <button id="btnToMenu" class="btn small ghost">Menu</button>
        <button id="btnToShop" class="btn small">Armory</button>
        <button id="btnAgain" class="btn small primary">Play again</button>
      </div>
    </div>
    <div class="lb-card">
      <h2>🏆 Leaderboard</h2>
      <div id="leaderboard"></div>
    </div>
  </section>

  <!-- HOW TO PLAY MODAL -->
  <div id="howModal" class="modal">
    <div class="modal-card">
      <h2>How to play</h2>
      <ul>
        <li>Enemies march from the right toward your <b>base</b> on the left. If they reach it, they damage it. At <b>0 HP</b> the run ends.</li>
        <li>Your equipped <b>turrets fire automatically</b> at the most advanced enemy.</li>
        <li><b>Tap or click an enemy</b> to make every turret focus-fire it.</li>
        <li>Every weapon sits on the wall from the start as a <b>plaque</b> (power button ▶, auto-renew ↻, and the gun). Paid guns begin <b>inactive</b>. Tap a plaque's <b>▶</b> (or the plaque) to switch the gun on — that <b>costs its price</b> and starts a <b>30-second</b> timer. Tap <b>II</b> to pause it.</li>
        <li>Tap an <b>active</b> gun to <b>pause</b> it: it stops firing and its timer <b>freezes</b> where it is. Tap again to resume — <b>free</b>, since you already paid for this run — and its timer keeps counting from where it stopped.</li>
        <li>When a gun's 30s runs out it switches itself off — tap to pay and re-activate for a fresh 30s. Your free <b>Basic Rifle</b> is always on, unlimited (∞), and free.</li>
        <li>↻ Each paid gun's plaque has an <b>auto-renew</b> button. Switch it on (it turns <b>green</b>) and the gun will <b>automatically pay its price and refresh its 30s</b> the instant the timer ends. It turns itself off if you can't afford the renewal.</li>
        <li><b>Tap an enemy</b> to focus all active guns on it. Open <b>🛒 Upgrades</b> any time (the fight pauses) to level weapons up.</li>
        <li>Score comes from <b>kills + wave bonuses + survival time + leftover base HP</b>. A boss appears every 10th wave.</li>
        <li><b>Note:</b> this is a prototype, so the shop is free. In the real product these are paid (server-validated) purchases.</li>
      </ul>
      <div style="margin-top:18px; text-align:right;"><button id="howClose" class="btn small primary">Got it</button></div>
    </div>
  </div>
</div>`;
function qe(A, y) {
  const E = {
    player: y && y.player || { name: "Player" },
    onSpend: y && typeof y.onSpend == "function" ? y.onSpend : () => ({ ok: !1 }),
    onGameOver: y && typeof y.onGameOver == "function" ? y.onGameOver : () => {
    },
    getLeaderboard: y && typeof y.getLeaderboard == "function" ? y.getLeaderboard : null
  }, G = A.shadowRoot || A.attachShadow({ mode: "open" });
  G.innerHTML = "<style>" + Ye + "</style>" + De;
  const p = (e) => G.getElementById(e);
  let H = !1, Y = 0;
  function fe(e) {
    return String(e).replace(/[&<>"']/g, (i) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[i]);
  }
  const h = {
    baseHP: 100,
    weaponLifetime: 30,
    // seconds a deployed weapon stays on the wall
    scoring: { waveMult: 50, survPerSec: 2, baseHpMult: 2 },
    waveCount: (e) => 5 + e * 2,
    hpScale: (e) => 1 + e * 0.05,
    enemies: {
      light: { name: "Light", hp: 30, speed: 70, dmg: 5, score: 10, r: 16, color: "#ff7a59", dark: "#d14e2e" },
      medium: { name: "Medium", hp: 70, speed: 52, dmg: 10, score: 25, r: 21, color: "#b96bff", dark: "#7d36c4" },
      heavy: { name: "Heavy", hp: 150, speed: 36, dmg: 20, score: 60, r: 28, color: "#5c8bff", dark: "#2f55c4" },
      boss: { name: "BOSS", hp: 800, speed: 22, dmg: 40, score: 300, r: 50, color: "#ff4d6d", dark: "#b01030" }
    },
    weapons: [
      { id: "rifle", name: "Basic Rifle", free: !0, dmg: 10, fr: 2, beh: "single", color: "#ffd54f", pspeed: 640, price: 0, note: "Reliable starter" },
      { id: "mg", name: "Machine Gun Mk2", free: !1, dmg: 14, fr: 2, beh: "single", color: "#ffe082", pspeed: 700, price: 500, note: "Steady damage" },
      { id: "laser", name: "Laser", free: !1, dmg: 20, fr: 1.75, beh: "pierce", color: "#4dd0e1", pspeed: 0, price: 1200, note: "Pierces all in a line" },
      { id: "cannon", name: "Cannon", free: !1, dmg: 90, fr: 0.5, beh: "single", color: "#ff8a65", pspeed: 540, price: 2e3, note: "Heavy single hit" },
      { id: "rocket", name: "Rocket Launcher", free: !1, dmg: 185, fr: 0.3, beh: "aoe", color: "#ffb74d", pspeed: 380, aoe: 80, price: 3500, note: "Area splash damage" },
      { id: "plasma", name: "Plasma Cannon", free: !1, dmg: 140, fr: 0.5, beh: "aoe_pierce", color: "#ce93d8", pspeed: 470, aoe: 56, price: 6e3, note: "Splash + pierce" }
    ],
    // index 0 == level 1
    upgrades: [
      { dmg: 1, fr: 1, cost: 0 },
      { dmg: 1.15, fr: 1.05, cost: 300 },
      { dmg: 1.3, fr: 1.1, cost: 700 },
      { dmg: 1.5, fr: 1.15, cost: 1300 },
      { dmg: 1.75, fr: 1.2, cost: 2200 }
    ],
    slotCost: [0, 1e3, 3e3, 8e3]
    // cost to OWN slot index (slot 1 free)
  }, ue = (e) => h.weapons.find((i) => i.id === e), w = {
    user: null,
    // { id, name } — provided by the host on init
    ready: !1,
    // init payload received?
    level: { rifle: 1, mg: 1, laser: 1, cannon: 1, rocket: 1, plasma: 1 },
    best: 0
  };
  function O(e) {
    const i = ue(e), s = w.level[e] || 1, r = h.upgrades[s - 1];
    return {
      id: i.id,
      name: i.name,
      beh: i.beh,
      color: i.color,
      pspeed: i.pspeed,
      aoe: i.aoe || 0,
      level: s,
      dmg: i.dmg * r.dmg,
      fr: i.fr * r.fr
    };
  }
  const f = {
    ctx: null,
    on: !0,
    musicTimer: null,
    step: 0,
    ensure() {
      if (!this.ctx)
        try {
          this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        } catch {
          this.on = !1;
        }
      this.ctx && this.ctx.state === "suspended" && this.ctx.resume();
    },
    blip(e, i, s, r) {
      if (!(!this.on || !this.ctx))
        try {
          const l = this.ctx.currentTime, a = this.ctx.createOscillator(), o = this.ctx.createGain();
          a.type = s || "square", a.frequency.setValueAtTime(e, l), o.gain.setValueAtTime(r || 0.05, l), o.gain.exponentialRampToValueAtTime(1e-4, l + i), a.connect(o), o.connect(this.ctx.destination), a.start(l), a.stop(l + i);
        } catch {
        }
    },
    noise(e, i) {
      if (!(!this.on || !this.ctx))
        try {
          const s = this.ctx.currentTime, r = Math.floor(this.ctx.sampleRate * e), l = this.ctx.createBuffer(1, r, this.ctx.sampleRate), a = l.getChannelData(0);
          for (let u = 0; u < r; u++) a[u] = (Math.random() * 2 - 1) * (1 - u / r);
          const o = this.ctx.createBufferSource();
          o.buffer = l;
          const d = this.ctx.createGain();
          d.gain.value = i || 0.12;
          const c = this.ctx.createBiquadFilter();
          c.type = "lowpass", c.frequency.value = 900, o.connect(c), c.connect(d), d.connect(this.ctx.destination), o.start(s);
        } catch {
        }
    },
    shoot(e) {
      this.blip(e || 520, 0.05, "square", 0.025);
    },
    boom() {
      this.noise(0.25, 0.1), this.blip(90, 0.18, "sawtooth", 0.04);
    },
    death() {
      this.blip(220, 0.1, "triangle", 0.05);
    },
    click() {
      this.blip(660, 0.06, "square", 0.05);
    },
    buy() {
      this.blip(523, 0.08, "square", 0.05), setTimeout(() => this.blip(784, 0.1, "square", 0.05), 80);
    },
    over() {
      [440, 330, 247, 165].forEach((e, i) => setTimeout(() => this.blip(e, 0.25, "triangle", 0.06), i * 180));
    },
    startMusic() {
      if (this.musicTimer) return;
      const e = [196, 220, 262, 294, 330, 392];
      this.musicTimer = setInterval(() => {
        if (H || !this.on || !this.ctx || n.screen !== "game" || n.paused) return;
        const i = e[this.step % e.length];
        this.blip(i, 0.18, "triangle", 0.018), this.step % 4 === 0 && this.blip(i / 2, 0.3, "sine", 0.02), this.step++;
      }, 320);
    }
  }, D = {
    // Ask the host to charge for a purchase. `onSpend` approves by returning
    // `true` or `{ ok: true }`; anything else declines. Runs onOk / onFail.
    spend(e, i, s, r, l) {
      Promise.resolve().then(() => E.onSpend({ kind: e, itemId: i, cost: s })).then((a) => {
        a === !0 || a && a.ok === !0 ? r && r() : l && l();
      }).catch(() => {
        l && l();
      });
    },
    gameOver(e) {
      try {
        E.onGameOver(e);
      } catch {
      }
    }
  }, S = (e, i, s) => Math.max(i, Math.min(s, e)), m = (e, i) => e + Math.random() * (i - e), P = (e, i, s, r) => Math.hypot(e - s, i - r);
  function he(e, i, s, r, l, a) {
    const o = l - s, d = a - r, c = o * o + d * d;
    if (c === 0) return Math.hypot(e - s, i - r);
    let u = ((e - s) * o + (i - r) * d) / c;
    return u = S(u, 0, 1), Math.hypot(e - (s + u * o), i - (r + u * d));
  }
  const n = {
    screen: "loading",
    // loading | menu | shop | game | over
    paused: !1,
    runActive: !1,
    wave: 0,
    baseHP: h.baseHP,
    baseFlash: 0,
    score: { kills: 0, wave: 0, base: 0 },
    survival: 0,
    kills: 0,
    enemies: [],
    projectiles: [],
    beams: [],
    particles: [],
    popups: [],
    turrets: [],
    spawnList: [],
    spawnTimer: 0,
    breakTimer: 0,
    phase: "idle",
    // spawning | break
    focus: null,
    enemyId: 1
  };
  function Z() {
    return n.score.kills + n.score.wave + Math.floor(n.survival) * h.scoring.survPerSec + n.score.base;
  }
  const M = p("gameCanvas"), t = M.getContext("2d");
  let x = 0, v = 0, B = 1;
  const g = { baseX: 0, groundY: 0, topPad: 0, botPad: 0 }, C = 8, q = 132, be = 46, j = 8, ge = 12, ee = 16;
  function z() {
    const e = M.getBoundingClientRect();
    B = Math.min(window.devicePixelRatio || 1, 2), x = Math.max(320, e.width), v = Math.max(360, e.height), M.width = Math.floor(x * B), M.height = Math.floor(v * B), t.setTransform(B, 0, 0, B, 0, 0), g.baseX = Math.max(C + q + 12, x * 0.13), g.groundY = v * 0.82, g.topPad = v * 0.16, g.botPad = v * 0.1;
  }
  window.addEventListener("resize", z);
  function X(e, i) {
    const s = g.topPad + 4, l = g.groundY - 4 - s;
    let a = Math.min(be, (l - j * (i - 1)) / i);
    a = Math.max(34, a);
    const o = i * a + j * (i - 1), c = Math.max(s, s + (l - o) / 2) + e * (a + j), u = c + a / 2, b = u - (a >= 42 ? 6 : 3);
    return {
      x: C,
      y: c,
      w: q,
      h: a,
      cy: u,
      rowY: b,
      pwr: { x: C + 20, y: b },
      auto: { x: C + 52, y: b },
      gun: { x: C + q - 24, y: b },
      status: { x: C + q / 2, y: c + a - 8 }
    };
  }
  function te(e, i) {
    const s = X(e, i);
    return { x: s.gun.x + 12, y: s.gun.y };
  }
  function xe(e) {
    const i = h.waveCount(e);
    let s;
    e <= 3 ? s = { light: 1 } : e <= 6 ? s = { light: 0.7, medium: 0.3 } : e <= 9 ? s = { light: 0.5, medium: 0.35, heavy: 0.15 } : e === 10 ? s = { light: 0.4, medium: 0.35, heavy: 0.2 } : s = { light: 0.3, medium: 0.4, heavy: 0.3 };
    const r = Object.keys(s), l = {};
    let a = 0;
    r.forEach((d, c) => {
      c < r.length - 1 && (l[d] = Math.round(i * s[d]), a += l[d]);
    }), l[r[r.length - 1]] = Math.max(0, i - a);
    const o = [];
    for (const d of r) for (let c = 0; c < l[d]; c++) o.push(d);
    for (let d = o.length - 1; d > 0; d--) {
      const c = Math.floor(Math.random() * (d + 1));
      [o[d], o[c]] = [o[c], o[d]];
    }
    return e % 10 === 0 && o.push("boss"), o;
  }
  function me(e) {
    return Math.max(0.32, 0.9 - e * 0.015);
  }
  function ae() {
    n.wave++, n.spawnList = xe(n.wave), n.spawnTimer = 0.4, n.phase = "spawning", ne("WAVE " + n.wave, n.wave % 10 === 0 ? "Boss incoming!" : "");
  }
  function ve(e) {
    const i = h.enemies[e], s = Math.round(i.hp * h.hpScale(n.wave));
    n.enemies.push({
      id: n.enemyId++,
      type: e,
      c: i,
      x: x + i.r + 10,
      y: m(g.topPad + i.r, g.groundY - i.r),
      hp: s,
      maxhp: s,
      r: i.r,
      speed: i.speed,
      dmg: i.dmg,
      score: i.score,
      bob: Math.random() * 6.28,
      hurt: 0
    });
  }
  function ye(e, i, s, r) {
    const l = r.x - i, a = r.y - s, o = Math.hypot(l, a) || 1, d = l / o, c = a / o;
    if (e.beh === "pierce") {
      const u = i + d * (x + v), b = s + c * (x + v);
      n.beams.push({ x1: i, y1: s, x2: u, y2: b, color: e.color, life: 0.09 });
      for (const k of n.enemies)
        k.dead || he(k.x, k.y, i, s, u, b) <= k.r + 4 && K(k, e.dmg);
      f.shoot(740);
      return;
    }
    n.projectiles.push({
      x: i,
      y: s,
      vx: d * e.pspeed,
      vy: c * e.pspeed,
      dmg: e.dmg,
      beh: e.beh,
      color: e.color,
      aoe: e.aoe || 0,
      r: e.beh === "single" ? 5 : 8,
      hitSet: /* @__PURE__ */ new Set(),
      life: 3,
      trail: e.beh !== "single"
    }), f.shoot(e.beh === "single" ? 520 : 300);
  }
  function ie(e, i, s, r, l) {
    for (const a of n.enemies)
      a.dead || l && l.has(a.id) || P(e, i, a.x, a.y) <= s + a.r && (K(a, r), l && l.add(a.id));
    for (let a = 0; a < 14; a++) {
      const o = m(0, 6.28), d = m(40, 180);
      n.particles.push({ x: e, y: i, vx: Math.cos(o) * d, vy: Math.sin(o) * d, life: m(0.3, 0.6), color: a % 2 ? "#ffd54f" : "#ff7043", r: m(2, 5) });
    }
    f.boom();
  }
  function K(e, i) {
    e.dead || (e.hp -= i, e.hurt = 0.12, e.hp <= 0 && we(e));
  }
  function we(e) {
    if (!e.dead) {
      e.dead = !0, n.score.kills += e.score, n.kills++, n.focus === e && (n.focus = null), n.popups.push({ x: e.x, y: e.y, text: "+" + e.score, life: 0.9, vy: -34, color: "#fff" });
      for (let i = 0; i < (e.type === "boss" ? 30 : 12); i++) {
        const s = m(0, 6.28), r = m(50, e.type === "boss" ? 240 : 150);
        n.particles.push({ x: e.x, y: e.y, vx: Math.cos(s) * r, vy: Math.sin(s) * r, life: m(0.3, 0.7), color: e.c.color, r: m(2, 5) });
      }
      f.death();
    }
  }
  function ke(e) {
    n.baseHP = S(n.baseHP - e.dmg, 0, h.baseHP), n.baseFlash = 0.35, e.dead = !0;
    for (let i = 0; i < 10; i++) {
      const s = m(0, 6.28), r = m(40, 130);
      n.particles.push({ x: g.baseX, y: e.y, vx: Math.cos(s) * r, vy: Math.sin(s) * r, life: m(0.25, 0.5), color: "#ff5a5f", r: m(2, 4) });
    }
    f.blip(120, 0.12, "sawtooth", 0.05), n.baseHP <= 0 && $();
  }
  function Se(e) {
    if (n.screen !== "game" || n.paused) return;
    n.survival += e, n.baseFlash > 0 && (n.baseFlash -= e), n.phase === "spawning" ? (n.spawnTimer -= e, n.spawnTimer <= 0 && n.spawnList.length && (ve(n.spawnList.shift()), n.spawnTimer = me(n.wave)), !n.spawnList.length && n.enemies.length === 0 && n.baseHP > 0 && (n.score.wave += n.wave * h.scoring.waveMult, n.score.base += n.baseHP * h.scoring.baseHpMult, n.phase = "break", n.breakTimer = 2.4, ne("WAVE " + n.wave + " CLEARED", "+" + n.wave * h.scoring.waveMult + " wave  ·  +" + n.baseHP * h.scoring.baseHpMult + " base"))) : n.phase === "break" && (n.breakTimer -= e, n.breakTimer <= 0 && ae());
    for (const a of n.enemies)
      a.dead || (a.x -= a.speed * e, a.bob += e * 6, a.hurt > 0 && (a.hurt -= e), a.x - a.r <= g.baseX && ke(a));
    const i = n.focus && !n.focus.dead && n.enemies.indexOf(n.focus) >= 0 ? n.focus : null;
    let s = null, r = 0;
    for (const a of n.turrets) {
      if (!a.active) {
        a.flash > 0 && (a.flash -= e);
        continue;
      }
      if (a.permanent || (a.life -= e), a.cooldown -= e, a.cooldown <= 0 && a.life > 0) {
        let o = i;
        o || (s || (s = n.enemies.filter((c) => !c.dead).sort((c, u) => c.x - u.x)), s.length && (o = s[r % s.length]));
        const d = te(a.slot, n.turrets.length);
        o ? (a.aimX = o.x, a.aimY = o.y, ye(a, d.x, d.y, o), a.cooldown += 1 / a.fr, a.flash = 0.05) : a.cooldown = 0.05;
      }
      a.flash > 0 && (a.flash -= e), r++;
    }
    const l = (a, o) => {
      n.popups.push({ x: o.x + 34, y: o.y, text: a.name + " expired", life: 1.2, vy: -24, color: "#ff9f9f" });
      for (let d = 0; d < 12; d++) {
        const c = m(0, 6.28), u = m(30, 130);
        n.particles.push({ x: o.x, y: o.y, vx: Math.cos(c) * u, vy: Math.sin(c) * u, life: m(0.3, 0.6), color: a.color, r: m(2, 4) });
      }
      f.blip(170, 0.16, "sawtooth", 0.045);
    };
    n.turrets.forEach((a) => {
      if (a.permanent || !a.active || a.life > 0 || a.renewPending) return;
      const o = te(a.slot, n.turrets.length);
      a.autoRenew ? (a.renewPending = !0, D.spend(
        "renew",
        a.id,
        a.price,
        () => {
          a.renewPending = !1, a.life = h.weaponLifetime, a.paid = !0, n.popups.push({ x: o.x + 34, y: o.y, text: "↻ -" + a.price.toLocaleString(), life: 1, vy: -24, color: "#9ff0c0" }), f.blip(720, 0.08, "square", 0.03);
        },
        () => {
          a.renewPending = !1, a.active = !1, a.paid = !1, a.life = h.weaponLifetime, a.autoRenew = !1, l(a, o);
        }
      )) : (a.active = !1, a.paid = !1, a.life = h.weaponLifetime, l(a, o));
    });
    for (const a of n.projectiles) {
      if (a.x += a.vx * e, a.y += a.vy * e, a.life -= e, a.x > x + 60 || a.x < -60 || a.y < -60 || a.y > v + 60 || a.life <= 0) {
        a.dead = !0;
        continue;
      }
      if (a.beh === "single") {
        for (const o of n.enemies)
          if (!o.dead && P(a.x, a.y, o.x, o.y) <= o.r + a.r) {
            K(o, a.dmg), a.dead = !0, n.particles.push({ x: a.x, y: a.y, vx: 0, vy: 0, life: 0.15, color: a.color, r: 4 });
            break;
          }
      } else if (a.beh === "aoe") {
        for (const o of n.enemies)
          if (!o.dead && P(a.x, a.y, o.x, o.y) <= o.r + a.r) {
            ie(a.x, a.y, a.aoe, a.dmg), a.dead = !0;
            break;
          }
      } else if (a.beh === "aoe_pierce") {
        for (const o of n.enemies)
          if (!(o.dead || a.hitSet.has(o.id)) && P(a.x, a.y, o.x, o.y) <= o.r + a.r) {
            ie(o.x, o.y, a.aoe, a.dmg, a.hitSet);
            break;
          }
      }
    }
    n.enemies = n.enemies.filter((a) => !a.dead), n.projectiles = n.projectiles.filter((a) => !a.dead);
    for (const a of n.beams) a.life -= e;
    n.beams = n.beams.filter((a) => a.life > 0);
    for (const a of n.particles)
      a.x += a.vx * e, a.y += a.vy * e, a.vy += 240 * e, a.life -= e;
    n.particles = n.particles.filter((a) => a.life > 0);
    for (const a of n.popups)
      a.y += a.vy * e, a.life -= e;
    n.popups = n.popups.filter((a) => a.life > 0), R();
  }
  let N = "", _ = "", F = 0;
  function ne(e, i) {
    N = e, _ = i || "", F = 1.8;
  }
  function T(e, i, s, r, l) {
    t.beginPath(), t.moveTo(e + l, i), t.arcTo(e + s, i, e + s, i + r, l), t.arcTo(e + s, i + r, e, i + r, l), t.arcTo(e, i + r, e, i, l), t.arcTo(e, i, e + s, i, l), t.closePath();
  }
  function Pe() {
    const e = t.createLinearGradient(0, 0, 0, g.groundY);
    e.addColorStop(0, "#8fd3ff"), e.addColorStop(1, "#d6f0ff"), t.fillStyle = e, t.fillRect(0, 0, x, g.groundY), t.fillStyle = "rgba(255,255,255,0.85)";
    const i = performance.now() / 1e3;
    for (let r = 0; r < 3; r++) {
      const l = (i * 8 + r * 320) % (x + 200) - 100, a = 40 + r * 36;
      t.beginPath(), t.arc(l, a, 22, 0, 6.28), t.arc(l + 26, a + 6, 28, 0, 6.28), t.arc(l + 56, a, 20, 0, 6.28), t.fill();
    }
    const s = t.createLinearGradient(0, g.groundY, 0, v);
    s.addColorStop(0, "#74c365"), s.addColorStop(1, "#4f9a42"), t.fillStyle = s, t.fillRect(0, g.groundY, x, v - g.groundY), t.strokeStyle = "rgba(0,0,0,0.08)", t.lineWidth = 2, t.beginPath(), t.moveTo(0, g.groundY), t.lineTo(x, g.groundY), t.stroke();
  }
  function Me() {
    const e = g.baseX, i = g.topPad, s = g.groundY, r = n.baseFlash > 0 ? Math.sin(performance.now() / 30) * 0.5 + 0.5 : 0;
    t.fillStyle = "#8a93a6", T(0, i, e, s - i, 10), t.fill(), t.fillStyle = "#6f7889", T(0, i, e - 10, s - i, 8), t.fill(), t.fillStyle = "#8a93a6";
    for (let o = i; o < s - 14; o += 26)
      t.fillRect(e - 6, o, 12, 14);
    r > 0 && (t.fillStyle = "rgba(255,80,90," + r * 0.5 + ")", T(0, i, e, s - i, 10), t.fill());
    const l = n.turrets.length || 1, a = (o, d, c, u, b, k) => {
      t.beginPath(), t.arc(o, d, ge, 0, 6.28), t.fillStyle = u, t.fill(), t.lineWidth = 1.5, t.strokeStyle = k, t.stroke(), t.fillStyle = b, t.font = "700 12px Fredoka, sans-serif", t.textAlign = "center", t.textBaseline = "middle", t.fillText(c, o, d + 0.5);
    };
    for (let o = 0; o < n.turrets.length; o++) {
      const d = n.turrets[o], c = X(d.slot, l);
      T(c.x, c.y, c.w, c.h, 10), t.fillStyle = "rgba(16,22,46,0.82)", t.fill(), t.lineWidth = 1.5, t.strokeStyle = d.permanent ? "rgba(126,224,166,0.55)" : d.active ? d.autoRenew ? "rgba(61,220,151,0.6)" : "rgba(255,214,61,0.55)" : "rgba(255,255,255,0.16)", t.stroke();
      const u = c.gun, b = d.active || d.permanent, k = d.active ? Math.atan2((d.aimY || u.y) - u.y, (d.aimX || x) - u.x) : 0;
      t.save(), t.globalAlpha = b ? 1 : 0.55, t.translate(u.x, u.y), t.fillStyle = "#3a4252", t.beginPath(), t.arc(0, 0, 11, 0, 6.28), t.fill(), t.rotate(k), t.fillStyle = b ? d.color : "#767f98", T(0, -4, 20, 8, 3), t.fill(), b && d.flash > 0 && (t.fillStyle = "rgba(255,255,200,0.9)", t.beginPath(), t.arc(20, 0, 5, 0, 6.28), t.fill()), t.restore(), d.permanent ? a(c.pwr.x, c.pwr.y, "●", "#3ddc97", "#04331f", "#2ec27e") : d.active ? a(c.pwr.x, c.pwr.y, "II", "#3ddc97", "#04331f", "#2ec27e") : d.paid ? a(c.pwr.x, c.pwr.y, "▶", "#ffcf3f", "#3d2a00", "#e0ac00") : a(c.pwr.x, c.pwr.y, "▶", "rgba(30,40,68,0.95)", "#dfe6ff", "rgba(255,255,255,0.42)"), d.permanent ? a(c.auto.x, c.auto.y, "–", "rgba(30,40,68,0.5)", "rgba(255,255,255,0.3)", "rgba(255,255,255,0.15)") : d.autoRenew ? a(c.auto.x, c.auto.y, "↻", "#3ddc97", "#04331f", "#2ec27e") : a(c.auto.x, c.auto.y, "↻", "rgba(30,40,68,0.95)", "rgba(255,255,255,0.78)", "rgba(255,255,255,0.35)");
      const J = c.y + c.h - 8;
      t.font = "700 11px Fredoka, sans-serif", t.textAlign = "center", t.textBaseline = "middle", d.permanent ? (t.fillStyle = "#8fe6b0", t.fillText("free", c.pwr.x, J)) : (t.fillStyle = "#ffd54f", t.fillText(d.price.toLocaleString(), c.pwr.x, J));
      let I, W;
      if (d.permanent)
        I = "∞", W = "#8fe6b0";
      else if (d.active) {
        const We = d.life <= 5;
        I = Math.ceil(Math.max(0, d.life)) + "s", W = We ? "#ff5a5f" : d.autoRenew ? "#8fe6b0" : "#eef2ff";
      } else d.paid ? (I = Math.ceil(d.life) + "s", W = "#9fb0d8") : (I = Math.ceil(d.life) + "s", W = "rgba(255,255,255,0.5)");
      t.fillStyle = W, t.fillText(I, c.gun.x, J);
    }
    t.textAlign = "left", t.textBaseline = "alphabetic";
  }
  function Te(e) {
    const i = Math.sin(e.bob) * 3;
    t.save(), t.translate(e.x, e.y + i), t.fillStyle = "rgba(0,0,0,0.12)", t.beginPath(), t.ellipse(0, e.r * 0.9, e.r * 0.8, e.r * 0.3, 0, 0, 6.28), t.fill(), t.fillStyle = e.hurt > 0 ? "#ffffff" : e.c.color, t.beginPath(), t.arc(0, 0, e.r, 0, 6.28), t.fill(), t.lineWidth = 3, t.strokeStyle = e.c.dark, t.stroke(), t.fillStyle = "#fff", t.beginPath(), t.arc(-e.r * 0.32, -e.r * 0.15, e.r * 0.26, 0, 6.28), t.arc(e.r * 0.32, -e.r * 0.15, e.r * 0.26, 0, 6.28), t.fill(), t.fillStyle = "#222", t.beginPath(), t.arc(-e.r * 0.38, -e.r * 0.12, e.r * 0.12, 0, 6.28), t.arc(e.r * 0.26, -e.r * 0.12, e.r * 0.12, 0, 6.28), t.fill(), t.strokeStyle = "#222", t.lineWidth = 2.5, t.beginPath(), t.arc(0, e.r * 0.45, e.r * 0.3, Math.PI, 2 * Math.PI), t.stroke(), e.type === "boss" && (t.fillStyle = "#ffd54f", t.beginPath(), t.moveTo(-e.r * 0.6, -e.r), t.lineTo(-e.r * 0.3, -e.r * 1.4), t.lineTo(0, -e.r), t.lineTo(e.r * 0.3, -e.r * 1.4), t.lineTo(e.r * 0.6, -e.r), t.closePath(), t.fill()), t.restore();
    const s = e.r * 2.2, r = S(e.hp / e.maxhp, 0, 1);
    t.fillStyle = "rgba(0,0,0,0.35)", T(e.x - s / 2, e.y - e.r - 14 + i, s, 6, 3), t.fill(), t.fillStyle = r > 0.5 ? "#5ee07a" : r > 0.25 ? "#ffcf3f" : "#ff5a5f", T(e.x - s / 2, e.y - e.r - 14 + i, s * r, 6, 3), t.fill(), n.focus === e && (t.strokeStyle = "#ffec5c", t.lineWidth = 3, t.setLineDash([5, 5]), t.beginPath(), t.arc(e.x, e.y + i, e.r + 8, 0, 6.28), t.stroke(), t.setLineDash([]));
  }
  function Le() {
    t.clearRect(0, 0, x, v), Pe();
    for (const e of n.beams)
      t.strokeStyle = e.color, t.lineWidth = 4, t.globalAlpha = S(e.life / 0.09, 0, 1), t.beginPath(), t.moveTo(e.x1, e.y1), t.lineTo(e.x2, e.y2), t.stroke(), t.lineWidth = 1.5, t.strokeStyle = "#fff", t.beginPath(), t.moveTo(e.x1, e.y1), t.lineTo(e.x2, e.y2), t.stroke(), t.globalAlpha = 1;
    for (const e of n.enemies) Te(e);
    for (const e of n.projectiles)
      e.trail && (t.globalAlpha = 0.4, t.fillStyle = e.color, t.beginPath(), t.arc(e.x - e.vx * 0.02, e.y - e.vy * 0.02, e.r * 0.7, 0, 6.28), t.fill(), t.globalAlpha = 1), t.fillStyle = e.color, t.beginPath(), t.arc(e.x, e.y, e.r, 0, 6.28), t.fill(), t.strokeStyle = "rgba(0,0,0,0.2)", t.lineWidth = 1, t.stroke();
    for (const e of n.particles)
      t.globalAlpha = S(e.life * 2, 0, 1), t.fillStyle = e.color, t.beginPath(), t.arc(e.x, e.y, e.r, 0, 6.28), t.fill(), t.globalAlpha = 1;
    Me();
    for (const e of n.popups)
      t.globalAlpha = S(e.life, 0, 1), t.fillStyle = e.color, t.font = "700 18px Fredoka, sans-serif", t.textAlign = "center", t.strokeStyle = "rgba(0,0,0,0.4)", t.lineWidth = 3, t.strokeText(e.text, e.x, e.y), t.fillText(e.text, e.x, e.y), t.globalAlpha = 1;
    if (t.textAlign = "left", F > 0) {
      F -= 1 / 60;
      const e = S(F, 0, 1);
      t.globalAlpha = e, t.fillStyle = "#1a2240", t.font = "700 38px Fredoka, sans-serif", t.textAlign = "center", t.strokeStyle = "#fff", t.lineWidth = 6, t.strokeText(N, x / 2, v * 0.32), t.fillText(N, x / 2, v * 0.32), _ && (t.font = "500 18px Fredoka, sans-serif", t.fillStyle = "#2c3a66", t.fillText(_, x / 2, v * 0.32 + 30)), t.globalAlpha = 1, t.textAlign = "left";
    }
    n.paused && (t.fillStyle = "rgba(20,28,55,0.55)", t.fillRect(0, 0, x, v), t.fillStyle = "#fff", t.font = "700 44px Fredoka, sans-serif", t.textAlign = "center", t.fillText("Paused", x / 2, v / 2), t.textAlign = "left");
  }
  let U = performance.now();
  function oe(e) {
    if (H) return;
    const i = S((e - U) / 1e3, 0, 0.05);
    U = e, Se(i), n.screen === "game" && Le(), Y = requestAnimationFrame(oe);
  }
  function R() {
    p("hudWave").textContent = n.wave, p("hudScore").textContent = Z().toLocaleString(), p("hudKills").textContent = n.kills;
    const e = S(n.baseHP / h.baseHP, 0, 1);
    p("hpFill").style.width = e * 100 + "%", p("hpFill").style.background = e > 0.5 ? "linear-gradient(90deg,#3ddc97,#2ec27e)" : e > 0.25 ? "linear-gradient(90deg,#ffcf3f,#ff9f1c)" : "linear-gradient(90deg,#ff7a7a,#ff3b3b)", p("hpText").textContent = Math.ceil(n.baseHP) + " / " + h.baseHP;
  }
  let V = "pre";
  function Ae(e) {
    V = e, p("btnDeploy").textContent = e === "mid" ? "Resume →" : "Deploy →", p("btnShopBack").textContent = e === "mid" ? "Quit run" : "Menu";
  }
  function se(e) {
    f.ensure(), f.click(), e === "mid" && (n.paused = !0), Ae(e), de(), L("shop");
  }
  function Ce() {
    n.turrets.length || re(), le(), n.paused = !1, p("btnPause").textContent = "II", L("game"), z(), U = performance.now();
  }
  function L(e) {
    n.screen = e, ["loading", "menu", "shop", "game", "over"].forEach((i) => p("screen-" + i).classList.toggle("active", i === e)), e === "game" && z();
  }
  function re() {
    n.turrets = h.weapons.map((e, i) => {
      const s = O(e.id), r = !!e.free;
      return {
        ...s,
        slot: i,
        cooldown: Math.random() * 0.3,
        flash: 0,
        aimX: x,
        aimY: 0,
        active: r,
        permanent: r,
        price: e.price,
        paid: r,
        autoRenew: !1,
        renewPending: !1,
        spendPending: !1,
        life: r ? 1 / 0 : h.weaponLifetime
      };
    });
  }
  function le() {
    n.turrets.forEach((e) => {
      const i = O(e.id);
      e.dmg = i.dmg, e.fr = i.fr, e.level = i.level, e.color = i.color, e.beh = i.beh, e.aoe = i.aoe, e.pspeed = i.pspeed, e.name = i.name;
    });
  }
  function Q() {
    w.ready && (f.ensure(), f.startMusic(), n.runActive = !0, n.paused = !1, n.wave = 0, n.baseHP = h.baseHP, n.score = { kills: 0, wave: 0, base: 0 }, n.survival = 0, n.kills = 0, n.enemies = [], n.projectiles = [], n.beams = [], n.particles = [], n.popups = [], n.focus = null, re(), L("game"), z(), R(), ae());
  }
  function $() {
    if (n.screen === "over") return;
    n.runActive = !1, f.over();
    const e = Z();
    w.best = Math.max(w.best, e), D.gameOver({ score: e, wave: n.wave, kills: n.kills }), L("over"), p("ovScore").textContent = e.toLocaleString(), p("ovWave").textContent = n.wave, p("ovKills").textContent = n.kills, p("ovBest").textContent = w.best.toLocaleString(), p("bdKills").textContent = n.score.kills.toLocaleString(), p("bdWave").textContent = n.score.wave.toLocaleString(), p("bdSurv").textContent = (Math.floor(n.survival) * h.scoring.survPerSec).toLocaleString(), p("bdBase").textContent = n.score.base.toLocaleString(), Ee(e);
  }
  const ze = [
    { name: "NovaStrike", score: 18450 },
    { name: "PixelKnight", score: 14120 },
    { name: "QueenBee", score: 11280 },
    { name: "TowerLord", score: 9340 },
    { name: "M3ga", score: 7110 },
    { name: "sunny_dev", score: 5230 },
    { name: "Glitch", score: 3980 },
    { name: "rook", score: 2150 }
  ];
  async function Ee(e) {
    let i = null;
    if (E.getLeaderboard)
      try {
        i = await Promise.resolve(E.getLeaderboard({ score: e }));
      } catch {
        i = null;
      }
    if (H) return;
    Array.isArray(i) || (i = ze.map((l) => ({ name: l.name, score: l.score }))), i = i.map((l) => ({ name: l && l.name || "—", score: Math.floor(l && l.score || 0), you: !!(l && l.you) })), i.some((l) => l.you) || i.push({ name: w.user && w.user.name || "You", score: w.best, you: !0 }), i.sort((l, a) => a.score - l.score);
    const s = i.slice(0, 8), r = p("leaderboard");
    r && (r.innerHTML = "", s.forEach((l, a) => {
      const o = document.createElement("div");
      o.className = "lb-row" + (l.you ? " you" : ""), o.innerHTML = '<span class="lb-rank">' + (a + 1) + '</span><span class="lb-name">' + fe(l.name) + '</span><span class="lb-score">' + l.score.toLocaleString() + "</span>", r.appendChild(o);
    }));
  }
  function de() {
    const e = p("weaponList");
    e.innerHTML = "", h.weapons.forEach((i) => {
      const s = w.level[i.id] || 1, r = O(i.id), l = !!i.free, a = { single: "Single target", pierce: "Pierces line", aoe: "Area splash", aoe_pierce: "Splash + pierce" }[i.beh], o = l ? "∞ free · always on" : "30s · activate for " + i.price.toLocaleString(), d = document.createElement("div");
      d.className = "weapon-card" + (l ? " equipped" : ""), d.innerHTML = '<div class="wc-head"><span class="wc-dot" style="background:' + i.color + '"></span><span class="wc-name">' + i.name + '</span><span class="wc-lv">Lv ' + s + '</span></div><div class="wc-stats"><span>DMG <b>' + r.dmg.toFixed(0) + "</b></span><span>RATE <b>" + r.fr.toFixed(2) + "</b></span><span>DPS <b>" + (r.dmg * r.fr).toFixed(0) + '</b></span></div><div class="wc-note">' + a + " · " + o + '</div><div class="wc-actions"></div>';
      const c = d.querySelector(".wc-actions");
      if (s < 5) {
        const u = h.upgrades[s].cost, b = document.createElement("button");
        b.className = "btn small primary";
        const k = "Upgrade → L" + (s + 1) + " · " + u.toLocaleString();
        b.textContent = k, b.onclick = () => {
          b.disabled || (b.disabled = !0, b.textContent = "…", D.spend(
            "upgrade",
            i.id,
            u,
            () => {
              w.level[i.id] = s + 1, f.buy(), le(), de();
            },
            () => {
              b.disabled = !1, b.textContent = k, f.blip(150, 0.12, "square", 0.04);
            }
          ));
        }, c.appendChild(b);
      } else {
        const u = document.createElement("span");
        u.className = "maxed", u.textContent = "MAX LEVEL", c.appendChild(u);
      }
      e.appendChild(d);
    });
  }
  function He(e) {
    const i = M.getBoundingClientRect(), s = (e.touches ? e.touches[0].clientX : e.clientX) - i.left, r = (e.touches ? e.touches[0].clientY : e.clientY) - i.top;
    return { x: s, y: r };
  }
  function Be(e) {
    if (!e.permanent) {
      if (e.active) {
        e.active = !1, f.click(), R();
        return;
      }
      if (e.paid) {
        e.active = !0, f.click(), R();
        return;
      }
      e.spendPending || (e.spendPending = !0, D.spend(
        "activate",
        e.id,
        e.price,
        () => {
          e.spendPending = !1, e.active = !0, e.paid = !0, f.buy(), R();
        },
        () => {
          e.spendPending = !1, f.blip(150, 0.12, "square", 0.04);
        }
      ));
    }
  }
  function ce(e) {
    if (n.screen !== "game" || n.paused) return;
    e.preventDefault();
    const i = He(e), s = n.turrets.length;
    for (const a of n.turrets) {
      const o = X(a.slot, s);
      if (!a.permanent && P(i.x, i.y, o.auto.x, o.auto.y) <= ee) {
        a.autoRenew = !a.autoRenew, f.click();
        return;
      }
      const d = P(i.x, i.y, o.pwr.x, o.pwr.y) <= ee, c = i.x >= o.x && i.x <= o.x + o.w && i.y >= o.y && i.y <= o.y + o.h;
      if (d || c) {
        Be(a);
        return;
      }
    }
    let r = null, l = 9999;
    for (const a of n.enemies) {
      const o = P(i.x, i.y, a.x, a.y);
      o <= a.r + 12 && o < l && (l = o, r = a);
    }
    n.focus = r;
  }
  M.addEventListener("mousedown", ce), M.addEventListener("touchstart", ce, { passive: !1 }), p("btnPlay").onclick = () => {
    f.ensure(), f.click(), Q();
  }, p("btnHow").onclick = () => {
    p("howModal").classList.add("open"), f.click();
  }, p("howClose").onclick = () => {
    p("howModal").classList.remove("open"), f.click();
  }, p("btnDeploy").onclick = () => {
    f.click(), V === "mid" ? Ce() : Q();
  }, p("btnShopBack").onclick = () => {
    f.click(), V === "mid" ? $() : L("menu");
  }, p("btnArmory").onclick = () => se("mid"), p("btnAgain").onclick = () => {
    f.click(), Q();
  }, p("btnToShop").onclick = () => se("pre"), p("btnToMenu").onclick = () => {
    f.click(), L("menu");
  }, p("btnPause").onclick = () => {
    n.paused = !n.paused, p("btnPause").textContent = n.paused ? "▶" : "II", f.click();
  }, p("btnSound").onclick = () => {
    f.on = !f.on, p("btnSound").textContent = f.on ? "🔊" : "🔇", f.on && f.ensure();
  }, p("btnQuit").onclick = () => {
    f.click(), $();
  };
  function pe(e) {
    n.screen === "game" && (e.key === "p" || e.key === "P" || e.key === "Escape") && p("btnPause").click();
  }
  window.addEventListener("keydown", pe);
  function Re() {
    const e = E.player || {};
    w.user = { id: e.id != null ? e.id : null, name: e.name || "Player" }, w.ready = !0;
    const i = p("userBadge");
    i && (i.textContent = w.user.name), L("menu");
  }
  function Ie() {
    if (!H) {
      H = !0, Y && cancelAnimationFrame(Y), f.musicTimer && (clearInterval(f.musicTimer), f.musicTimer = null);
      try {
        f.ctx && f.ctx.close();
      } catch {
      }
      window.removeEventListener("resize", z), window.removeEventListener("keydown", pe), G.innerHTML = "";
    }
  }
  return Re(), z(), Y = requestAnimationFrame(oe), { destroy: Ie };
}
function Fe(A, y) {
  if (!A || typeof A.appendChild != "function")
    throw new Error("ShopDefense.mount: first argument must be a DOM element");
  return (!y || typeof y.onSpend != "function") && console.warn("ShopDefense.mount: config.onSpend is missing — purchases will be declined"), qe(A, y || {});
}
typeof window < "u" && (window.ShopDefense = window.ShopDefense || { mount: Fe });
export {
  Fe as mount
};
