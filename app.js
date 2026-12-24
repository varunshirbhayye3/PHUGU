/**
 * ============================================================================
 *  BIRTHDAY SURPRISE — INTERACTIVE APPLICATION LOGIC
 *  Reads all customizable content from window.BIRTHDAY_CONFIG (config.js)
 * ============================================================================
 */
(function () {
  "use strict";

  const CONFIG = window.BIRTHDAY_CONFIG;
  if (!CONFIG) {
    console.error("BIRTHDAY_CONFIG not found. Ensure config.js loads first.");
    return;
  }

  /* ------------------------------------------------------------------------
     DOM REFERENCES
     ------------------------------------------------------------------------ */
  const el = {
    html: document.documentElement,
    body: document.body,
    skyCanvas: document.getElementById("sky-canvas"),
    fxCanvas: document.getElementById("fx-canvas"),
    floatingLanterns: document.getElementById("floating-lanterns"),

    themeToggleBtn: document.getElementById("theme-toggle-btn"),
    themeIcon: document.getElementById("theme-icon"),
    themeLabel: document.getElementById("theme-label"),

    musicToggleBtn: document.getElementById("music-toggle-btn"),
    musicLabel: document.getElementById("music-label"),
    bgMusicAudio: document.getElementById("bg-music-audio"),

    toastBanner: document.getElementById("toast-banner"),
    curtain: document.getElementById("curtain-transition"),

    // Gate
    entryGate: document.getElementById("entry-gate"),
    gateEyebrow: document.getElementById("gate-eyebrow"),
    gateTitle: document.getElementById("gate-title"),
    gateSubtitle: document.getElementById("gate-subtitle"),
    cdDays: document.getElementById("cd-days"),
    cdHours: document.getElementById("cd-hours"),
    cdMinutes: document.getElementById("cd-minutes"),
    cdSeconds: document.getElementById("cd-seconds"),
    unlockNowBtn: document.getElementById("unlock-now-btn"),
    unlockNowLabel: document.getElementById("unlock-now-label"),
    previewEarlyBtn: document.getElementById("preview-early-btn"),
    previewEarlyLabel: document.getElementById("preview-early-label"),
    gateFootnote: document.getElementById("gate-footnote"),

    // Main + Hero
    surpriseMain: document.getElementById("surprise-main"),
    heroBadge: document.getElementById("hero-badge"),
    heroHeadline: document.getElementById("hero-headline"),
    typewriterText: document.getElementById("typewriter-text"),
    scrollPrompt: document.getElementById("scroll-prompt"),

    // Easter Egg
    secretStarBtn: document.getElementById("secret-star-btn"),
    secretStarTooltip: document.getElementById("secret-star-tooltip"),
    easterEggPopup: document.getElementById("easter-egg-popup"),
    closeEasterEggBtn: document.getElementById("close-easter-egg-btn"),
    easterEggTitle: document.getElementById("easter-egg-title"),
    easterEggMessage: document.getElementById("easter-egg-message"),
    easterEggFootnote: document.getElementById("easter-egg-footnote"),

    // Timeline
    timelineEyebrow: document.getElementById("timeline-eyebrow"),
    timelineHeading: document.getElementById("timeline-heading"),
    timelineSubheading: document.getElementById("timeline-subheading"),
    timelineTrack: document.getElementById("timeline-track"),
    timelineRailFill: document.getElementById("timeline-rail-fill"),
    timelineItems: document.getElementById("timeline-items"),

    // Gallery & Lightbox
    galleryEyebrow: document.getElementById("gallery-eyebrow"),
    galleryHeading: document.getElementById("gallery-heading"),
    gallerySubheading: document.getElementById("gallery-subheading"),
    polaroidGrid: document.getElementById("polaroid-grid"),
    lightboxModal: document.getElementById("lightbox-modal"),
    lightboxBackdrop: document.getElementById("lightbox-backdrop"),
    lightboxCloseBtn: document.getElementById("lightbox-close-btn"),
    lightboxPrevBtn: document.getElementById("lightbox-prev-btn"),
    lightboxNextBtn: document.getElementById("lightbox-next-btn"),
    lightboxMedia: document.getElementById("lightbox-media"),
    lightboxDate: document.getElementById("lightbox-date"),
    lightboxTitle: document.getElementById("lightbox-title"),
    lightboxCaption: document.getElementById("lightbox-caption"),

    // Reasons I Adore You
    reasonsEyebrow: document.getElementById("reasons-eyebrow"),
    reasonsHeading: document.getElementById("reasons-heading"),
    reasonsSubheading: document.getElementById("reasons-subheading"),
    reasonsHearts: document.getElementById("reasons-hearts"),
    reasonBox: document.getElementById("reason-box"),
    reasonsCounter: document.getElementById("reasons-counter"),

    // Scratch Gifts
    giftsEyebrow: document.getElementById("gifts-eyebrow"),
    giftsHeading: document.getElementById("gifts-heading"),
    giftsSubheading: document.getElementById("gifts-subheading"),
    scratchGiftsGrid: document.getElementById("scratch-gifts-grid"),
    giftsFootnote: document.getElementById("gifts-footnote"),

    // Cake
    cakeEyebrow: document.getElementById("cake-eyebrow"),
    cakeHeading: document.getElementById("cake-heading"),
    cakePrompt: document.getElementById("cake-prompt"),
    cakeHint: document.getElementById("cake-hint"),
    candlesRow: document.getElementById("candles-row"),
    cakeWrapper: document.getElementById("cake-wrapper"),
    blowBtn: document.getElementById("blow-candles-btn"),
    blowProgress: document.getElementById("blow-progress"),
    blowBtnLabel: document.getElementById("blow-btn-label"),
    cakeWishReveal: document.getElementById("cake-wish-reveal"),
    cakeRevealedTitle: document.getElementById("cake-revealed-title"),
    cakeRevealedSubtitle: document.getElementById("cake-revealed-subtitle"),
    relightBtn: document.getElementById("relight-btn"),

    // Envelope & Letter
    letterEyebrow: document.getElementById("letter-eyebrow"),
    letterHeading: document.getElementById("letter-heading"),
    envelope: document.getElementById("envelope"),
    waxSealBtn: document.getElementById("wax-seal-btn"),
    waxSealMonogram: document.getElementById("wax-seal-monogram"),
    envelopePrompt: document.getElementById("envelope-prompt"),
    letterDate: document.getElementById("letter-date"),
    letterSalutation: document.getElementById("letter-salutation"),
    letterBody: document.getElementById("letter-body"),
    letterClosing: document.getElementById("letter-closing"),
    letterSignature: document.getElementById("letter-signature"),

    // Passcode Modal
    passcodeModal: document.getElementById("passcode-modal"),
    passcodeBackdrop: document.getElementById("passcode-backdrop"),
    passcodeForm: document.getElementById("passcode-form"),
    passcodeCloseBtn: document.getElementById("passcode-close-btn"),
    passcodeTitle: document.getElementById("passcode-title"),
    passcodeSubtitle: document.getElementById("passcode-subtitle"),
    passcodeInput: document.getElementById("passcode-input"),
    passcodePeekBtn: document.getElementById("passcode-peek-btn"),
    passcodeError: document.getElementById("passcode-error"),
    passcodeKeypad: document.getElementById("passcode-keypad"),

    // Finale
    finaleEyebrow: document.getElementById("finale-eyebrow"),
    finaleHeading: document.getElementById("finale-heading"),
    finaleMessage: document.getElementById("finale-message"),
    hugFeedback: document.getElementById("hug-feedback"),
    hugSparkBtn: document.getElementById("hug-spark-btn"),
    hugBtnLabel: document.getElementById("hug-btn-label"),
    replayBtn: document.getElementById("replay-btn"),
    replayBtnLabel: document.getElementById("replay-btn-label"),
    footerNote: document.getElementById("footer-note"),
  };

  /* ------------------------------------------------------------------------
     STATE
     ------------------------------------------------------------------------ */
  const state = {
    isUnlocked: false,
    currentTheme: "midnight",
    countdownInterval: null,
    typewriterTimer: null,
    lanternInterval: null,
    toastTimer: null,
    activeLightboxIndex: 0,
    photoStatusMap: new Map(), // index -> boolean (true if real photo loaded)
    reasonsFound: 0,
    giftControllers: [],
    giftResizeObserver: null,
    blownCount: 0,
    cakeCelebrated: false,
    letterUnlocked: false,
    hugCount: 0,
    musicPlaying: false,
    musicUsingFallback: false,
    audioCtx: null,
    synthMusicTimer: null,
  };

  /* ------------------------------------------------------------------------
     SVG ART HELPERS (TIMELINE ICONS & POLAROID FALLBACK SCENES)
     ------------------------------------------------------------------------ */
  const TIMELINE_ICONS = {
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>`,
    ride: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14M6 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm12 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3 13l2-5h9l4 5h2a1 1 0 0 1 1 1v3h-2"/></svg>`,
    prayer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 4.6L19 9l-4.2 3.2L16 17l-4-2.7L8 17l1.2-4.8L5 9l5.1-1.4L12 3z"/></svg>`,
    midnight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/><circle cx="12" cy="12" r="4"/></svg>`,
  };

  function getPolaroidArtSvg(theme) {
    switch (theme) {
      case "moon":
        return `<svg viewBox="0 0 80 80" fill="none"><path d="M48 16a22 22 0 1 0 18 35A18 18 0 0 1 48 16Z" fill="#FFE6A3"/><circle cx="58" cy="24" r="2.2" fill="#FFF"/><circle cx="24" cy="22" r="1.5" fill="#F3A6B8"/><circle cx="62" cy="54" r="1.8" fill="#FFE6A3"/></svg>`;
      case "stars":
        return `<svg viewBox="0 0 80 80" fill="none"><path d="M40 16l4 12 12 4-12 4-4 12-4-12-12-4 12-4 4-12Z" fill="#FFE6A3"/><path d="M22 46l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" fill="#F3A6B8"/><circle cx="58" cy="52" r="3" fill="#FFF4D6"/></svg>`;
      case "coffee":
        return `<svg viewBox="0 0 80 80" fill="none"><path d="M24 38h28v16a14 14 0 0 1-28 0V38Z" fill="#FFE9D6"/><path d="M52 41h5a5 5 0 0 1 0 10h-5" stroke="#FFE9D6" stroke-width="3.5" stroke-linecap="round"/><path d="M33 27c0-4 4-4 4-8M43 27c0-4 4-4 4-8" stroke="#F6D37A" stroke-width="2.5" stroke-linecap="round"/></svg>`;
      case "sunset":
        return `<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="16" fill="#FFD089"/><path d="M14 54h52M22 61h36" stroke="#FFE8C2" stroke-width="3" stroke-linecap="round"/></svg>`;
      case "spark":
        return `<svg viewBox="0 0 80 80" fill="none"><path d="M40 24c4-7 16-7 16 4 0 11-16 21-16 21S24 39 24 28c0-11 12-11 16-4Z" fill="#F3A6B8"/><circle cx="20" cy="22" r="2.5" fill="#FFE6A3"/><circle cx="60" cy="22" r="2.5" fill="#FFE6A3"/></svg>`;
      default:
        return `<svg viewBox="0 0 80 80" fill="none"><rect x="27" y="20" width="26" height="34" rx="8" fill="#FFD089"/><rect x="34" y="54" width="12" height="4" rx="2" fill="#9E5B3B"/><circle cx="40" cy="39" r="6" fill="#FFF7DC"/></svg>`;
    }
  }

  function getGiftArtSvg(theme) {
    if (theme === "surprise") {
      return `<svg viewBox="0 0 88 88" fill="none"><circle cx="44" cy="46" r="22" stroke="#FFE6A3" stroke-width="3" fill="rgba(255,230,163,0.12)"/><path d="M44 29l4 9 10 1.5-7 6.8 1.7 9.7L44 51.3 35.3 56l1.7-9.7-7-6.8L40 38l4-9Z" fill="#F3A6B8"/><circle cx="20" cy="24" r="2.5" fill="#FFE6A3"/><circle cx="69" cy="26" r="2" fill="#FFF"/></svg>`;
    }
    return `<svg viewBox="0 0 88 88" fill="none"><rect x="20" y="36" width="48" height="34" rx="6" fill="#F3A6B8"/><rect x="16" y="28" width="56" height="12" rx="4" fill="#FFD089"/><rect x="40" y="28" width="8" height="42" fill="#FFE8A3"/><path d="M44 28c-8-12-18-8-14 0h14Zm0 0c8-12 18-8 14 0H44Z" fill="#FFE8A3"/></svg>`;
  }

  /* ------------------------------------------------------------------------
     UTILITIES
     ------------------------------------------------------------------------ */
  function showToast(message, durationMs) {
    clearTimeout(state.toastTimer);
    el.toastBanner.textContent = message;
    el.toastBanner.classList.add("is-visible");
    state.toastTimer = setTimeout(() => {
      el.toastBanner.classList.remove("is-visible");
    }, durationMs || 3200);
  }

  function getTargetTimestamp() {
    const t = CONFIG.targetMidnight;
    return new Date(t.year, t.month - 1, t.day, t.hour, t.minute, t.second).getTime();
  }

  /* ------------------------------------------------------------------------
     HYDRATE STATIC TEXT FROM CONFIG
     ------------------------------------------------------------------------ */
  function hydrateFromConfig() {
    document.title = `Happy Birthday, ${CONFIG.recipientNickname} ✨ | ${CONFIG.birthdayDisplayDate}`;

    // Gate
    el.gateEyebrow.textContent = CONFIG.gate.eyebrow;
    el.gateTitle.textContent = CONFIG.gate.title;
    el.gateSubtitle.textContent = CONFIG.gate.subtitle;
    el.previewEarlyLabel.textContent = CONFIG.gate.previewButtonLabel;
    el.unlockNowLabel.textContent = CONFIG.gate.unlockedButtonLabel;
    el.gateFootnote.textContent = CONFIG.gate.audioHint;

    // Hero & Easter Egg
    el.heroBadge.textContent = CONFIG.hero.badge;
    const rawHeadline = CONFIG.hero.headline;
    if (rawHeadline.includes("✨")) {
      const parts = rawHeadline.split("✨");
      el.heroHeadline.textContent = "";
      el.heroHeadline.append(document.createTextNode(parts[0]));
      const sparkSpan = document.createElement("span");
      sparkSpan.className = "hero-title-sparkle";
      sparkSpan.textContent = "✦";
      el.heroHeadline.append(sparkSpan);
      if (parts[1]) el.heroHeadline.append(document.createTextNode(parts[1]));
    } else {
      el.heroHeadline.textContent = rawHeadline;
    }
    el.scrollPrompt.textContent = CONFIG.hero.scrollPrompt;
    el.secretStarTooltip.textContent = CONFIG.easterEgg.starTooltip;
    el.easterEggTitle.textContent = CONFIG.easterEgg.title;
    el.easterEggMessage.textContent = CONFIG.easterEgg.message;
    el.easterEggFootnote.textContent = CONFIG.easterEgg.footnote;

    // Timeline
    el.timelineEyebrow.textContent = CONFIG.timeline.eyebrow;
    el.timelineHeading.textContent = CONFIG.timeline.heading;
    el.timelineSubheading.textContent = CONFIG.timeline.subheading;
    renderTimeline();

    // Gallery
    el.galleryEyebrow.textContent = CONFIG.gallery.eyebrow;
    el.galleryHeading.textContent = CONFIG.gallery.heading;
    el.gallerySubheading.textContent = CONFIG.gallery.subheading;
    renderGallery();

    // Reasons I Adore You
    el.reasonsEyebrow.textContent = CONFIG.reasons.eyebrow;
    el.reasonsHeading.textContent = CONFIG.reasons.heading;
    el.reasonsSubheading.textContent = CONFIG.reasons.subheading;
    renderReasons();

    // Scratch Gifts
    el.giftsEyebrow.textContent = CONFIG.gifts.eyebrow;
    el.giftsHeading.textContent = CONFIG.gifts.heading;
    el.giftsSubheading.textContent = CONFIG.gifts.subheading;
    el.giftsFootnote.textContent = CONFIG.gifts.footnote;
    renderScratchGifts();

    // Cake
    el.cakeEyebrow.textContent = CONFIG.cake.eyebrow;
    el.cakeHeading.textContent = CONFIG.cake.heading;
    el.cakePrompt.textContent = CONFIG.cake.prompt;
    el.cakeHint.textContent = CONFIG.cake.hint;
    el.blowBtnLabel.textContent = CONFIG.cake.holdButtonLabel;
    el.cakeRevealedTitle.textContent = CONFIG.cake.revealedTitle;
    el.cakeRevealedSubtitle.textContent = CONFIG.cake.revealedSubtitle;
    el.relightBtn.textContent = CONFIG.cake.relightLabel;
    renderCandles();

    // Letter
    el.letterEyebrow.textContent = CONFIG.letter.eyebrow;
    el.letterHeading.textContent = CONFIG.letter.heading;
    el.envelopePrompt.textContent = CONFIG.letter.envelopePrompt;
    el.waxSealMonogram.textContent = CONFIG.letter.sealMonogram;
    el.letterDate.textContent = CONFIG.birthdayDisplayDate;
    el.letterSalutation.textContent = CONFIG.letter.salutation;
    el.letterBody.innerHTML = "";
    CONFIG.letter.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      el.letterBody.appendChild(p);
    });
    el.letterClosing.textContent = CONFIG.letter.closing;
    el.letterSignature.textContent = CONFIG.letter.signature;

    // Passcode Modal
    el.passcodeTitle.textContent =
      CONFIG.letter.passcodeTitle || "Secret Midnight Passcode";
    el.passcodeSubtitle.textContent =
      CONFIG.letter.passcodeSubtitle ||
      "Enter the 4-digit passcode to open your letter ✨";

    // Finale
    el.finaleEyebrow.textContent = CONFIG.finale.eyebrow;
    el.finaleHeading.textContent = CONFIG.finale.heading;
    el.finaleMessage.textContent = CONFIG.finale.message;
    el.hugBtnLabel.textContent = CONFIG.finale.hugButtonLabel;
    el.replayBtnLabel.textContent = CONFIG.finale.replayButtonLabel;
    el.footerNote.textContent = `Made with love for ${CONFIG.recipientFullName} (${CONFIG.recipientNickname}) · ${CONFIG.birthdayDisplayDate}`;
  }

  /* ------------------------------------------------------------------------
     RENDER TIMELINE, GALLERY & CANDLES
     ------------------------------------------------------------------------ */
  function renderTimeline() {
    el.timelineItems.innerHTML = "";
    CONFIG.timeline.entries.forEach((entry, idx) => {
      const item = document.createElement("div");
      item.className = "timeline-item reveal-on-scroll";
      item.style.transitionDelay = `${idx * 90}ms`;

      const node = document.createElement("div");
      node.className = "timeline-node";
      node.setAttribute("aria-hidden", "true");
      node.innerHTML = TIMELINE_ICONS[entry.icon] || TIMELINE_ICONS.midnight;

      const card = document.createElement("article");
      card.className = "timeline-card glass-card";

      const timeEl = document.createElement("span");
      timeEl.className = "timeline-time";
      timeEl.textContent = entry.time;

      const titleEl = document.createElement("h3");
      titleEl.className = "timeline-card-title";
      titleEl.textContent = entry.title;

      const captionEl = document.createElement("p");
      captionEl.className = "timeline-card-caption";
      captionEl.textContent = entry.caption;

      card.append(timeEl, titleEl, captionEl);
      item.append(node, card);
      el.timelineItems.appendChild(item);
    });
  }

  function renderGallery() {
    el.polaroidGrid.innerHTML = "";
    CONFIG.gallery.memories.forEach((mem, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "polaroid-card reveal-on-scroll";
      card.style.setProperty("--tilt", mem.tilt || "-2deg");
      card.style.transitionDelay = `${(index % 3) * 80}ms`;
      card.setAttribute("aria-label", `Open memory: ${mem.title}`);

      const media = document.createElement("div");
      // Start in fallback state so missing files never flash a broken-image icon
      media.className = "polaroid-media is-fallback";

      const img = document.createElement("img");
      img.className = "polaroid-img";
      img.alt = mem.title;
      img.style.setProperty("--img-pos", mem.objectPosition || "50% 20%");

      const art = document.createElement("div");
      art.className = `polaroid-art art-${mem.theme || "moon"}`;
      art.innerHTML = getPolaroidArtSvg(mem.theme);

      const artLabel = document.createElement("span");
      artLabel.className = "polaroid-art-label";
      artLabel.textContent = mem.title;

      const fileBadge = document.createElement("span");
      fileBadge.className = "polaroid-file-badge";
      fileBadge.textContent = `Add ${mem.src}`;

      art.append(artLabel, fileBadge);

      img.addEventListener("load", () => {
        if (img.naturalWidth > 0) {
          state.photoStatusMap.set(index, true);
          media.classList.remove("is-fallback");
        }
      });

      img.addEventListener("error", () => {
        state.photoStatusMap.set(index, false);
        media.classList.add("is-fallback");
      });

      img.src = mem.src;

      media.append(img, art);

      const meta = document.createElement("div");
      meta.className = "polaroid-meta";

      const titleEl = document.createElement("h3");
      titleEl.className = "polaroid-title";
      titleEl.textContent = mem.title;

      const dateEl = document.createElement("span");
      dateEl.className = "polaroid-date";
      dateEl.textContent = mem.date;

      meta.append(titleEl, dateEl);
      card.append(media, meta);
      card.addEventListener("click", () => openLightbox(index));
      el.polaroidGrid.appendChild(card);
    });
  }

  function renderReasons() {
    el.reasonsHearts.innerHTML = "";
    state.reasonsFound = 0;
    const items = CONFIG.reasons.items || [];
    el.reasonBox.textContent = CONFIG.reasons.initialPrompt || "Tap a heart ♡";
    el.reasonsCounter.textContent = `0 of ${items.length} found`;

    const heartColors = [
      "#ff6b8b",
      "#f3a6b8",
      "#ffd089",
      "#ff8fab",
      "#e86f8c",
      "#f6d37a",
    ];

    items.forEach((reasonText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "reason-heart-btn";
      btn.setAttribute("aria-label", `Pop heart ${idx + 1} to reveal a reason`);
      const color = heartColors[idx % heartColors.length];
      btn.innerHTML = `<svg viewBox="0 0 100 92" aria-hidden="true"><path d="M50 88S8 62 8 32A20 20 0 0 1 50 22a20 20 0 0 1 42 10C92 62 50 88 50 88Z" fill="${color}"/><path d="M28 30a10 10 0 0 1 12-6" stroke="rgba(255,255,255,0.55)" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;

      btn.addEventListener("click", () => {
        if (btn.classList.contains("is-popped")) return;
        btn.classList.add("is-popped");
        state.reasonsFound++;

        const r = btn.getBoundingClientRect();
        spawnBurst({
          x: r.left + r.width / 2,
          y: r.top + r.height / 2,
          count: 34,
          includeHearts: true,
          spread: 5.8,
        });
        playSparkleChime();

        el.reasonBox.textContent = reasonText;
        el.reasonBox.classList.remove("is-flashing");
        void el.reasonBox.offsetWidth;
        el.reasonBox.classList.add("is-flashing");

        el.reasonsCounter.textContent =
          state.reasonsFound >= items.length
            ? CONFIG.reasons.completedMessage
            : `${state.reasonsFound} of ${items.length} found`;
      });

      el.reasonsHearts.appendChild(btn);
    });
  }

  function paintGiftFoil(ctrl) {
    if (ctrl.scratched) return;
    const w = ctrl.canvas.clientWidth;
    const h = ctrl.canvas.clientHeight;
    if (!w || !h) return;

    const sizeKey = `${w}x${h}`;
    if (ctrl.paintedSize === sizeKey) return;
    ctrl.paintedSize = sizeKey;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctrl.canvas.width = Math.floor(w * dpr);
    ctrl.canvas.height = Math.floor(h * dpr);

    const ctx = ctrl.ctx;
    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, ctrl.canvas.width, ctrl.canvas.height);
    ["#b8862b", "#f7dc8b", "#c9962f", "#fbe8a6", "#a8761f"].forEach((stopColor, i) =>
      grad.addColorStop(i / 4, stopColor)
    );
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, ctrl.canvas.width, ctrl.canvas.height);

    // Subtle metallic foil shimmer texture
    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    for (let i = 0; i < 240; i++) {
      ctx.fillRect(
        Math.random() * ctrl.canvas.width,
        Math.random() * ctrl.canvas.height,
        2 * dpr,
        2 * dpr
      );
    }

    ctx.fillStyle = "#6c3f0c";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const titleSize = Math.max(22, Math.min(38, w * 0.13)) * dpr;
    const subSize = Math.max(10, Math.min(14, w * 0.044)) * dpr;
    ctx.font = `italic 600 ${titleSize}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText("Scratch here", ctrl.canvas.width / 2, ctrl.canvas.height / 2 - 8 * dpr);
    ctx.font = `500 ${subSize}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText(
      "✦ reveal your gift ✦",
      ctrl.canvas.width / 2,
      ctrl.canvas.height / 2 + 22 * dpr
    );
  }

  function paintAllGiftFoils() {
    state.giftControllers.forEach((ctrl) => paintGiftFoil(ctrl));
  }

  function revealGiftCard(ctrl) {
    if (ctrl.scratched) return;
    ctrl.scratched = true;
    ctrl.canvas.classList.add("is-done");
    ctrl.card.classList.add("is-revealed");
    const r = ctrl.card.getBoundingClientRect();
    spawnBurst({
      x: r.left + r.width / 2,
      y: r.top + r.height / 2,
      count: 65,
      includeHearts: true,
      spread: 7.5,
    });
    playSparkleChime();
  }

  function renderScratchGifts() {
    if (state.giftResizeObserver) {
      state.giftResizeObserver.disconnect();
    }
    state.giftControllers = [];
    el.scratchGiftsGrid.innerHTML = "";

    const observer =
      "ResizeObserver" in window
        ? new ResizeObserver(() => paintAllGiftFoils())
        : null;
    state.giftResizeObserver = observer;

    (CONFIG.gifts.items || []).forEach((gift, idx) => {
      const wrapper = document.createElement("div");
      wrapper.className = "scratch-card-item reveal-on-scroll";
      wrapper.style.transitionDelay = `${idx * 100}ms`;

      const card = document.createElement("div");
      card.className = "scratch-card";

      const media = document.createElement("div");
      media.className = "scratch-media is-fallback";

      const img = document.createElement("img");
      img.className = "scratch-img";
      img.alt = gift.label || `Gift ${idx + 1}`;
      img.style.setProperty("--img-pos", gift.objectPosition || "50% 20%");

      const art = document.createElement("div");
      art.className = `scratch-art scratch-art-${gift.theme || "giftbox"}`;
      art.innerHTML = getGiftArtSvg(gift.theme);

      const artLabel = document.createElement("span");
      artLabel.className = "scratch-art-label";
      artLabel.textContent = gift.label;

      const fileBadge = document.createElement("span");
      fileBadge.className = "scratch-file-badge";
      fileBadge.textContent = `Add ${gift.src}`;

      art.append(artLabel, fileBadge);

      img.addEventListener("load", () => {
        if (img.naturalWidth > 0) media.classList.remove("is-fallback");
      });
      img.addEventListener("error", () => {
        media.classList.add("is-fallback");
      });
      img.src = gift.src;

      media.append(img, art);

      const caption = document.createElement("div");
      caption.className = "scratch-caption";
      caption.textContent = gift.caption;

      const canvas = document.createElement("canvas");
      canvas.className = "scratch-foil";
      canvas.tabIndex = 0;
      canvas.setAttribute(
        "aria-label",
        `Scratch card for ${gift.label}. Drag to scratch or press Enter to reveal.`
      );

      card.append(media, caption, canvas);

      const tag = document.createElement("span");
      tag.className = "scratch-card-tag";
      tag.textContent = gift.label;

      wrapper.append(card, tag);
      el.scratchGiftsGrid.appendChild(wrapper);

      const ctrl = {
        card,
        canvas,
        ctx: canvas.getContext("2d"),
        scratched: false,
        paintedSize: "",
        down: false,
        last: null,
        moves: 0,
      };
      state.giftControllers.push(ctrl);

      if (observer) observer.observe(canvas);

      const getPos = (e) => {
        const rect = canvas.getBoundingClientRect();
        const dpr = canvas.width / Math.max(1, rect.width);
        return {
          x: (e.clientX - rect.left) * dpr,
          y: (e.clientY - rect.top) * dpr,
          dpr,
        };
      };

      const checkProgress = () => {
        if (ctrl.scratched || !canvas.width || !canvas.height) return;
        const data = ctrl.ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let cleared = 0;
        let total = 0;
        for (let i = 3; i < data.length; i += 160) {
          total++;
          if (data[i] < 60) cleared++;
        }
        if (total > 0 && cleared / total > 0.48) {
          revealGiftCard(ctrl);
        }
      };

      const scratchAt = (pt) => {
        const ctx = ctrl.ctx;
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = Math.max(36, canvas.clientWidth * 0.16) * pt.dpr;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo((ctrl.last || pt).x, (ctrl.last || pt).y);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
        ctrl.last = pt;
        if (++ctrl.moves % 10 === 0) checkProgress();
      };

      canvas.addEventListener("pointerdown", (e) => {
        if (ctrl.scratched) return;
        e.preventDefault();
        ctrl.down = true;
        ctrl.last = null;
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch (_err) {}
        scratchAt(getPos(e));
      });

      canvas.addEventListener("pointermove", (e) => {
        if (ctrl.down && !ctrl.scratched) scratchAt(getPos(e));
      });

      const stopScratch = () => {
        if (!ctrl.down) return;
        ctrl.down = false;
        ctrl.last = null;
        checkProgress();
      };

      canvas.addEventListener("pointerup", stopScratch);
      canvas.addEventListener("pointercancel", stopScratch);
      canvas.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          revealGiftCard(ctrl);
        }
      });
    });

    paintAllGiftFoils();
  }

  function renderCandles() {
    el.candlesRow.innerHTML = "";
    state.blownCount = 0;
    state.cakeCelebrated = false;
    el.cakeWishReveal.hidden = true;
    el.blowBtn.disabled = false;
    el.blowProgress.style.width = "0%";
    el.blowBtnLabel.textContent = CONFIG.cake.holdButtonLabel;

    const count = Math.max(1, Math.min(9, CONFIG.cake.candleCount || 5));
    for (let i = 0; i < count; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "candle-btn";
      btn.setAttribute("aria-label", `Birthday candle ${i + 1}, lit. Tap to blow out.`);
      btn.innerHTML = `
        <span class="candle-flame-wrap" aria-hidden="true">
          <span class="candle-flame"></span>
          <span class="candle-smoke smoke-1"></span>
          <span class="candle-smoke smoke-2"></span>
        </span>
        <span class="candle-wick" aria-hidden="true"></span>
        <span class="candle-stick" aria-hidden="true"></span>
      `;
      btn.addEventListener("click", () => extinguishCandle(btn, i));
      el.candlesRow.appendChild(btn);
    }
  }

  /* ------------------------------------------------------------------------
     AMBIENT SKY CANVAS (60FPS STARFIELD + BOKEH)
     ------------------------------------------------------------------------ */
  function initSkyCanvas() {
    const canvas = el.skyCanvas;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let stars = [];
    let bokehs = [];

    function buildScene() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = Math.min(125, Math.max(55, Math.floor((width * height) / 11500)));
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.45 + 0.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.025,
        tint: Math.random() > 0.78 ? "gold" : "white",
      }));

      const bokehCount = width < 640 ? 9 : 14;
      bokehs = Array.from({ length: bokehCount }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 34 + Math.random() * 68,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -0.08 - Math.random() * 0.14,
        alpha: 0.045 + Math.random() * 0.055,
        hueIndex: idx % 3,
      }));
    }

    buildScene();
    let resizeTimeout;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(buildScene, 180);
    });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function frame() {
      ctx.clearRect(0, 0, width, height);
      const isCandle = state.currentTheme === "candlelight";

      const bokehColors = isCandle
        ? ["255, 208, 137", "255, 159, 134", "255, 228, 178"]
        : ["246, 211, 122", "243, 166, 184", "134, 154, 255"];

      for (const b of bokehs) {
        if (!reducedMotion) {
          b.x += b.vx;
          b.y += b.vy;
          if (b.y < -b.r) b.y = height + b.r;
          if (b.x < -b.r) b.x = width + b.r;
          if (b.x > width + b.r) b.x = -b.r;
        }
        const rgb = bokehColors[b.hueIndex];
        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        grad.addColorStop(0, `rgba(${rgb}, ${b.alpha})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const s of stars) {
        if (!reducedMotion) s.phase += s.speed;
        const alpha = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.fillStyle =
          s.tint === "gold"
            ? isCandle
              ? `rgba(255, 214, 145, ${alpha})`
              : `rgba(246, 211, 122, ${alpha})`
            : `rgba(244, 247, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------------
     CELEBRATION PARTICLES (GOLDEN CONFETTI + FLOATING HEARTS)
     ------------------------------------------------------------------------ */
  const fxParticles = [];
  let fxAnimating = false;

  function resizeFxCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    el.fxCanvas.width = Math.floor(window.innerWidth * dpr);
    el.fxCanvas.height = Math.floor(window.innerHeight * dpr);
    el.fxCanvas.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeFxCanvas();
  window.addEventListener("resize", resizeFxCanvas);

  function spawnBurst(options) {
    const {
      x = window.innerWidth / 2,
      y = window.innerHeight / 2,
      count = 65,
      includeHearts = true,
      spread = 7.5,
    } = options || {};

    const colors = ["#ffe8a3", "#f6d37a", "#f3a6b8", "#ffd4b8", "#ffffff"];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = (0.35 + Math.random() * 0.85) * spread;
      const isHeart = includeHearts && Math.random() < 0.28;
      fxParticles.push({
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - 2.6,
        gravity: isHeart ? 0.045 : 0.12,
        drag: 0.985,
        size: isHeart ? 10 + Math.random() * 8 : 5 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.18,
        alpha: 1,
        decay: 0.008 + Math.random() * 0.007,
        color: colors[i % colors.length],
        isHeart,
      });
    }

    if (!fxAnimating) {
      fxAnimating = true;
      requestAnimationFrame(runFxLoop);
    }
  }

  function runFxLoop() {
    const ctx = el.fxCanvas.getContext("2d");
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    for (let i = fxParticles.length - 1; i >= 0; i--) {
      const p = fxParticles[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.rotSpeed;
      p.alpha -= p.decay;

      if (p.alpha <= 0 || p.y > h + 40) {
        fxParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);

      if (p.isHeart) {
        ctx.fillStyle = p.color === "#ffffff" ? "#f3a6b8" : p.color;
        ctx.font = `${p.size}px serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("♥", 0, 0);
      } else {
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
      }
      ctx.restore();
    }

    if (fxParticles.length > 0) {
      requestAnimationFrame(runFxLoop);
    } else {
      fxAnimating = false;
      ctx.clearRect(0, 0, w, h);
    }
  }

  /* ------------------------------------------------------------------------
     FLOATING LANTERNS & HEARTS LAYER
     ------------------------------------------------------------------------ */
  function startFloatingLanterns() {
    stopFloatingLanterns();
    const spawnOne = () => {
      if (el.floatingLanterns.childElementCount > 11) return;
      const item = document.createElement("span");
      const isLantern = Math.random() > 0.42;
      item.className = "floating-item";
      item.style.left = `${6 + Math.random() * 88}%`;
      item.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 90}px`);
      const duration = 12 + Math.random() * 8;
      item.style.animationDuration = `${duration}s`;

      if (isLantern) {
        const shape = document.createElement("span");
        shape.className = "lantern-shape";
        item.appendChild(shape);
      } else {
        const heart = document.createElement("span");
        heart.className = "heart-shape";
        heart.textContent = "♡";
        item.appendChild(heart);
      }

      el.floatingLanterns.appendChild(item);
      setTimeout(() => item.remove(), duration * 1000 + 200);
    };

    spawnOne();
    setTimeout(spawnOne, 900);
    state.lanternInterval = setInterval(spawnOne, 2100);
  }

  function stopFloatingLanterns() {
    clearInterval(state.lanternInterval);
    el.floatingLanterns.innerHTML = "";
  }

  /* ------------------------------------------------------------------------
     WEB AUDIO API + GRACEFUL AUDIO FALLBACKS
     ------------------------------------------------------------------------ */
  function ensureAudioContext() {
    if (!state.audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) state.audioCtx = new AudioCtx();
    }
    if (state.audioCtx && state.audioCtx.state === "suspended") {
      state.audioCtx.resume().catch(() => {});
    }
    return state.audioCtx;
  }

  function playSparkleChime() {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    const now = ctx.currentTime;
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.075, now + idx * 0.08 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.9);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.95);
    });
  }

  function startSynthMusicBox() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    stopSynthMusicBox();

    // Gentle dreamy Happy Birthday / lullaby celesta arpeggio
    const melody = [
      392.0, 392.0, 440.0, 392.0, 523.25, 493.88,
      392.0, 392.0, 440.0, 392.0, 587.33, 523.25,
      392.0, 392.0, 783.99, 659.25, 523.25, 493.88, 440.0,
      698.46, 698.46, 659.25, 523.25, 587.33, 523.25,
    ];
    let step = 0;

    const tickNote = () => {
      if (!state.musicPlaying || !state.musicUsingFallback) return;
      const freq = melody[step % melody.length];
      step++;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.05, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.9);
    };

    tickNote();
    state.synthMusicTimer = setInterval(tickNote, 560);
  }

  function stopSynthMusicBox() {
    clearInterval(state.synthMusicTimer);
    state.synthMusicTimer = null;
  }

  function updateMusicButtonUI() {
    el.musicToggleBtn.classList.toggle("is-playing", state.musicPlaying);
    el.musicToggleBtn.setAttribute("aria-pressed", String(state.musicPlaying));
    el.musicLabel.textContent = state.musicPlaying ? "Music On" : "Music Off";
  }

  async function startMusic(isUserTriggered) {
    if (state.musicPlaying) return;
    el.bgMusicAudio.src = CONFIG.audio.musicSrc;

    try {
      await el.bgMusicAudio.play();
      state.musicPlaying = true;
      state.musicUsingFallback = false;
      updateMusicButtonUI();
    } catch (_err) {
      if (isUserTriggered && CONFIG.audio.useSynthMusicFallback) {
        state.musicPlaying = true;
        state.musicUsingFallback = true;
        startSynthMusicBox();
        updateMusicButtonUI();
        showToast(
          `Playing dreamy music-box melody (add ${CONFIG.audio.musicSrc} anytime)`
        );
      } else {
        state.musicPlaying = false;
        updateMusicButtonUI();
      }
    }
  }

  function stopMusic() {
    state.musicPlaying = false;
    el.bgMusicAudio.pause();
    stopSynthMusicBox();
    updateMusicButtonUI();
  }

  function toggleMusic() {
    if (state.musicPlaying) {
      stopMusic();
    } else {
      startMusic(true);
    }
  }

  /* ------------------------------------------------------------------------
     ENTRY GATE COUNTDOWN & CURTAIN STARBURST UNLOCK
     ------------------------------------------------------------------------ */
  function startCountdown() {
    const targetMs = getTargetTimestamp();

    function updateTick() {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        el.cdDays.textContent = "00";
        el.cdHours.textContent = "00";
        el.cdMinutes.textContent = "00";
        el.cdSeconds.textContent = "00";
        clearInterval(state.countdownInterval);

        el.unlockNowBtn.classList.remove("is-hidden");
        el.previewEarlyBtn.classList.add("is-hidden");

        if (CONFIG.autoUnlockWhenPast && !state.isUnlocked) {
          setTimeout(() => {
            if (!state.isUnlocked) unlockSurprise(false);
          }, 950);
        }
        return;
      }

      const totalSecs = Math.floor(diff / 1000);
      const days = Math.floor(totalSecs / 86400);
      const hours = Math.floor((totalSecs % 86400) / 3600);
      const mins = Math.floor((totalSecs % 3600) / 60);
      const secs = totalSecs % 60;

      el.cdDays.textContent = String(days).padStart(2, "0");
      el.cdHours.textContent = String(hours).padStart(2, "0");
      el.cdMinutes.textContent = String(mins).padStart(2, "0");
      el.cdSeconds.textContent = String(secs).padStart(2, "0");
    }

    updateTick();
    state.countdownInterval = setInterval(updateTick, 250);
  }

  function runTypewriter() {
    clearTimeout(state.typewriterTimer);
    const fullText = CONFIG.hero.typewriterSubtitle;
    const cursorEl = document.querySelector(".hero-subtitle .cursor");
    el.typewriterText.textContent = "";
    if (cursorEl) cursorEl.classList.remove("is-done");

    let idx = 0;
    function typeNext() {
      if (idx <= fullText.length) {
        el.typewriterText.textContent = fullText.slice(0, idx);
        idx++;
        const delay = idx < 4 ? 50 : 28 + Math.random() * 24;
        state.typewriterTimer = setTimeout(typeNext, delay);
      } else if (cursorEl) {
        setTimeout(() => cursorEl.classList.add("is-done"), 1500);
      }
    }
    state.typewriterTimer = setTimeout(typeNext, 420);
  }

  function unlockSurprise(userTriggered) {
    if (state.isUnlocked) return;
    state.isUnlocked = true;

    // 1. Activate Curtain Close + Starburst
    el.curtain.classList.add("is-active", "is-closed");
    el.entryGate.classList.add("is-exiting");

    setTimeout(() => {
      el.curtain.classList.add("is-bursting");
      spawnBurst({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        count: 95,
        includeHearts: true,
        spread: 9.5,
      });
      if (userTriggered) playSparkleChime();
    }, 450);

    // 2. Swap Gate -> Main Experience while curtain is closed/bursting
    setTimeout(() => {
      el.entryGate.classList.add("is-hidden");
      el.surpriseMain.classList.remove("is-locked");
      el.surpriseMain.setAttribute("aria-hidden", "false");
      el.musicToggleBtn.classList.remove("is-hidden");
      window.scrollTo(0, 0);

      el.curtain.classList.remove("is-closed");
      el.curtain.classList.add("is-parting");

      startFloatingLanterns();
      runTypewriter();
      paintAllGiftFoils();
      observeScrollReveals();

      if (userTriggered) {
        setTimeout(() => startMusic(true), 350);
      }
    }, 900);

    // 3. Clean up curtain overlay
    setTimeout(() => {
      el.curtain.classList.remove("is-active", "is-bursting", "is-parting");
    }, 1850);
  }

  function replaySurprise() {
    closePasscodeModal();
    state.letterUnlocked = false;
    el.easterEggPopup.hidden = true;
    el.secretStarBtn.setAttribute("aria-expanded", "false");
    el.envelope.classList.remove("is-open");
    el.envelopePrompt.style.opacity = "1";
    el.hugFeedback.textContent = "";
    renderReasons();
    renderScratchGifts();
    renderCandles();
    observeScrollReveals();

    // Smooth curtain starburst replay back to Hero
    el.curtain.classList.add("is-active", "is-closed");
    setTimeout(() => {
      el.curtain.classList.add("is-bursting");
      window.scrollTo(0, 0);
      spawnBurst({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        count: 85,
        includeHearts: true,
        spread: 8.5,
      });
      playSparkleChime();
    }, 420);

    setTimeout(() => {
      el.curtain.classList.remove("is-closed");
      el.curtain.classList.add("is-parting");
      runTypewriter();
    }, 850);

    setTimeout(() => {
      el.curtain.classList.remove("is-active", "is-bursting", "is-parting");
    }, 1800);
  }

  /* ------------------------------------------------------------------------
     SCROLL REVEALS & TIMELINE PROGRESS RAIL
     ------------------------------------------------------------------------ */
  let revealObserver = null;

  function observeScrollReveals() {
    const items = document.querySelectorAll(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) {
      items.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((node) => revealObserver.observe(node));
  }

  function updateTimelineRail() {
    if (!state.isUnlocked) return;
    const rect = el.timelineTrack.getBoundingClientRect();
    const viewMid = window.innerHeight * 0.65;
    const progress = Math.max(0, Math.min(1, (viewMid - rect.top) / rect.height));
    el.timelineRailFill.style.height = `${Math.round(progress * 100)}%`;
  }

  window.addEventListener("scroll", updateTimelineRail, { passive: true });

  /* ------------------------------------------------------------------------
     LIGHTBOX MODAL (CLICK, KEYBOARD, TOUCH SWIPE)
     ------------------------------------------------------------------------ */
  function openLightbox(index) {
    const total = CONFIG.gallery.memories.length;
    state.activeLightboxIndex = ((index % total) + total) % total;
    const mem = CONFIG.gallery.memories[state.activeLightboxIndex];
    const hasRealPhoto = state.photoStatusMap.get(state.activeLightboxIndex);

    el.lightboxMedia.innerHTML = "";
    if (hasRealPhoto) {
      const img = document.createElement("img");
      img.src = mem.src;
      img.alt = mem.title;
      img.style.setProperty("--img-pos", mem.objectPosition || "50% 20%");
      el.lightboxMedia.appendChild(img);
    } else {
      const art = document.createElement("div");
      art.className = `polaroid-art art-${mem.theme || "moon"}`;
      art.style.display = "flex";
      art.innerHTML = getPolaroidArtSvg(mem.theme);

      const artLabel = document.createElement("span");
      artLabel.className = "polaroid-art-label";
      artLabel.textContent = mem.title;

      const fileBadge = document.createElement("span");
      fileBadge.className = "polaroid-file-badge";
      fileBadge.textContent = `Place ${mem.src} in project folder`;

      art.append(artLabel, fileBadge);
      el.lightboxMedia.appendChild(art);
    }

    el.lightboxDate.textContent = mem.date;
    el.lightboxTitle.textContent = mem.title;
    el.lightboxCaption.textContent = mem.caption;

    el.lightboxModal.hidden = false;
    el.body.classList.add("modal-open");
    el.lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    el.lightboxModal.hidden = true;
    el.body.classList.remove("modal-open");
  }

  let touchStartX = 0;
  el.lightboxModal.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  el.lightboxModal.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) {
        openLightbox(state.activeLightboxIndex + (dx < 0 ? 1 : -1));
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     VIRTUAL BIRTHDAY CAKE (CLICK CANDLES + HOLD-TO-BLOW)
     ------------------------------------------------------------------------ */
  function extinguishCandle(candleBtn, index) {
    if (candleBtn.classList.contains("is-blown")) return;
    candleBtn.classList.add("is-blown");
    candleBtn.setAttribute(
      "aria-label",
      `Birthday candle ${index + 1}, blown out.`
    );
    state.blownCount++;

    const totalCandles = el.candlesRow.children.length;
    if (state.blownCount >= totalCandles && !state.cakeCelebrated) {
      celebrateWish();
    }
  }

  function celebrateWish() {
    state.cakeCelebrated = true;
    el.blowBtn.disabled = true;
    el.blowBtnLabel.textContent = "All Wishes Sent ✨";
    el.blowProgress.style.width = "100%";
    el.cakeWishReveal.hidden = false;

    const rect = el.cakeWrapper.getBoundingClientRect();
    spawnBurst({
      x: rect.left + rect.width / 2,
      y: rect.top + 40,
      count: 90,
      includeHearts: true,
      spread: 8.5,
    });
    playSparkleChime();
  }

  let blowHoldInterval = null;
  let blowStartTime = 0;
  let blowPointerCaptured = false;
  const HOLD_DURATION_MS = 850;

  function startBlowHold(e) {
    if (state.cakeCelebrated || el.blowBtn.disabled) return;
    e.preventDefault();
    blowPointerCaptured = false;
    try {
      if (el.blowBtn.setPointerCapture && e.pointerId !== undefined) {
        el.blowBtn.setPointerCapture(e.pointerId);
        blowPointerCaptured = true;
      }
    } catch (_err) {
      blowPointerCaptured = false;
    }
    blowStartTime = performance.now();
    clearInterval(blowHoldInterval);

    blowHoldInterval = setInterval(() => {
      const pct = Math.min(
        100,
        ((performance.now() - blowStartTime) / HOLD_DURATION_MS) * 100
      );
      el.blowProgress.style.width = `${pct}%`;

      if (pct >= 100) {
        clearInterval(blowHoldInterval);
        blowHoldInterval = null;
        const litCandles = Array.from(el.candlesRow.children).filter(
          (c) => !c.classList.contains("is-blown")
        );
        litCandles.forEach((candle, idx) => {
          setTimeout(() => {
            const allIdx = Array.from(el.candlesRow.children).indexOf(candle);
            extinguishCandle(candle, allIdx);
          }, idx * 85);
        });
      }
    }, 25);
  }

  function endBlowHold(e) {
    if (e && e.type === "pointerleave" && blowPointerCaptured) return;
    if (!blowHoldInterval) return;
    const heldMs = performance.now() - blowStartTime;
    clearInterval(blowHoldInterval);
    blowHoldInterval = null;
    blowPointerCaptured = false;

    if (!state.cakeCelebrated) {
      el.blowProgress.style.width = "0%";
      // Friendly quick-tap support: blow out one candle per quick tap!
      if (heldMs < 260) {
        const nextLit = Array.from(el.candlesRow.children).find(
          (c) => !c.classList.contains("is-blown")
        );
        if (nextLit) {
          const idx = Array.from(el.candlesRow.children).indexOf(nextLit);
          extinguishCandle(nextLit, idx);
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     THEME SWITCHER (MIDNIGHT <-> CANDLELIGHT)
     ------------------------------------------------------------------------ */
  function toggleTheme() {
    state.currentTheme =
      state.currentTheme === "midnight" ? "candlelight" : "midnight";
    el.html.setAttribute("data-theme", state.currentTheme);

    if (state.currentTheme === "candlelight") {
      el.themeIcon.textContent = "🕯️";
      el.themeLabel.textContent = "Candlelight";
    } else {
      el.themeIcon.textContent = "🌙";
      el.themeLabel.textContent = "Midnight";
    }
  }

  /* ------------------------------------------------------------------------
     LETTER PASSCODE MODAL (2512)
     ------------------------------------------------------------------------ */
  function revealSealedLetter() {
    state.letterUnlocked = true;
    el.envelope.classList.add("is-open");
    el.envelopePrompt.style.opacity = "0";
    playSparkleChime();
    const rect = el.envelope.getBoundingClientRect();
    spawnBurst({
      x: rect.left + rect.width / 2,
      y: rect.top + 120,
      count: 45,
      includeHearts: true,
      spread: 6.5,
    });
  }

  function openPasscodeModal() {
    el.passcodeInput.value = "";
    el.passcodeInput.type = "password";
    el.passcodeError.textContent = "";
    el.passcodeForm.classList.remove("is-shaking");
    el.passcodeModal.hidden = false;
    el.body.classList.add("modal-open");
    setTimeout(() => el.passcodeInput.focus(), 60);
  }

  function closePasscodeModal() {
    if (el.passcodeModal.hidden) return;
    el.passcodeModal.hidden = true;
    el.body.classList.remove("modal-open");
  }

  function triggerPasscodeError(message) {
    el.passcodeError.textContent = message;
    el.passcodeForm.classList.remove("is-shaking");
    void el.passcodeForm.offsetWidth;
    el.passcodeForm.classList.add("is-shaking");
  }

  function validatePasscode(autoFromTyping) {
    const expected = String(CONFIG.letter.passcode || "2512").trim();
    const entered = el.passcodeInput.value.replace(/\D/g, "");
    el.passcodeInput.value = entered;

    if (entered === expected) {
      closePasscodeModal();
      revealSealedLetter();
      return;
    }

    if (entered.length < expected.length) {
      if (!autoFromTyping) {
        triggerPasscodeError(`Please enter all ${expected.length} digits.`);
      }
      return;
    }

    const hint = CONFIG.letter.passcodeHint || "Hint: DDMM";
    triggerPasscodeError(`Incorrect passcode! Try again (${hint})`);
    el.passcodeInput.select();
  }

  /* ------------------------------------------------------------------------
     EVENT BINDINGS
     ------------------------------------------------------------------------ */
  function bindEvents() {
    el.themeToggleBtn.addEventListener("click", toggleTheme);
    el.musicToggleBtn.addEventListener("click", toggleMusic);

    el.previewEarlyBtn.addEventListener("click", () => unlockSurprise(true));
    el.unlockNowBtn.addEventListener("click", () => unlockSurprise(true));

    // Secret Star Easter Egg
    el.secretStarBtn.addEventListener("click", () => {
      const opening = el.easterEggPopup.hidden;
      el.easterEggPopup.hidden = !opening;
      el.secretStarBtn.setAttribute("aria-expanded", String(opening));
      if (opening) {
        const r = el.secretStarBtn.getBoundingClientRect();
        spawnBurst({
          x: r.left + r.width / 2,
          y: r.top + r.height / 2,
          count: 26,
          includeHearts: true,
          spread: 4.5,
        });
        playSparkleChime();
      }
    });
    el.closeEasterEggBtn.addEventListener("click", () => {
      el.easterEggPopup.hidden = true;
      el.secretStarBtn.setAttribute("aria-expanded", "false");
    });

    // Lightbox
    el.lightboxBackdrop.addEventListener("click", closeLightbox);
    el.lightboxCloseBtn.addEventListener("click", closeLightbox);
    el.lightboxPrevBtn.addEventListener("click", () =>
      openLightbox(state.activeLightboxIndex - 1)
    );
    el.lightboxNextBtn.addEventListener("click", () =>
      openLightbox(state.activeLightboxIndex + 1)
    );

    document.addEventListener("keydown", (e) => {
      if (!el.passcodeModal.hidden) {
        if (e.key === "Escape") closePasscodeModal();
      } else if (!el.lightboxModal.hidden) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") openLightbox(state.activeLightboxIndex - 1);
        if (e.key === "ArrowRight") openLightbox(state.activeLightboxIndex + 1);
      } else if (!el.easterEggPopup.hidden && e.key === "Escape") {
        el.easterEggPopup.hidden = true;
        el.secretStarBtn.setAttribute("aria-expanded", "false");
      }
    });

    // Cake Hold-to-Blow
    el.blowBtn.addEventListener("pointerdown", startBlowHold);
    el.blowBtn.addEventListener("pointerup", endBlowHold);
    el.blowBtn.addEventListener("pointerleave", endBlowHold);
    el.blowBtn.addEventListener("pointercancel", endBlowHold);
    el.relightBtn.addEventListener("click", renderCandles);

    // Envelope & Passcode Modal
    el.waxSealBtn.addEventListener("click", () => {
      if (state.letterUnlocked) {
        revealSealedLetter();
      } else {
        openPasscodeModal();
      }
    });

    el.passcodeBackdrop.addEventListener("click", closePasscodeModal);
    el.passcodeCloseBtn.addEventListener("click", closePasscodeModal);

    el.passcodePeekBtn.addEventListener("click", () => {
      el.passcodeInput.type =
        el.passcodeInput.type === "password" ? "text" : "password";
      el.passcodeInput.focus();
    });

    el.passcodeInput.addEventListener("input", () => {
      el.passcodeInput.value = el.passcodeInput.value.replace(/\D/g, "").slice(0, 4);
      el.passcodeError.textContent = "";
      if (el.passcodeInput.value.length === 4) {
        validatePasscode(true);
      }
    });

    el.passcodeKeypad.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      const digit = btn.getAttribute("data-digit");
      const action = btn.getAttribute("data-action");
      const maxLen = String(CONFIG.letter.passcode || "2512").length;

      if (digit !== null) {
        if (el.passcodeInput.value.length < maxLen) {
          el.passcodeInput.value += digit;
          el.passcodeError.textContent = "";
          if (el.passcodeInput.value.length === maxLen) {
            validatePasscode(true);
          }
        }
      } else if (action === "clear") {
        el.passcodeInput.value = "";
        el.passcodeError.textContent = "";
      } else if (action === "back") {
        el.passcodeInput.value = el.passcodeInput.value.slice(0, -1);
        el.passcodeError.textContent = "";
      }
    });

    el.passcodeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      validatePasscode(false);
    });

    // Finale Hug & Replay
    el.hugSparkBtn.addEventListener("click", () => {
      state.hugCount++;
      const msg =
        CONFIG.finale.hugResponses[
          (state.hugCount - 1) % CONFIG.finale.hugResponses.length
        ];
      el.hugFeedback.textContent = `${msg} (Hugs sent: ${state.hugCount})`;
      const r = el.hugSparkBtn.getBoundingClientRect();
      spawnBurst({
        x: r.left + r.width / 2,
        y: r.top,
        count: 70,
        includeHearts: true,
        spread: 9,
      });
      playSparkleChime();
    });

    el.replayBtn.addEventListener("click", replaySurprise);
  }

  /* ------------------------------------------------------------------------
     INITIALIZE
     ------------------------------------------------------------------------ */
  hydrateFromConfig();
  initSkyCanvas();
  bindEvents();
  startCountdown();
})();
