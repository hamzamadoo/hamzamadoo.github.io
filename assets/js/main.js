/* ==========================================================================
   MAIN — renders the page from window.SITE and wires up interactions.
   ========================================================================== */
(function () {
  const S = window.SITE, P = S.profile, HM = window.HM;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (markup) => { const t = document.createElement("template"); t.innerHTML = markup.trim(); return t.content.firstElementChild; };
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- simple text bindings: <span data-bind="name"> ---------- */
  function bindText() {
    $$("[data-bind]").forEach(n => { n.textContent = P[n.dataset.bind] ?? ""; });
    $("#year").textContent = new Date().getFullYear();
  }

  /* ---------- links ---------- */
  function links() {
    return `
      <a class="btn" href="mailto:${P.email}">✉ EMAIL</a>
      <a class="btn" href="${P.linkedin}" target="_blank" rel="noopener noreferrer">in LINKEDIN</a>`;
  }
  function renderLinks() {
    $("#hero-links").innerHTML = links();
    $("#contact-links").innerHTML = links() + `<span class="mono">${P.email}</span>`;
    if (P.openToWork) {
      const b = $("#open-banner");
      b.hidden = false;
      b.innerHTML = `● ${P.openToWorkText}<br><small>${P.workAuth}</small>`;
    }
  }

  /* ---------- boot terminal typewriter ---------- */
  function initBoot() {
    const box = $("#boot .typed"), dots = $("#boot .dots");
    const lines = P.bootLines;
    let line = 0, i = 0, timer;
    const drawDots = () => dots.innerHTML = lines.map((_, k) => `<i class="${k === line ? "on" : ""}"></i>`).join("");
    function type() {
      const text = lines[line];
      if (reduceMotion) { box.textContent = text; timer = setTimeout(next, 3000); return; }
      if (i <= text.length) { box.textContent = text.slice(0, i++); timer = setTimeout(type, 34); }
      else timer = setTimeout(next, 2200);
    }
    function next() { line = (line + 1) % lines.length; i = 0; drawDots(); type(); }
    $("#boot").addEventListener("click", () => { clearTimeout(timer); next(); });
    drawDots(); type();
  }

  /* ---------- status bar ---------- */
  function initStatusBar() {
    const clock = $("#clock");
    const tick = () => { const d = new Date(); clock.textContent = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };
    tick(); setInterval(tick, 20000);

    if (HM.store.get("theme", "night") === "day") document.documentElement.dataset.theme = "day";
    $("#theme-btn").addEventListener("click", () => {
      const day = document.documentElement.dataset.theme !== "day";
      if (day) document.documentElement.dataset.theme = "day"; else delete document.documentElement.dataset.theme;
      HM.store.set("theme", day ? "day" : "night");
      HM.toast(day ? "☀ DAY MODE" : "☾ NIGHT MODE");
      HM.unlock("night");
    });
    $("#sound-btn").addEventListener("click", () => {
      HM.setSound(!HM.isSoundOn());
      HM.beep(990, 70);
    });
  }

  /* ---------- about ---------- */
  function renderAbout() {
    $("#about-body").innerHTML = P.about.map(p => `<p>${p}</p>`).join("");
    $("#side-quests").innerHTML = P.sideQuests.map(q => `<span class="tag">${q}</span>`).join("");
  }

  /* ---------- skill cards ---------- */
  function renderSkills() {
    const grid = $("#cards");
    S.skills.forEach((s, idx) => {
      const card = el(`
        <button class="card" data-type="${s.type}" style="--d:${idx * 40}ms" aria-label="${s.name}, ${s.type}. Flip for details.">
          <span class="card-inner">
            <span class="face front">
              <span class="card-type">${s.type}</span>
              <span class="card-icon">${s.icon}</span>
              <span class="card-name">${s.name}</span>
              <span class="card-hint">▸ flip</span>
            </span>
            <span class="face back">
              <span class="card-name">${s.name}</span>
              <span class="card-evidence">${s.evidence}</span>
              <span class="card-hint">◂ back</span>
            </span>
          </span>
        </button>`);
      card.addEventListener("click", () => { card.classList.toggle("flipped"); HM.beep(720, 40); HM.unlock("flip"); });
      grid.appendChild(card);
    });

    const types = ["All", ...new Set(S.skills.map(s => s.type))];
    const row = $("#filters");
    row.innerHTML = types.map((t, k) => `<button class="filter ${k ? "" : "active"}" data-type="${t}">${t}</button>`).join("");
    row.addEventListener("click", (e) => {
      const b = e.target.closest(".filter"); if (!b) return;
      $$(".filter", row).forEach(f => f.classList.toggle("active", f === b));
      $$(".card", grid).forEach(c => { c.hidden = !(b.dataset.type === "All" || c.dataset.type === b.dataset.type); });
    });

    $("#toolkit").innerHTML = S.toolkit.map(t => `<span class="tag">${t}</span>`).join("");
  }

  /* ---------- timeline entries ---------- */
  function renderTimeline(target, items) {
    const root = $(target);
    items.forEach(m => root.appendChild(el(`
      <article class="entry reveal ${m.status === "active" ? "active" : ""}">
        <span class="node" aria-hidden="true"></span>
        <header>
          <h3>${m.title}</h3>
          <div class="meta"><span>${m.org}</span><span class="period">${m.period}</span>${m.status === "active" ? '<span class="live">● ACTIVE</span>' : ""}</div>
        </header>
        ${m.tags ? `<div class="tags">${m.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>` : ""}
        ${m.points ? `<ul>${m.points.map(p => `<li>${p}</li>`).join("")}</ul>` : ""}
        ${m.loot ? `<div class="loot">LOOT ▸ ${m.loot}</div>` : ""}
      </article>`)));
  }

  function renderTrophies() {
    $("#trophy-list").innerHTML = S.trophies.map(t => `
      <div class="trophy reveal"><span class="tr-ic">${t.icon}</span>
        <div><div class="tr-title">${t.title}</div><div class="tr-meta">${t.org} · ${t.year}</div></div></div>`).join("");
  }

  function renderLanguages() {
    $("#language-list").innerHTML = S.languages.map(l => `
      <div class="lang">
        <span class="lang-name">${l.name}</span>
        <span class="meter" role="img" aria-label="${l.name}: ${l.level}"><span style="--w:${l.fill}%"></span></span>
        <span class="lang-level">${l.level}</span>
      </div>`).join("");
  }

  function renderBadges() {
    $("#badge-list").innerHTML = S.badges.map(b => {
      const got = HM.hasBadge(b.id);
      return `<div class="badge ${got ? "got" : ""}"><span class="b-ic">${got ? b.icon : "?"}</span>
        <div><div class="b-title">${got ? b.title : "LOCKED"}</div><div class="b-hint">${b.hint}</div></div></div>`;
    }).join("");
  }

  /* ---------- scroll reveal + tracking ---------- */
  function initObservers() {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    $$(".reveal, .card, .meter").forEach(n => io.observe(n));

    const aboutIo = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { HM.unlock("lore"); aboutIo.disconnect(); }
    }, { threshold: 0.6 });
    aboutIo.observe($("#about"));

    const seen = new Set(), tiles = $$(".tile");
    tiles.forEach(t => ["mouseenter", "focus", "touchstart"].forEach(ev =>
      t.addEventListener(ev, () => { seen.add(t.dataset.id); if (seen.size === tiles.length) HM.unlock("explorer"); }, { passive: true })));
  }

  /* ---------- background: retro horizon grid on a canvas ---------- */
  function initHorizon() {
    const c = $("#horizon"), g = c.getContext("2d");
    let w, h, t = 0, stars = [];
    function size() {
      w = c.width = innerWidth; h = c.height = innerHeight;
      stars = Array.from({ length: 90 }, () => ({ x: Math.random() * w, y: Math.random() * h * 0.6, s: Math.random() < 0.2 ? 2 : 1, p: Math.random() * 6 }));
    }
    function draw() {
      const day = document.documentElement.dataset.theme === "day";
      const css = getComputedStyle(document.documentElement);
      g.clearRect(0, 0, w, h);
      const horizon = h * 0.68;

      if (!day) stars.forEach(s => {
        g.globalAlpha = 0.35 + 0.35 * Math.sin(t / 40 + s.p);
        g.fillStyle = "#e8f0ff"; g.fillRect(s.x | 0, s.y | 0, s.s, s.s);
      });
      g.globalAlpha = 1;

      // sun / moon: banded pixel disc
      const r = Math.min(w, h) * 0.13, cx = w * 0.78, cy = horizon - r * 0.35;
      g.fillStyle = css.getPropertyValue("--sun").trim();
      for (let y = -r; y < r; y += 4) {
        if (y > 0 && ((y / 4) | 0) % 3 === 0) continue;
        const half = Math.sqrt(r * r - y * y);
        if (cy + y < horizon) g.fillRect(cx - half, cy + y, half * 2, 3);
      }

      // ground grid with perspective
      g.strokeStyle = css.getPropertyValue("--grid").trim();
      g.lineWidth = 1;
      g.beginPath(); g.moveTo(0, horizon); g.lineTo(w, horizon); g.stroke();
      const speed = (t % 40) / 40;
      for (let k = 0; k < 14; k++) {
        const z = (k + speed) / 14;
        const y = horizon + (h - horizon) * z * z;
        g.globalAlpha = 0.25 + z * 0.6;
        g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
      }
      g.globalAlpha = 0.5;
      for (let k = -16; k <= 16; k++) {
        g.beginPath(); g.moveTo(w / 2 + k * 18, horizon); g.lineTo(w / 2 + k * w * 0.16, h); g.stroke();
      }
      g.globalAlpha = 1;
    }
    function loop() {
      if (!document.body.classList.contains("no-motion")) t++;
      draw();
      if (!reduceMotion) requestAnimationFrame(loop);
    }
    size(); addEventListener("resize", () => { size(); if (reduceMotion) draw(); });
    loop();
  }

  /* ---------- init ---------- */
  function init() {
    bindText();
    renderLinks();
    initStatusBar();
    initBoot();
    renderAbout();
    renderSkills();
    renderTimeline("#mission-list", S.missions);
    renderTimeline("#academy-list", S.academy);
    renderTrophies();
    renderLanguages();
    renderBadges();
    initObservers();
    initHorizon();
    HM.initExtras();
    HM.unlock("boot", { silent: true });
    renderBadges();
    document.addEventListener("badge-unlocked", renderBadges);
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
