/**
 * Ayushi & Aman — Wedding Invitation (streamlined, zero duplication)
 * Flow: 3D Doors + Seal -> Parting Silk Curtains -> Personalized Couple Video
 *       -> Blessing Hero -> Families -> Auto-Reveal Date & Countdown
 *       -> Diya Timeline -> Venue -> Call-Only Contact -> Closing
 */
(function () {
  "use strict";

  const CFG = window.INVITE_CONFIG || {};
  const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const card = $("#card");
  const cover = $("#cover");
  const seal = $("#seal");
  const muteBtn = $("#mute");
  const revealSec = $("#reveal");
  const veilCanvas = $("#veilCanvas");
  const skipOpenBtn = $("#skipOpenBtn");
  const coupleVideo = $("#coupleVideo");
  const coupleVideo2 = $("#coupleVideo2");
  const vidDots = $$(".vid-dot");
  const closingVideo = $("#closingVideo");
  const keepsakeEl = $("#keepsake");
  const keepsakeReplay = $("#keepsakeReplay");
  const bgMusic = $("#bgMusic");
  const dock = $("#dock");
  const progressBar = $("#progressBar");

  // ------------------------------------------------------------------
  // 1. STATIC THEME LOCK (deep wine & antique gold)
  // ------------------------------------------------------------------
  document.documentElement.setAttribute("data-theme", "rani");

  // ------------------------------------------------------------------
  // 2. SCALLOP DIVIDERS & 21-PLEAT SILK HAND FANS
  // ------------------------------------------------------------------
  (function buildScallops() {
    let p = "M0 0H400V8";
    const n = 20;
    const w = 400 / n;
    for (let i = n; i > 0; i--) {
      const x = i * w;
      p += `Q${x - w / 2} 24 ${x - w} 8`;
    }
    p += "Z";
    $$(".scallop").forEach((s) => { s.innerHTML = `<path d="${p}"/>`; });
  })();

  (function buildSilkFans() {
    $$(".fan-pleats").forEach((wrap) => {
      let html = "";
      for (let n = -10; n <= 10; n++) {
        const turn = (n * 7.8).toFixed(2);
        const delay = Math.abs(n) * 26;
        html += `<i style="--turn:${turn}deg;--d:${delay}ms"><b></b></i>`;
      }
      wrap.innerHTML = html;
    });
  })();

  // Populate lightweight per-chapter floating gold motes & rose flakes
  (function buildSectionMotes() {
    if (RM) return;
    $$(".sec-motes").forEach((box, sIdx) => {
      const count = box.closest(".celeb-sec") ? 14 : 8;
      let html = "";
      for (let i = 0; i < count; i++) {
        const isFlake = i % 2 === 0;
        const side = i % 2 === 0 ? (2 + ((i * 7 + sIdx * 5) % 14)) : (84 + ((i * 9 + sIdx * 3) % 13));
        const y = 8 + ((i * 19 + sIdx * 13) % 82);
        const sz = isFlake ? (7 + (i % 5)) : (5 + (i % 4));
        const dur = (8.5 + (i % 5) * 1.4).toFixed(1);
        const del = (-((i * 1.7 + sIdx * 2.1) % 9)).toFixed(1);
        html += `<i class="${isFlake ? "sec-flake" : "sec-mote"}" style="--x:${side}%;--y:${y}%;--sz:${sz}px;--dur:${dur}s;--del:${del}s"></i>`;
      }
      box.innerHTML = html;
    });
  })();

  // Pause/resume ambient chapter animations cleanly based on visibility
  if ("IntersectionObserver" in window && !RM) {
    const secVisObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          en.target.classList.toggle("inview", en.isIntersecting);
        });
      },
      { root: card, threshold: 0.05 }
    );
    $$(".sec").forEach((sec) => secVisObs.observe(sec));
  } else {
    $$(".sec").forEach((sec) => sec.classList.add("inview"));
  }

  // ------------------------------------------------------------------
  // 3. TOAST
  // ------------------------------------------------------------------
  const toastEl = $("#toast");
  let toastT = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("on"), 2200);
  }

  // ------------------------------------------------------------------
  // 4. SPARKS & PETALS CANVAS (bursts on seal open & date auto-reveal)
  // ------------------------------------------------------------------
  const pc = $("#petals");
  const px = pc.getContext("2d");
  const PCOL = ["#f28c28", "#f6b21a", "#ffcf3f", "#e8590c", "#d6336c", "#f3c3d4", "#e9c46a"];
  let P = [];
  let raf = 0;

  function sizePetals() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const app = $("#app");
    pc.width = Math.floor(app.clientWidth * dpr);
    pc.height = Math.floor(app.clientHeight * dpr);
    px.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  sizePetals();
  window.addEventListener("resize", sizePetals, { passive: true });

  function sparks(x, y, n = 90) {
    if (RM) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283;
      const sp = 2 + Math.random() * 9.5;
      P.push({
        k: 1, x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 1.5,
        life: 0,
        ttl: 44 + Math.random() * 52,
        s: 1.5 + Math.random() * 3,
        c: Math.random() < 0.65 ? "255,206,110" : "255,247,220"
      });
    }
    P = P.slice(-300);
    if (!raf) raf = requestAnimationFrame(tickPetals);
  }

  function burst(x, y, n = 44) {
    if (RM) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283;
      const sp = 1.8 + Math.random() * 5.2;
      P.push({
        k: 0, x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 2.6,
        r: Math.random() * 6.28,
        vr: (Math.random() - 0.5) * 0.16,
        s: 4 + Math.random() * 4.5,
        c: PCOL[Math.floor(Math.random() * PCOL.length)],
        life: 0,
        ttl: 90 + Math.random() * 50
      });
    }
    P = P.slice(-240);
    if (!raf) raf = requestAnimationFrame(tickPetals);
  }

  function tickPetals() {
    const app = $("#app");
    const W = app.clientWidth;
    const H = app.clientHeight;
    px.clearRect(0, 0, W, H);
    const next = [];
    for (const p of P) {
      p.life++;
      if (p.life >= p.ttl) continue;
      p.x += p.vx;
      p.y += p.vy;
      const a = Math.max(0, 1 - p.life / p.ttl);
      if (p.k === 1) {
        p.vx *= 0.96;
        p.vy = p.vy * 0.96 + 0.08;
        px.fillStyle = `rgba(${p.c},${a.toFixed(3)})`;
        px.beginPath();
        px.arc(p.x, p.y, p.s * (0.4 + 0.6 * a), 0, Math.PI * 2);
        px.fill();
      } else {
        p.vy += 0.085;
        p.vx *= 0.99;
        p.r += p.vr;
        px.save();
        px.globalAlpha = a;
        px.translate(p.x, p.y);
        px.rotate(p.r);
        px.fillStyle = p.c;
        px.beginPath();
        px.ellipse(0, 0, p.s, p.s * 0.56, 0, 0, Math.PI * 2);
        px.fill();
        px.restore();
      }
      next.push(p);
    }
    P = next;
    if (P.length) {
      raf = requestAnimationFrame(tickPetals);
    } else {
      raf = 0;
      px.clearRect(0, 0, W, H);
    }
  }

  // ------------------------------------------------------------------
  // 5. BACKGROUND SONG MUTE TOGGLE (videos stay muted to avoid clash)
  // ------------------------------------------------------------------
  if (bgMusic) bgMusic.volume = 0.55;
  const heroVideos = [coupleVideo, coupleVideo2].filter(Boolean);
  heroVideos.forEach((v) => { v.muted = true; });
  if (closingVideo) closingVideo.muted = true;

  let activeVidIdx = 0;
  let heroInView = true;
  let heroV2Loaded = false;

  function ensureHeroV2Loaded() {
    if (heroV2Loaded || !coupleVideo2) return;
    heroV2Loaded = true;
    const ds = coupleVideo2.getAttribute("data-src");
    if (ds && !coupleVideo2.src) {
      coupleVideo2.src = ds;
      coupleVideo2.load();
    }
  }

  function showHeroVideo(idx) {
    if (!heroVideos.length) return;
    const nextIdx = (idx + heroVideos.length) % heroVideos.length;
    if (nextIdx === 1) ensureHeroV2Loaded();
    activeVidIdx = nextIdx;
    heroVideos.forEach((v, i) => {
      const isActive = i === nextIdx;
      v.classList.toggle("active", isActive);
      if (isActive) {
        v.muted = true;
        v.currentTime = 0;
        if (opened && heroInView && !document.hidden && !RM) {
          v.play().catch(() => {});
        }
      } else {
        setTimeout(() => {
          if (activeVidIdx !== i) v.pause();
        }, 1000);
      }
    });
    vidDots.forEach((d, i) => {
      const isActive = i === nextIdx;
      d.classList.toggle("active", isActive);
      d.setAttribute("aria-selected", isActive ? "true" : "false");
    });
  }

  heroVideos.forEach((v, i) => {
    v.addEventListener("ended", () => {
      if (i === activeVidIdx && opened && heroInView && !RM) {
        showHeroVideo(i + 1);
      }
    });
  });

  vidDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.idx);
      if (!Number.isNaN(idx)) showHeroVideo(idx);
    });
  });

  let muted = false;
  function setMute(m) {
    muted = m;
    if (bgMusic) bgMusic.muted = m;
    muteBtn.setAttribute("aria-label", m ? "Unmute sound" : "Mute sound");
    muteBtn.innerHTML = m
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
  }

  function startMusic() {
    if (!bgMusic || muted) return;
    bgMusic.muted = false;
    const p = bgMusic.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        setMute(true);
      });
    }
  }

  muteBtn.addEventListener("click", () => {
    setMute(!muted);
    if (!muted && bgMusic && bgMusic.paused) {
      startMusic();
    }
  });

  // Pause audio & videos when tab is hidden
  document.addEventListener("visibilitychange", () => {
    if (!opened) return;
    if (document.hidden) {
      if (bgMusic) bgMusic.pause();
      heroVideos.forEach((v) => v.pause());
      if (closingVideo) closingVideo.pause();
    } else {
      if (bgMusic && !muted) bgMusic.play().catch(() => {});
      const cur = heroVideos[activeVidIdx];
      if (cur && heroInView && !RM) cur.play().catch(() => {});
    }
  });

  // Pause hero video rotation when scrolled out of view (battery + smoothness)
  if ("IntersectionObserver" in window && revealSec) {
    const heroObs = new IntersectionObserver(
      (entries) => {
        heroInView = entries.some((e) => e.isIntersecting);
        const cur = heroVideos[activeVidIdx];
        if (!opened || !cur || RM) return;
        if (heroInView && !document.hidden) {
          cur.play().catch(() => {});
        } else {
          heroVideos.forEach((v) => v.pause());
        }
      },
      { root: card, threshold: 0.2 }
    );
    heroObs.observe(revealSec);
  }

  // Lazy-load & play Closing heirloom keepsake video ONCE when scrolled into view
  let closingLoaded = false;
  let closingPlayed = false;

  function loadAndPlayClosing(forceReplay = false) {
    if (!closingVideo || RM) return;
    if (!closingLoaded) {
      closingLoaded = true;
      const ds = closingVideo.getAttribute("data-src");
      if (ds && !closingVideo.src) {
        closingVideo.src = ds;
        closingVideo.load();
      }
    }
    if (closingPlayed && !forceReplay) return;
    closingPlayed = true;
    closingVideo.muted = true;
    closingVideo.currentTime = 0;
    if (keepsakeReplay) keepsakeReplay.hidden = true;
    closingVideo.play().catch(() => {
      if (keepsakeReplay) keepsakeReplay.hidden = false;
    });
  }

  if (closingVideo) {
    closingVideo.addEventListener("ended", () => {
      if (keepsakeReplay) keepsakeReplay.hidden = false;
    });
  }

  if (keepsakeReplay) {
    keepsakeReplay.addEventListener("click", () => loadAndPlayClosing(true));
  }

  if ("IntersectionObserver" in window && keepsakeEl && closingVideo && !RM) {
    const closeObs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          loadAndPlayClosing(false);
          closeObs.disconnect();
        }
      },
      { root: card, threshold: 0.35 }
    );
    closeObs.observe(keepsakeEl);
  }

  // ------------------------------------------------------------------
  // 6. OPENING: PULL-DOWN SATIN RIBBON + CHIMES -> DOORS -> LACE VEIL LIFT
  // ------------------------------------------------------------------
  let opened = false;

  // Soft WebAudio harp/chime arpeggio synchronized with ribbon unwind
  function playOpeningChime() {
    if (RM || muted) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      const master = ctx.createGain();
      master.gain.value = 0.14;
      master.connect(ctx.destination);
      const notes = [
        [0.05, 523.25], [0.32, 659.25], [0.60, 783.99],
        [0.92, 987.77], [1.28, 1046.5], [1.68, 783.99], [2.05, 659.25]
      ];
      const t0 = ctx.currentTime;
      notes.forEach(([dt, freq]) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        env.gain.setValueAtTime(0, t0 + dt);
        env.gain.linearRampToValueAtTime(0.32, t0 + dt + 0.015);
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + 1.6);
        osc.connect(env).connect(master);
        osc.start(t0 + dt);
        osc.stop(t0 + dt + 1.65);
      });
    } catch (_) {
      // Ignore if WebAudio unavailable
    }
  }

  // Sheer canvas-rendered ivory & gold lace dupatta veil lift
  function liftLaceVeil() {
    if (!veilCanvas || RM) {
      if (veilCanvas) veilCanvas.hidden = true;
      return;
    }
    const ctx = veilCanvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = revealSec.clientWidth || 390;
    const H = revealSec.clientHeight || 844;
    veilCanvas.width = Math.floor(W * dpr);
    veilCanvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    veilCanvas.hidden = false;

    const duration = 2050;
    const startT = performance.now();

    function frame(now) {
      const raw = Math.min(1, (now - startT) / duration);
      // Smooth cubic ease-in-out lift
      const lift = raw < 0.12 ? 0 : Math.pow((raw - 0.12) / 0.88, 1.55);
      ctx.clearRect(0, 0, W, H);
      if (raw >= 1) {
        veilCanvas.hidden = true;
        return;
      }

      const hemY = H * (1 - lift * 1.18);
      const alpha = 1 - Math.max(0, (lift - 0.65) / 0.35);

      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);

      // Undulating scalloped hem path
      const scallops = Math.max(7, Math.round(W / 44));
      const sw = W / scallops;
      const wave = (x) => Math.sin(x * 0.025 + now * 0.005) * (7 + lift * 14);

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(W, 0);
      ctx.lineTo(W, hemY + wave(W));
      for (let i = scallops; i > 0; i--) {
        const x1 = i * sw;
        const x0 = (i - 1) * sw;
        const xm = (x0 + x1) * 0.5;
        ctx.quadraticCurveTo(xm, hemY + 20 + wave(xm), x0, hemY + wave(x0));
      }
      ctx.closePath();

      // Translucent ivory-gold organza fill
      const grad = ctx.createLinearGradient(0, 0, 0, Math.max(10, hemY));
      grad.addColorStop(0, "rgba(255, 248, 236, 0.72)");
      grad.addColorStop(0.6, "rgba(250, 238, 214, 0.56)");
      grad.addColorStop(1, "rgba(246, 227, 161, 0.68)");
      ctx.fillStyle = grad;
      ctx.fill();

      // Subtle diamond zari mesh inside veil
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = "rgba(196, 148, 62, 0.22)";
      ctx.lineWidth = 0.8;
      const step = 36;
      for (let x = -H; x < W + H; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + H, H);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x - H, H);
        ctx.stroke();
      }
      // Twinkling gold buti dots
      ctx.fillStyle = "rgba(232, 198, 120, 0.55)";
      for (let y = 24; y < hemY - 12; y += 54) {
        for (let x = 22; x < W - 16; x += 54) {
          const ox = x + ((Math.round(y / 54) % 2) * 27);
          ctx.beginPath();
          ctx.arc(ox, y + wave(ox) * 0.12, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // Fine scalloped pearl border & dangling teardrop pearls
      ctx.strokeStyle = "rgba(200, 150, 60, 0.9)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(W, hemY + wave(W));
      for (let i = scallops; i > 0; i--) {
        const x1 = i * sw;
        const x0 = (i - 1) * sw;
        const xm = (x0 + x1) * 0.5;
        ctx.quadraticCurveTo(xm, hemY + 20 + wave(xm), x0, hemY + wave(x0));
      }
      ctx.stroke();

      for (let i = 0; i < scallops; i++) {
        const xm = (i + 0.5) * sw;
        const py = hemY + 14 + wave(xm);
        ctx.fillStyle = "#fff9ed";
        ctx.beginPath();
        ctx.arc(xm, py, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(184, 132, 44, 0.7)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      ctx.restore();
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  function startCoupleReveal() {
    dock.hidden = false;
    muteBtn.hidden = false;

    if (RM) {
      revealSec.classList.add("rm", "open", "on");
      if (veilCanvas) veilCanvas.hidden = true;
      return;
    }

    revealSec.classList.add("on");
    showHeroVideo(0);
    setTimeout(ensureHeroV2Loaded, 1500);
    liftLaceVeil();
  }

  function openInvitation(instant = false) {
    if (opened) return;
    opened = true;
    cover.classList.remove("dragging");
    if (!instant) playOpeningChime();
    startMusic();

    if (instant || RM) {
      cover.classList.add("break", "open");
      cover.hidden = true;
      startCoupleReveal();
      return;
    }

    const appRect = $("#app").getBoundingClientRect();
    const sRect = seal.getBoundingClientRect();
    sparks(
      sRect.left - appRect.left + sRect.width / 2,
      sRect.top - appRect.top + sRect.height / 2,
      108
    );

    cover.classList.add("break");
    setTimeout(() => {
      cover.classList.add("open");
      startCoupleReveal();
    }, 340);
    setTimeout(() => {
      cover.hidden = true;
    }, 2250);
  }

  // Pull-down spring physics (drag down >= 42px OR tap/Enter/Space)
  let dragStart = null;
  let dragMoved = false;

  seal.addEventListener("pointerdown", (e) => {
    if (opened || e.button > 0) return;
    dragStart = { x: e.clientX, y: e.clientY };
    dragMoved = false;
    cover.classList.add("dragging");
    try { seal.setPointerCapture(e.pointerId); } catch (_) {}
  });

  seal.addEventListener("pointermove", (e) => {
    if (!dragStart || opened) return;
    const dx = Math.max(-28, Math.min(28, (e.clientX - dragStart.x) * 0.45));
    const dy = Math.max(0, Math.min(72, e.clientY - dragStart.y));
    if (dy > 8 || Math.abs(dx) > 8) dragMoved = true;
    seal.style.setProperty("--dx", dx.toFixed(1) + "px");
    seal.style.setProperty("--dy", dy.toFixed(1) + "px");
    if (dy >= 46) {
      dragStart = null;
      openInvitation(false);
    }
  });

  function endDrag() {
    if (!dragStart || opened) return;
    cover.classList.remove("dragging");
    seal.style.setProperty("--dx", "0px");
    seal.style.setProperty("--dy", "0px");
    dragStart = null;
  }

  seal.addEventListener("pointerup", endDrag);
  seal.addEventListener("pointercancel", endDrag);
  seal.addEventListener("click", () => {
    if (!opened) openInvitation(false);
  });

  if (skipOpenBtn) {
    skipOpenBtn.addEventListener("click", () => openInvitation(true));
  }

  // ------------------------------------------------------------------
  // 7. ANIMATED JANUARY 2027 CALENDAR HEART-HOP DATE REVEAL
  // ------------------------------------------------------------------
  const pearlFolio = $("#pearlFolio");
  const pearlDaysEl = $("#pearlDays");
  const pearlHeart = $("#pearlHeart");
  const pearlGridClip = $("#pearlGridClip");
  const countBox = $("#count");
  const TARGET_DAY = 27;
  // Jan 1, 2027 is a Friday -> index 5 in Sun..Sat grid
  const FIRST_OFFSET = 5;
  const DAYS_IN_JAN = 31;
  const dayCells = [];

  if (pearlDaysEl) {
    for (let i = 0; i < FIRST_OFFSET; i++) {
      const blank = document.createElement("span");
      blank.className = "p-day empty";
      pearlDaysEl.appendChild(blank);
    }
    for (let d = 1; d <= DAYS_IN_JAN; d++) {
      const cell = document.createElement("span");
      cell.className = d === TARGET_DAY ? "p-day target" : "p-day";
      cell.textContent = String(d);
      if (d === TARGET_DAY) cell.setAttribute("aria-label", "27, wedding day");
      pearlDaysEl.appendChild(cell);
      dayCells.push(cell);
    }
  }

  let calAnimRAF = 0;
  let calPlayed = false;

  function placeHeartAtCell(cell) {
    if (!cell || !pearlHeart || !pearlGridClip) return;
    const clipRect = pearlGridClip.getBoundingClientRect();
    const cellRect = cell.getBoundingClientRect();
    const x = cellRect.left - clipRect.left + cellRect.width / 2;
    const y = cellRect.top - clipRect.top + cellRect.height / 2;
    pearlHeart.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  }

  function runCalendarReveal(isReplay = false) {
    if (!pearlFolio || !dayCells.length) return;
    if (calAnimRAF) cancelAnimationFrame(calAnimRAF);
    calPlayed = true;
    countBox.classList.add("on");
    const targetCell = dayCells[TARGET_DAY - 1];

    if (RM) {
      pearlFolio.style.setProperty("--cal-phase", "1");
      pearlFolio.style.setProperty("--cal-finish", "1");
      pearlFolio.classList.add("landed");
      targetCell.classList.add("landed");
      pearlHeart.style.opacity = "1";
      placeHeartAtCell(targetCell);
      return;
    }

    pearlFolio.classList.remove("landed");
    targetCell.classList.remove("landed");
    pearlFolio.style.setProperty("--cal-phase", isReplay ? "1" : "0");
    pearlFolio.style.setProperty("--cal-finish", "0");
    pearlHeart.style.opacity = "0";

    // Parabolic heart-hop stops landing on 27
    const pathDays = [1, 5, 9, 13, 18, 22, 29, 25, 27];
    const startDelay = isReplay ? 0 : 120;
    const totalMs = isReplay ? 1750 : 2550;
    const hopStart = isReplay ? 0 : 620;
    const hopDur = totalMs - hopStart;
    const tStart = performance.now();

    function getPt(day) {
      const clipRect = pearlGridClip.getBoundingClientRect();
      const r = dayCells[day - 1].getBoundingClientRect();
      return [r.left - clipRect.left + r.width / 2, r.top - clipRect.top + r.height / 2];
    }

    function step(now) {
      const elapsed = now - tStart;
      if (elapsed >= startDelay && !isReplay) {
        const wipeP = Math.min(1, (elapsed - startDelay) / 680);
        pearlFolio.style.setProperty("--cal-phase", wipeP.toFixed(3));
      }

      if (elapsed >= hopStart) {
        const uAll = Math.min(1, (elapsed - hopStart) / hopDur);
        const segCount = pathDays.length - 1;
        const scaled = uAll * segCount;
        const idx = Math.min(segCount - 1, Math.floor(scaled));
        const u = scaled - idx;
        const easeU = u * u * (3 - 2 * u);
        const [x1, y1] = getPt(pathDays[idx]);
        const [x2, y2] = getPt(pathDays[idx + 1]);
        const arc = -Math.sin(Math.PI * u) * Math.max(14, Math.hypot(x2 - x1, y2 - y1) * 0.24);
        const x = x1 + (x2 - x1) * easeU;
        const y = y1 + (y2 - y1) * easeU + arc;
        pearlHeart.style.opacity = String(Math.min(1, uAll * 6));
        pearlHeart.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;

        if (uAll >= 1) {
          pearlFolio.style.setProperty("--cal-phase", "1");
          pearlFolio.style.setProperty("--cal-finish", "1");
          pearlFolio.classList.add("landed");
          targetCell.classList.add("landed");
          placeHeartAtCell(targetCell);
          calAnimRAF = 0;
          if (!isReplay) {
            const appRect = $("#app").getBoundingClientRect();
            const dRect = pearlFolio.getBoundingClientRect();
            if (dRect.width > 0 && dRect.bottom > appRect.top && dRect.top < appRect.bottom) {
              burst(
                dRect.left - appRect.left + dRect.width / 2,
                dRect.top - appRect.top + dRect.height * 0.46,
                22
              );
            }
          }
          return;
        }
      }
      calAnimRAF = requestAnimationFrame(step);
    }

    calAnimRAF = requestAnimationFrame(step);
  }

  if (pearlFolio) {
    pearlFolio.addEventListener("click", () => runCalendarReveal(true));
    window.addEventListener("resize", () => {
      if (calPlayed && pearlFolio.classList.contains("landed")) {
        placeHeartAtCell(dayCells[TARGET_DAY - 1]);
      }
    }, { passive: true });
  }

  const dateCard = $("#dateCard");
  if (RM || !("IntersectionObserver" in window)) {
    runCalendarReveal(false);
  } else if (dateCard) {
    const dateObs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          dateObs.disconnect();
          setTimeout(() => runCalendarReveal(false), 180);
        }
      },
      { root: card, threshold: 0.3 }
    );
    dateObs.observe(dateCard);
  }

  // ------------------------------------------------------------------
  // 8. LIVE COUNTDOWN (27 Jan 2027, 8:30 PM IST)
  // ------------------------------------------------------------------
  const targetMs = new Date(CFG.eventStartISO || "2027-01-27T20:30:00+05:30").getTime();
  const cD = $("#cD");
  const cH = $("#cH");
  const cM = $("#cM");
  const cS = $("#cS");
  const countCap = $("#countCap");
  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

  function tickCountdown() {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      cD.textContent = "00"; cH.textContent = "00"; cM.textContent = "00"; cS.textContent = "00";
      if (countCap) countCap.textContent = "Celebrating Ayushi & Aman together";
      return;
    }
    const sec = Math.floor(diff / 1000);
    cD.textContent = pad(Math.floor(sec / 86400));
    cH.textContent = pad(Math.floor((sec % 86400) / 3600));
    cM.textContent = pad(Math.floor((sec % 3600) / 60));
    cS.textContent = pad(sec % 60);
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  // ------------------------------------------------------------------
  // 9. GOOGLE CALENDAR + .ICS DOWNLOAD
  // ------------------------------------------------------------------
  function toICSDateUTC(iso) {
    const d = new Date(iso);
    return (
      d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) +
      "T" + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + "Z"
    );
  }
  const calTitle = (CFG.calendar && CFG.calendar.title) || "Wedding of Ayushi & Aman";
  const calDetails = (CFG.calendar && CFG.calendar.details) || "Ayushi & Aman Wedding";
  const calLoc = (CFG.venue && CFG.venue.fullText) ||
    "Seven Seas Banquet & Lawn, B-28, Lawrence Road Industrial Area, Near Britannia Chowk, New Delhi – 110035";
  const sUTC = toICSDateUTC(CFG.eventStartISO || "2027-01-27T20:30:00+05:30");
  const eUTC = toICSDateUTC(CFG.eventEndISO || "2027-01-28T05:30:00+05:30");

  const vCal = $("#vCal");
  if (vCal) {
    const qp = new URLSearchParams({
      action: "TEMPLATE",
      text: calTitle,
      dates: `${sUTC}/${eUTC}`,
      ctz: "Asia/Kolkata",
      location: calLoc,
      details: calDetails
    });
    vCal.href = `https://calendar.google.com/calendar/render?${qp.toString()}`;
  }

  $("#icsBtn").addEventListener("click", () => {
    const esc = (s) =>
      String(s).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0",
      "PRODID:-//Ayushi and Aman//Wedding Invitation//EN",
      "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:ayushi-aman-wedding-${sUTC}@invite`,
      `DTSTAMP:${toICSDateUTC(new Date().toISOString())}`,
      `DTSTART:${sUTC}`, `DTEND:${eUTC}`,
      `SUMMARY:${esc(calTitle)}`,
      `LOCATION:${esc(calLoc)}`,
      `DESCRIPTION:${esc(calDetails)}`,
      "STATUS:CONFIRMED",
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ayushi-aman-wedding.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("Calendar invite downloaded");
  });

  // ------------------------------------------------------------------
  // 10. COPY ADDRESS
  // ------------------------------------------------------------------
  $("#copyAddrBtn").addEventListener("click", async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(calLoc);
      } else {
        const ta = document.createElement("textarea");
        ta.value = calLoc;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      toast("Address copied");
    } catch (_) {
      toast("Please copy manually");
    }
  });

  // ------------------------------------------------------------------
  // 10b. VENUE PHOTO AUTO-FLIPPING GALLERY
  // ------------------------------------------------------------------
  const venueSlider = $("#venueSlider");
  const venueSlides = $$(".v-slide", venueSlider || document);
  const venueDots = $$(".venue-dot", venueSlider || document);
  const venueCap = $("#venueCap");
  const venueLabels = ["Lawn & Pavilion", "Main Entrance"];
  let venueIdx = 0;
  let venueInView = false;
  let venueTimer = null;

  function showVenueSlide(idx) {
    if (!venueSlides.length) return;
    venueIdx = (idx + venueSlides.length) % venueSlides.length;
    venueSlides.forEach((img, i) => img.classList.toggle("active", i === venueIdx));
    venueDots.forEach((dot, i) => {
      const on = i === venueIdx;
      dot.classList.toggle("active", on);
      dot.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (venueCap && venueLabels[venueIdx]) {
      venueCap.textContent = venueLabels[venueIdx];
    }
  }

  function startVenueTimer() {
    if (RM || venueSlides.length < 2 || venueTimer) return;
    venueTimer = setInterval(() => {
      if (venueInView && !document.hidden) {
        showVenueSlide(venueIdx + 1);
      }
    }, 4500);
  }

  function stopVenueTimer() {
    if (venueTimer) {
      clearInterval(venueTimer);
      venueTimer = null;
    }
  }

  venueDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.idx);
      if (!Number.isNaN(idx)) {
        showVenueSlide(idx);
        stopVenueTimer();
        startVenueTimer();
      }
    });
  });

  if (venueSlider && venueSlides.length > 1 && "IntersectionObserver" in window) {
    const vObs = new IntersectionObserver(
      (entries) => {
        venueInView = entries.some((e) => e.isIntersecting);
        if (venueInView) startVenueTimer();
        else stopVenueTimer();
      },
      { root: card, threshold: 0.25 }
    );
    vObs.observe(venueSlider);
  }

  // ------------------------------------------------------------------
  // 11. SCROLL REVEAL, DIYA LIGHTING, PROGRESS BAR & AUTO-HIDING DOCK
  // ------------------------------------------------------------------
  const rvs = $$(".rv");
  if (RM || !("IntersectionObserver" in window)) {
    rvs.forEach((el) => el.classList.add("in"));
  } else {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            obs.unobserve(en.target);
          }
        });
      },
      { root: card, threshold: 0.12 }
    );
    rvs.forEach((el) => obs.observe(el));
  }

  const occasions = $$("#fanList .occasion");
  if (RM || !("IntersectionObserver" in window)) {
    occasions.forEach((el) => el.classList.add("open"));
  } else if (occasions.length) {
    const fanObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("open");
            fanObs.unobserve(en.target);
          }
        });
      },
      { root: card, threshold: 0.25 }
    );
    occasions.forEach((el) => fanObs.observe(el));
  }

  const dockLinks = $$(".dock a");
  const sections = dockLinks.map((a) => $("#" + a.dataset.sec)).filter(Boolean);
  let lastY = 0;

  function onCardScroll() {
    const y = card.scrollTop;
    const maxY = Math.max(1, card.scrollHeight - card.clientHeight);
    progressBar.style.transform = `scaleX(${Math.min(1, y / maxY).toFixed(4)})`;

    const dy = y - lastY;
    if (y < 80 || dy < -6) {
      dock.classList.remove("hide");
    } else if (dy > 10) {
      dock.classList.add("hide");
    }
    lastY = y;

    let activeId = "home";
    const cTop = card.getBoundingClientRect().top + card.clientHeight * 0.35;
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= cTop) activeId = sec.id;
    }
    dockLinks.forEach((a) => a.classList.toggle("on", a.dataset.sec === activeId));
  }

  card.addEventListener("scroll", onCardScroll, { passive: true });
  onCardScroll();

  $("#backTopBtn").addEventListener("click", () => {
    card.scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" });
  });
})();
