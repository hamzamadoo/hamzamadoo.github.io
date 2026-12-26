/* ==========================================================================
   EXTRAS — badges, toasts, synth beeps, console, developer mode, word trigger.
   Exposes window.HM for main.js.
   ========================================================================== */
(function () {
  const S = window.SITE;
  const KEY = S.storageKey;

  /* ---------- storage ---------- */
  const store = {
    get(k, fallback) {
      try { const v = localStorage.getItem(KEY + "." + k); return v === null ? fallback : JSON.parse(v); }
      catch (_) { return fallback; }
    },
    set(k, v) { try { localStorage.setItem(KEY + "." + k, JSON.stringify(v)); } catch (_) {} }
  };

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg) {
    document.querySelectorAll(".toast").forEach(t => t.remove());
    clearTimeout(toastTimer);
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    document.body.appendChild(el);
    toastTimer = setTimeout(() => el.remove(), 2800);
  }

  /* ---------- synth beeps (generated with WebAudio, no audio files) ---------- */
  let soundOn = store.get("sound", false);
  let ctx;
  function beep(freq = 660, ms = 80, type = "square") {
    if (!soundOn) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.06, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ms / 1000);
      o.connect(g).connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + ms / 1000);
    } catch (_) {}
  }
  function jingle() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, 90), i * 90)); }
  function setSound(on) {
    soundOn = on;
    store.set("sound", on);
    const b = document.getElementById("sound-btn");
    if (b) { b.textContent = on ? "♪ ON" : "♪ OFF"; b.setAttribute("aria-pressed", String(on)); }
  }

  /* ---------- badges ---------- */
  let unlocked = new Set(store.get("badges", []));
  function hasBadge(id) { return unlocked.has(id); }
  function unlock(id, { silent = false } = {}) {
    if (unlocked.has(id)) return;
    unlocked.add(id);
    store.set("badges", [...unlocked]);
    const meta = S.badges.find(b => b.id === id);
    if (meta && !silent) { toast("★ BADGE: " + meta.title); jingle(); }
    document.dispatchEvent(new CustomEvent("badge-unlocked", { detail: id }));
  }

  /* ---------- particle burst ---------- */
  function burst(x, y, n = 14) {
    const glyphs = ["▪", "◆", "●", "▲", "✚"];
    const colors = ["#34e0a1", "#ffb347", "#7aa2ff", "#ff6b8b", "#e8f0ff"];
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span");
      p.className = "particle";
      p.textContent = glyphs[i % glyphs.length];
      p.style.left = x + "px";
      p.style.top = y + "px";
      p.style.color = colors[i % colors.length];
      document.body.appendChild(p);
      const a = (Math.PI * 2 * i) / n + Math.random() * 0.4;
      const d = 60 + Math.random() * 90;
      requestAnimationFrame(() => {
        p.style.transform = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px) scale(0.4)`;
        p.style.opacity = "0";
      });
      setTimeout(() => p.remove(), 900);
    }
  }

  /* ---------- developer mode: tap the initials badge 7 times ---------- */
  function initDevMode() {
    const chip = document.getElementById("chip-badge");
    const section = document.getElementById("devmode");
    if (!chip || !section) return;
    let taps = 0, resetTimer;
    if (hasBadge("devmode")) section.hidden = false;

    chip.addEventListener("click", (e) => {
      const r = chip.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 8);
      beep(440 + taps * 60, 60);
      if (hasBadge("devmode")) { toast("No need, you are already a developer."); return; }
      taps++;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => { taps = 0; }, 2500);
      const left = 7 - taps;
      if (left > 0 && left <= 4) toast(`You are now ${left} step${left > 1 ? "s" : ""} away from being a developer.`);
      if (left === 0) {
        section.hidden = false;
        unlock("devmode");
        toast("You are now a developer!");
        setTimeout(() => section.scrollIntoView({ behavior: "smooth" }), 400);
      }
    });

    document.getElementById("dev-bounds")?.addEventListener("change", e =>
      document.body.classList.toggle("show-bounds", e.target.checked));
    document.getElementById("dev-motion")?.addEventListener("change", e =>
      document.body.classList.toggle("no-motion", e.target.checked));
  }

  /* ---------- word trigger: type "compose" (or "kotlin") anywhere ---------- */
  function initWordTrigger() {
    const words = ["compose", "kotlin"];
    let buf = "";
    document.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
      if (e.key.length !== 1) return;
      buf = (buf + e.key.toLowerCase()).slice(-12);
      const hit = words.find(w => buf.endsWith(w));
      if (!hit) return;
      buf = "";
      for (let i = 0; i < 6; i++) {
        setTimeout(() => burst(Math.random() * innerWidth, Math.random() * innerHeight * 0.7, 12), i * 120);
      }
      document.body.classList.add("recompose");
      setTimeout(() => document.body.classList.remove("recompose"), 700);
      toast(hit === "compose" ? "♻ Recomposition triggered" : "◆ fun main() = println(\"hi\")");
      unlock("recompose");
    });
  }

  /* ---------- console: press "/" ---------- */
  function initConsole() {
    let box = null;
    const P = S.profile;
    const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    const commands = {
      help:     () => "help · about · skills · missions · academy · contact · whoami · theme · sound · badges · clear · exit",
      about:    () => (go("about"), "→ about"),
      skills:   () => (go("skills"), "→ skills"),
      missions: () => (go("missions"), "→ missions"),
      academy:  () => (go("academy"), "→ academy"),
      contact:  () => `✉ ${P.email} · in ${P.linkedin.replace(/^https?:\/\/(www\.)?/, "")}`,
      whoami:   () => `${P.name} — ${P.role} — ${P.base}`,
      theme:    () => (document.getElementById("theme-btn")?.click(), "theme toggled"),
      sound:    () => (setSound(!soundOn), "beeps " + (soundOn ? "on" : "off")),
      badges:   () => S.badges.map(b => `${hasBadge(b.id) ? "✔" : "·"} ${b.title}`).join("<br>"),
      sudo:     () => "Permission denied. Nice try.",
      clear:    () => "",
      exit:     () => (close(), "")
    };

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !box && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        open();
      }
    });

    function open() {
      unlock("console");
      box = document.createElement("div");
      box.className = "console";
      box.innerHTML = `
        <div class="console-head">HM-OS SHELL <button class="console-x" aria-label="Close">×</button></div>
        <div class="console-out">Type <b>help</b>. Esc to close.</div>
        <label class="console-line"><span>$</span><input autocomplete="off" spellcheck="false" aria-label="Console input"></label>`;
      document.body.appendChild(box);
      const input = box.querySelector("input");
      const out = box.querySelector(".console-out");
      box.querySelector(".console-x").addEventListener("click", close);
      input.focus();
      input.addEventListener("keydown", (e) => {
        if (e.key === "Escape") return close();
        if (e.key !== "Enter") return;
        const cmd = input.value.trim().toLowerCase();
        input.value = "";
        if (!cmd) return;
        beep(880, 40);
        const fn = commands[cmd];
        const res = fn ? fn() : `unknown command: <span class="err">${cmd.replace(/[<>&]/g, "")}</span> — try <b>help</b>`;
        if (box) out.innerHTML = res;
      });
    }
    function close() { box?.remove(); box = null; }
  }

  window.HM = { toast, beep, setSound, isSoundOn: () => soundOn, unlock, hasBadge, burst, store,
    initExtras() { initDevMode(); initWordTrigger(); initConsole(); setSound(soundOn); } };
})();
