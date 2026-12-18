/* KiteDesk Studio — Interactive Application Engine (Founder Security & Utility Overhaul) */

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
window.escapeHtml = escapeHtml;

/* === Indian Rupee Amount-in-Words Formatter (Lakhs / Crores System) === */
function numberToIndianWords(amount, currencySymbol) {
  const num = Number(amount);
  if (!isFinite(num) || num <= 0) {
    const unitZero = currencySymbol === '$' ? 'Dollars' : (currencySymbol === '€' ? 'Euros' : 'Rupees');
    return unitZero + ' Zero Only';
  }
  const ones = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
    'Seventeen', 'Eighteen', 'Nineteen'
  ];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  function twoDigits(n) {
    if (n === 0) return '';
    if (n < 20) return ones[n];
    const t = Math.floor(n / 10);
    const o = n % 10;
    return tens[t] + (o ? ' ' + ones[o] : '');
  }

  function threeDigits(n) {
    if (n === 0) return '';
    const h = Math.floor(n / 100);
    const rem = n % 100;
    const hPart = h ? ones[h] + ' Hundred' : '';
    const rPart = twoDigits(rem);
    return hPart && rPart ? hPart + ' ' + rPart : (hPart || rPart);
  }

  function convertIndianInt(n) {
    if (n === 0) return 'Zero';
    const parts = [];
    const crore = Math.floor(n / 10000000);
    n %= 10000000;
    const lakh = Math.floor(n / 100000);
    n %= 100000;
    const thousand = Math.floor(n / 1000);
    n %= 1000;
    const rest = n;

    if (crore > 0) parts.push(threeDigits(crore) + ' Crore');
    if (lakh > 0) parts.push(twoDigits(lakh) + ' Lakh');
    if (thousand > 0) parts.push(twoDigits(thousand) + ' Thousand');
    if (rest > 0) parts.push(threeDigits(rest));
    return parts.join(' ').trim();
  }

  const whole = Math.floor(num + 1e-9);
  const paise = Math.round((num - whole) * 100);
  const mainLabel = currencySymbol === '$' ? 'Dollars' : (currencySymbol === '€' ? 'Euros' : 'Rupees');
  const subLabel = currencySymbol === '$' ? 'Cents' : (currencySymbol === '€' ? 'Cents' : 'Paise');

  let out = mainLabel + ' ' + convertIndianInt(whole);
  if (paise > 0 && paise < 100) {
    out += ' and ' + twoDigits(paise) + ' ' + subLabel;
  }
  return out + ' Only';
}
window.numberToIndianWords = numberToIndianWords;

/* === KiteDesk Self-Hosted AI Video Walkthrough Engine === */
window.KITEDESK_AI_VIDEOS = {
  "kitedesk-studio": {
    title: "KiteDesk Studio — 23 Zero-Cost Browser Tools for Indian Operators",
    audioSrc: "audio/kitedesk-studio.mp3",
    poster: "images/kitedesk-hero.jpg",
    durationLabel: "0:22",
    steps: [
      {
        tStart: 0, tEnd: 7.5,
        stepBadge: "STEP 1 / 3 • ARCHITECTURE",
        kicker: "Zero-Signup Browser Suite",
        headline: "Twenty-three specialized micro-brands running 100% in your local browser",
        metrics: ["₹0 Monthly SaaS Fees", "Zero Login Walls", "Instant Client-Side Math"],
        caption: "Welcome to KiteDesk Studio — twenty-three focused browser tools built for Indian D2C brands, freelancers, and local businesses."
      },
      {
        tStart: 7.5, tEnd: 15.0,
        stepBadge: "STEP 2 / 3 • BILLING & WHATSAPP",
        kicker: "BillFold + TapPing",
        headline: "Generate GST invoices with UPI QR codes & pre-filled wa.me order links",
        metrics: ["CGST / SGST / IGST Split", "Dynamic UPI QR String", "300px Print-Ready PNG"],
        caption: "Use BillFold to generate GST invoices with dynamic UPI QR codes, and TapPing to build direct WhatsApp order links."
      },
      {
        tStart: 15.0, tEnd: 30.0,
        stepBadge: "STEP 3 / 3 • MARGINS & COPY",
        kicker: "MarginMint + CopyCraft",
        headline: "Stress-test COD RTO unit economics & format clean storefront copy",
        metrics: ["Real COD RTO Penalty Math", "Pixel-Accurate Google SERP", "Anti-Slop Bio Formatter"],
        caption: "Run MarginMint to protect net profit after COD RTO losses, and CopyCraft to ship high-converting storefront bios and SERP snippets."
      }
    ]
  },
  "billfold-demo": {
    title: "BillFold Walkthrough — GST Split Math & Dynamic UPI QR Invoices",
    audioSrc: "audio/billfold-demo.mp3",
    poster: "images/billfold-preview.jpg",
    durationLabel: "0:24",
    steps: [
      {
        tStart: 0, tEnd: 8.0,
        stepBadge: "STEP 1 / 3 • STATE ROUTING",
        kicker: "Intra-State vs Inter-State GST",
        headline: "Select supplier & client states to auto-split CGST + SGST or IGST",
        metrics: ["Same State → 9% CGST + 9% SGST", "Cross State → 18% IGST", "Amount in Words (Lakhs/Thousands)"],
        caption: "In BillFold, select your supplier and client states first so the engine automatically routes CGST + SGST or IGST."
      },
      {
        tStart: 8.0, tEnd: 16.0,
        stepBadge: "STEP 2 / 3 • DYNAMIC UPI QR",
        kicker: "Zero-Reconciliation Collection",
        headline: "Embed your UPI VPA so the exact grand total is locked into the QR code",
        metrics: ["upi://pay?pa=merchant@upi", "Exact Grand Total Locked", "Works with GPay / PhonePe / Paytm"],
        caption: "Enter your UPI ID so BillFold encodes the exact invoice grand total and invoice number directly inside the payment QR."
      },
      {
        tStart: 16.0, tEnd: 30.0,
        stepBadge: "STEP 3 / 3 • A4 PDF EXPORT",
        kicker: "Instant Client Delivery",
        headline: "Export a clean A4 tax invoice PDF in 30 seconds with zero watermarks",
        metrics: ["Print-Ready A4 Layout", "Saved Locally in Browser", "₹0 Per Invoice"],
        caption: "Click Print or Save PDF to send a clean A4 GST invoice on WhatsApp or email without paying monthly billing software fees."
      }
    ]
  },
  "tapping-demo": {
    title: "TapPing Walkthrough — Pre-Filled wa.me Links & Packaging QR Funnels",
    audioSrc: "audio/tapping-demo.mp3",
    poster: "images/tapping-preview.jpg",
    durationLabel: "0:20",
    steps: [
      {
        tStart: 0, tEnd: 6.5,
        stepBadge: "STEP 1 / 3 • PHONE NORMALIZATION",
        kicker: "Direct wa.me Routing",
        headline: "Strip spaces and dashes into a clean country-code WhatsApp endpoint",
        metrics: ["Auto-Formats +91 Numbers", "Zero Redirect Hop Latency", "No ₹2,500/mo BSP API Fee"],
        caption: "TapPing normalizes your business phone number and builds an official wa.me deep link that opens WhatsApp in one tap."
      },
      {
        tStart: 6.5, tEnd: 13.5,
        stepBadge: "STEP 2 / 3 • INTENT PAYLOAD",
        kicker: "Kill the 'Hi' Dead-End",
        headline: "Pre-fill SKU, quantity, and delivery PIN code inside the buyer's chat box",
        metrics: ["3x Faster Order Qualification", "URL-Encoded Utterance", "One-Click Presets"],
        caption: "Add a pre-filled buyer message with item name and city PIN code so leads never stall after sending a blank 'Hi'."
      },
      {
        tStart: 13.5, tEnd: 30.0,
        stepBadge: "STEP 3 / 3 • 300PX QR EXPORT",
        kicker: "Offline-to-WhatsApp Funnel",
        headline: "Download the 300px PNG QR code for box inserts, counter stands & flyers",
        metrics: ["High-Contrast 300px PNG", "Instant Smartphone Scan", "100% Free Forever"],
        caption: "Download the high-contrast QR PNG and print it on packaging inserts or shop counters to turn offline buyers into repeat WhatsApp chats."
      }
    ]
  },
  "marginmint-demo": {
    title: "MarginMint Walkthrough — Indian D2C COD RTO & Net Margin Simulator",
    audioSrc: "audio/marginmint-demo.mp3",
    poster: "images/marginmint-preview.jpg",
    durationLabel: "0:21",
    steps: [
      {
        tStart: 0, tEnd: 7.0,
        stepBadge: "STEP 1 / 3 • TRUE LANDED COST",
        kicker: "Selling Price vs Tax & COGS",
        headline: "Strip inclusive GST out of MRP before calculating gross product margin",
        metrics: ["Tax-Exclusive Realization", "Volumetric Weight L×W×H/5000", "Forward Courier Slab"],
        caption: "MarginMint starts by backing out inclusive GST from your MRP and deducting landed manufacturing and packaging costs."
      },
      {
        tStart: 7.0, tEnd: 14.0,
        stepBadge: "STEP 2 / 3 • COD RTO PENALTY",
        kicker: "The Hidden Profit Killer",
        headline: "Simulate 20%–35% COD RTO rates where failed orders burn 2x shipping",
        metrics: ["Forward + Reverse Freight Burn", "Delivered Order Absorption", "CPA / ROAS Stress Test"],
        caption: "Dial in your realistic COD Return-to-Origin percentage so you see exactly how failed deliveries tax every successful order."
      },
      {
        tStart: 14.0, tEnd: 30.0,
        stepBadge: "STEP 3 / 3 • BREAK-EVEN ROAS",
        kicker: "Scale Ads Safely",
        headline: "Read your exact net profit per dispatched order before raising ad spend",
        metrics: ["Exact Net Margin %", "Safe Max CPA Limit", "Prepaid Incentive Math"],
        caption: "Check your net rupee profit per dispatched unit and break-even ROAS before scaling Meta or Google campaigns."
      }
    ]
  },
  "copycraft-demo": {
    title: "CopyCraft Walkthrough — Anti-Slop Storefront Bios & Pixel SERP Simulator",
    audioSrc: "audio/copycraft-demo.mp3",
    poster: "images/copycraft-preview.jpg",
    durationLabel: "0:21",
    steps: [
      {
        tStart: 0, tEnd: 7.0,
        stepBadge: "STEP 1 / 3 • ANTI-SLOP BIO STRUCTURE",
        kicker: "150-Character Conversion Formula",
        headline: "What you sell + who it is for + hard proof + direct action trigger",
        metrics: ["Native Line-Break Preservation", "Live 150-Char Counter", "Zero AI Buzzwords"],
        caption: "CopyCraft formats your Instagram, WhatsApp Business, and LinkedIn bios using a crisp 4-line conversion formula."
      },
      {
        tStart: 7.0, tEnd: 14.0,
        stepBadge: "STEP 2 / 3 • PIXEL SERP CHECK",
        kicker: "Prevent Google Truncation",
        headline: "Test your title tag against Google's 580px / 60-char cutoff in real time",
        metrics: ["Live Desktop & Mobile Preview", "155-Char Meta Description", "Higher Organic CTR"],
        caption: "Switch to the SERP simulator to verify your page title and meta description never get cut off with ellipses on Google."
      },
      {
        tStart: 14.0, tEnd: 30.0,
        stepBadge: "STEP 3 / 3 • ONE-CLICK DEPLOY",
        kicker: "Clean Unicode & HTML Meta",
        headline: "Copy formatted storefront bios or ready-to-paste SEO meta tags instantly",
        metrics: ["Preserves Clean Spacing", "Instant Clipboard Copy", "Built for Local & D2C Brands"],
        caption: "Copy your finished bio or HTML meta snippet in one click and paste it straight into your storefront or website header."
      }
    ]
  }
};

window.renderAiVideoPlayer = function(videoKey, customTitle) {
  const safeKey = (videoKey && window.KITEDESK_AI_VIDEOS[videoKey]) ? videoKey : "kitedesk-studio";
  const cfg = window.KITEDESK_AI_VIDEOS[safeKey];
  const s0 = cfg.steps[0];
  const titleText = customTitle || cfg.title;
  const metricsHtml = s0.metrics.map(m => `<span class="ai-vp-metric-chip">${escapeHtml(m)}</span>`).join("");
  return `
    <div class="ai-video-player" data-ai-video="${escapeHtml(safeKey)}">
      <audio class="ai-vp-audio" src="${escapeHtml(cfg.audioSrc)}" preload="metadata"></audio>
      <div class="ai-vp-stage" title="Click to Play / Pause AI Walkthrough">
        <img class="ai-vp-backdrop" src="${escapeHtml(cfg.poster)}" alt="${escapeHtml(titleText)}" loading="lazy" />
        <div class="ai-vp-gradient"></div>
        <div class="ai-vp-topbar">
          <span class="ai-vp-tag"><span class="ai-vp-dot"></span> KITEDESK AI WALKTHROUGH</span>
          <span class="ai-vp-step-pill">${escapeHtml(s0.stepBadge)}</span>
        </div>
        <div class="ai-vp-center">
          <div class="ai-vp-kicker">${escapeHtml(s0.kicker)}</div>
          <h4 class="ai-vp-headline">${escapeHtml(s0.headline)}</h4>
          <div class="ai-vp-metrics">${metricsHtml}</div>
        </div>
        <button type="button" class="ai-vp-bigplay" aria-label="Play AI Video">▶</button>
        <div class="ai-vp-caption-bar">${escapeHtml(s0.caption)}</div>
      </div>
      <div class="ai-vp-controls">
        <button type="button" class="ai-vp-btn">▶ Play AI Video</button>
        <div class="ai-vp-timeline" title="Seek walkthrough">
          <div class="ai-vp-progress"></div>
        </div>
        <div class="ai-vp-steps-nav">
          <button type="button" class="ai-vp-step-btn active" data-step-idx="0">01</button>
          <button type="button" class="ai-vp-step-btn" data-step-idx="1">02</button>
          <button type="button" class="ai-vp-step-btn" data-step-idx="2">03</button>
        </div>
        <span class="ai-vp-time">0:00 / ${escapeHtml(cfg.durationLabel)}</span>
      </div>
    </div>
  `;
};

window.initAiVideoPlayers = function(rootEl) {
  const scope = rootEl || document;
  const players = scope.querySelectorAll(".ai-video-player:not([data-bound='1'])");
  players.forEach(player => {
    player.setAttribute("data-bound", "1");
    const key = player.getAttribute("data-ai-video") || "kitedesk-studio";
    const cfg = window.KITEDESK_AI_VIDEOS[key] || window.KITEDESK_AI_VIDEOS["kitedesk-studio"];
    const audio = player.querySelector(".ai-vp-audio");
    const stage = player.querySelector(".ai-vp-stage");
    const playBtn = player.querySelector(".ai-vp-btn");
    const progressEl = player.querySelector(".ai-vp-progress");
    const timelineEl = player.querySelector(".ai-vp-timeline");
    const timeEl = player.querySelector(".ai-vp-time");
    const stepPill = player.querySelector(".ai-vp-step-pill");
    const kickerEl = player.querySelector(".ai-vp-kicker");
    const headlineEl = player.querySelector(".ai-vp-headline");
    const metricsEl = player.querySelector(".ai-vp-metrics");
    const captionEl = player.querySelector(".ai-vp-caption-bar");
    const stepBtns = player.querySelectorAll(".ai-vp-step-btn");
    let pendingSeekTime = null;

    function fmtTime(sec) {
      const s = Math.max(0, Math.floor(sec || 0));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return m + ":" + (r < 10 ? "0" + r : r);
    }

    function applyStep(idx) {
      const st = cfg.steps[idx] || cfg.steps[0];
      if (stepPill) stepPill.textContent = st.stepBadge;
      if (kickerEl) kickerEl.textContent = st.kicker;
      if (headlineEl) headlineEl.textContent = st.headline;
      if (metricsEl) metricsEl.innerHTML = st.metrics.map(m => `<span class="ai-vp-metric-chip">${escapeHtml(m)}</span>`).join("");
      if (captionEl) captionEl.textContent = st.caption;
      stepBtns.forEach((b, i) => b.classList.toggle("active", i === idx));
    }

    function togglePlay() {
      if (!audio) return;
      if (audio.paused) {
        document.querySelectorAll(".ai-vp-audio").forEach(other => {
          if (other !== audio && !other.paused) other.pause();
        });
        audio.play().catch(() => {});
      } else {
        audio.pause();
      }
    }

    if (stage) stage.addEventListener("click", togglePlay);
    if (playBtn) playBtn.addEventListener("click", togglePlay);

    if (audio) {
      audio.addEventListener("loadedmetadata", () => {
        if (pendingSeekTime !== null && !isNaN(audio.duration)) {
          try { audio.currentTime = pendingSeekTime; } catch (e) {}
          pendingSeekTime = null;
        }
      });
      audio.addEventListener("play", () => {
        player.classList.add("is-playing");
        if (playBtn) playBtn.textContent = "❚❚ Pause";
      });
      audio.addEventListener("pause", () => {
        player.classList.remove("is-playing");
        if (playBtn) playBtn.textContent = "▶ Play AI Video";
      });
      audio.addEventListener("ended", () => {
        player.classList.remove("is-playing");
        if (playBtn) playBtn.textContent = "↻ Replay AI Video";
        if (progressEl) progressEl.style.width = "100%";
      });
      audio.addEventListener("timeupdate", () => {
        if (pendingSeekTime !== null) {
          if (!isNaN(audio.duration)) {
            try { audio.currentTime = pendingSeekTime; } catch (e) {}
            pendingSeekTime = null;
          } else {
            return;
          }
        }
        const dur = (!isNaN(audio.duration) && audio.duration > 0) ? audio.duration : 22;
        const cur = audio.currentTime || 0;
        if (progressEl) progressEl.style.width = Math.min(100, (cur / dur) * 100).toFixed(1) + "%";
        if (timeEl) timeEl.textContent = fmtTime(cur) + " / " + fmtTime(dur);
        let activeIdx = 0;
        for (let i = 0; i < cfg.steps.length; i++) {
          if (cur >= cfg.steps[i].tStart) activeIdx = i;
        }
        applyStep(activeIdx);
      });
    }

    if (timelineEl) {
      timelineEl.addEventListener("click", (e) => {
        const rect = timelineEl.getBoundingClientRect();
        const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const dur = (audio && !isNaN(audio.duration) && audio.duration > 0) ? audio.duration : 22;
        const targetTime = pct * dur;
        if (progressEl) progressEl.style.width = Math.min(100, pct * 100).toFixed(1) + "%";
        if (timeEl) timeEl.textContent = fmtTime(targetTime) + " / " + fmtTime(dur);
        if (audio && !isNaN(audio.duration)) {
          try { audio.currentTime = targetTime; } catch (err) {}
          if (audio.paused) togglePlay();
        } else {
          pendingSeekTime = targetTime;
        }
      });
    }

    stepBtns.forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute("data-step-idx"), 10) || 0;
        applyStep(idx);
        if (cfg.steps[idx]) {
          const targetTime = cfg.steps[idx].tStart;
          const dur = (audio && !isNaN(audio.duration) && audio.duration > 0) ? audio.duration : 22;
          if (progressEl) progressEl.style.width = Math.min(100, (targetTime / dur) * 100).toFixed(1) + "%";
          if (timeEl) timeEl.textContent = fmtTime(targetTime) + " / " + fmtTime(dur);
          if (audio && !isNaN(audio.duration)) {
            try { audio.currentTime = targetTime; } catch (err) {}
            if (audio.paused) togglePlay();
          } else {
            pendingSeekTime = targetTime;
          }
        }
      });
    });
  });
};

window.initAiVideoPlayers(document);
function updateStandeeBrand() {
  const brandInput = document.getElementById('waBrand');
  const previewEl = document.getElementById('standeeBrandPreview');
  if (previewEl) {
    const val = brandInput && brandInput.value ? brandInput.value.trim() : '';
    previewEl.textContent = val || 'Your Shop Name';
  }
  const ctaInput = document.getElementById('waStandeeCta');
  const ctaPreviewEl = document.getElementById('standeeCtaPreview');
  if (ctaPreviewEl) {
    const ctaVal = ctaInput && ctaInput.value ? ctaInput.value.trim() : '';
    ctaPreviewEl.textContent = ctaVal || 'Scan to Order on WhatsApp';
  }
}
function printCounterStandee() {
  updateStandeeBrand();
  window.print();
}
let serpDeviceMode = 'desktop';
const buildQrSvgDataUri = (() => {
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 256) x ^= 285;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  function gfMul(a, b) {
    return a && b ? EXP[LOG[a] + LOG[b]] : 0;
  }
  function rsGenPoly(deg) {
    let p = [1];
    for (let i = 0; i < deg; i++) {
      const next = new Array(p.length + 1).fill(0);
      for (let j = 0; j < p.length; j++) {
        next[j] ^= p[j];
        next[j + 1] ^= gfMul(p[j], EXP[i]);
      }
      p = next;
    }
    return p;
  }
  function rsEncode(data, ecLen) {
    const gen = rsGenPoly(ecLen);
    const res = new Array(data.length + ecLen).fill(0);
    for (let i = 0; i < data.length; i++) res[i] = data[i];
    for (let i = 0; i < data.length; i++) {
      const c = res[i];
      if (!c) continue;
      for (let j = 0; j < gen.length; j++) res[i + j] ^= gfMul(gen[j], c);
    }
    return res.slice(data.length);
  }

  const SPECS = [
    null,
    [26, 7, 1, 19, 0, 0, []],
    [44, 10, 1, 34, 0, 0, [6, 18]],
    [70, 15, 1, 55, 0, 0, [6, 22]],
    [100, 20, 1, 80, 0, 0, [6, 26]],
    [134, 26, 1, 108, 0, 0, [6, 30]],
    [172, 18, 2, 68, 0, 0, [6, 34]],
    [196, 20, 2, 78, 0, 0, [6, 22, 38]],
    [242, 24, 2, 97, 0, 0, [6, 24, 42]],
    [292, 30, 2, 116, 0, 0, [6, 26, 46]],
    [346, 18, 2, 68, 2, 69, [6, 28, 50]]
  ];

  function encodeMatrix(text) {
    const bytes = new TextEncoder().encode(text);
    let ver = 1;
    while (ver <= 10) {
      const s = SPECS[ver];
      const cap = s[2] * s[3] + s[4] * s[5];
      const lenBits = ver <= 9 ? 8 : 16;
      if (4 + lenBits + bytes.length * 8 <= cap * 8) break;
      ver++;
    }
    if (ver > 10) return null;

    const s = SPECS[ver];
    const dataCap = s[2] * s[3] + s[4] * s[5];
    const bits = [];
    const pushBits = (val, n) => {
      for (let i = n - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(bytes.length, ver <= 9 ? 8 : 16);
    for (const b of bytes) pushBits(b, 8);
    const maxBits = dataCap * 8;
    for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);
    const padBytes = [0xec, 0x11];
    let pi = 0;
    while (bits.length < maxBits) {
      pushBits(padBytes[pi++ % 2], 8);
    }

    const dataBytes = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataBytes.push(b);
    }

    const blocks = [];
    const ecBlocks = [];
    let off = 0;
    for (let i = 0; i < s[2]; i++) {
      const blk = dataBytes.slice(off, off + s[3]);
      off += s[3];
      blocks.push(blk);
      ecBlocks.push(rsEncode(blk, s[1]));
    }
    for (let i = 0; i < s[4]; i++) {
      const blk = dataBytes.slice(off, off + s[5]);
      off += s[5];
      blocks.push(blk);
      ecBlocks.push(rsEncode(blk, s[1]));
    }

    const codewords = [];
    const maxDataLen = Math.max(s[3], s[5]);
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < blocks.length; b++) {
        if (i < blocks[b].length) codewords.push(blocks[b][i]);
      }
    }
    for (let i = 0; i < s[1]; i++) {
      for (let b = 0; b < ecBlocks.length; b++) codewords.push(ecBlocks[b][i]);
    }

    const size = ver * 4 + 17;
    const grid = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setMod = (r, c, v) => {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        grid[r][c] = v ? 1 : 0;
        isFunc[r][c] = 1;
      }
    };
    const drawFinder = (r, c) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const rr = r + dr, cc = c + dc;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark = inBox && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setMod(rr, cc, dark ? 1 : 0);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    for (let i = 8; i < size - 8; i++) {
      setMod(6, i, i % 2 === 0 ? 1 : 0);
      setMod(i, 6, i % 2 === 0 ? 1 : 0);
    }
    setMod(size - 8, 8, 1);

    const coords = s[6];
    for (let i = 0; i < coords.length; i++) {
      for (let j = 0; j < coords.length; j++) {
        const r = coords[i], c = coords[j];
        if ((r === 6 && c === 6) || (r === 6 && c === coords[coords.length - 1]) || (r === coords[coords.length - 1] && c === 6)) continue;
        if (isFunc[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
            setMod(r + dr, c + dc, dark ? 1 : 0);
          }
        }
      }
    }

    for (let i = 0; i < 9; i++) {
      if (!isFunc[8][i]) { grid[8][i] = 0; isFunc[8][i] = 1; }
      if (!isFunc[i][8]) { grid[i][8] = 0; isFunc[i][8] = 1; }
    }
    for (let i = 0; i < 8; i++) {
      if (!isFunc[8][size - 1 - i]) { grid[8][size - 1 - i] = 0; isFunc[8][size - 1 - i] = 1; }
      if (!isFunc[size - 1 - i][8]) { grid[size - 1 - i][8] = 0; isFunc[size - 1 - i][8] = 1; }
    }

    const allBits = [];
    for (const cw of codewords) {
      for (let i = 7; i >= 0; i--) allBits.push((cw >> i) & 1);
    }
    let bi = 0;
    let up = true;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < size; step++) {
        const r = up ? size - 1 - step : step;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (!isFunc[r][c]) {
            const bit = bi < allBits.length ? allBits[bi++] : 0;
            grid[r][c] = bit ^ (((r + c) % 2 === 0) ? 1 : 0);
          }
        }
      }
      up = !up;
    }

    const fmtBits = 0x77c4;
    for (let i = 0; i < 15; i++) {
      const bit = (fmtBits >> i) & 1;
      if (i < 6) grid[8][i] = bit;
      else if (i < 8) grid[8][i + 1] = bit;
      else grid[8][size - 15 + i] = bit;
      if (i < 8) grid[size - 1 - i][8] = bit;
      else if (i < 9) grid[15 - i][8] = bit;
      else grid[14 - i][8] = bit;
    }

    return grid;
  }

  return function (text, size) {
    const grid = encodeMatrix(text);
    if (!grid) return '';
    const n = grid.length;
    const quiet = 2;
    const total = n + quiet * 2;
    let d = '';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (grid[r][c] === 1) d += `M${c + quiet},${r + quiet}h1v1h-1z`;
      }
    }
    const dimAttr = size ? ` width="${size}" height="${size}"` : '';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg"${dimAttr} viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${d}" fill="#0f172a"/></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };
})();

const SERP_CHAR_WIDTHS = {
  'i': 4.4, 'l': 4.4, 'I': 5.6, 'j': 4.6, 't': 5.6, 'f': 5.6, 'r': 6.7,
  '.': 5.6, ',': 5.6, ':': 5.6, ';': 5.6, '!': 5.6, '|': 5.2, "'": 4.2,
  ' ': 5.6, '-': 6.7, '/': 5.6, '(': 6.7, ')': 6.7, '[': 5.6, ']': 5.6,
  'W': 18.9, 'M': 16.7, 'm': 16.7, 'w': 14.4, 'G': 15.6, 'O': 15.6, 'Q': 15.6,
  'D': 14.4, 'H': 14.4, 'N': 14.4, 'U': 14.4, 'C': 14.4, 'R': 14.4, 'B': 13.3,
  'A': 13.3, 'K': 13.3, 'V': 13.3, 'X': 13.3, 'Y': 13.3, 'P': 13.3, 'S': 13.3,
  'E': 13.3, 'T': 12.2, 'F': 12.2, 'Z': 12.2, 'L': 11.1, 'J': 10.0,
  '—': 20.0, '–': 11.1, '&': 13.3, '₹': 11.1, '%': 17.8, '@': 20.3
};

const DEFAULT_TAPPING_LINKS = [
  {
    label: 'Order Desk',
    cc: '91',
    phone: '9876543210',
    brand: 'Your Shop Name',
    cta: 'Scan to Order on WhatsApp',
    sourceTag: 'Instagram Reel',
    msg: 'Hi! I saw your catalog and want to place an order. Please share available sizes and payment link.'
  },
  {
    label: 'Cart Recovery',
    cc: '91',
    phone: '9876543210',
    brand: 'Your Shop Name',
    cta: 'Need Help Checking Out?',
    sourceTag: '',
    msg: 'Hi! I noticed your cart was still open. Pay via UPI in the next 2 hours to claim Rs 75 off and same-day dispatch.'
  },
  {
    label: 'Salon Slot',
    cc: '91',
    phone: '9820445566',
    brand: 'Studio Glow',
    cta: 'Scan to Book Appointment',
    sourceTag: 'Google Maps',
    msg: 'Hello! I want to book a Salon / Clinic appointment for [Service] on [Day] around [Time]. Please confirm available slots.'
  }
];

document.addEventListener("DOMContentLoaded", () => {
  window.initAiVideoPlayers(document);
  if (document.getElementById("waPhone") || document.getElementById("waQrImg")) {
    
function downloadTapPingQrPng() {
  const outEl = document.getElementById('waOutput');
  const dlBtn = document.getElementById('waQrDownload') || document.getElementById('waDownloadQr');
  const url = (dlBtn && dlBtn.dataset.waUrl) || (outEl && outEl.value) || 'https://wa.me/919876543210';
  const svgUri = buildQrSvgDataUri(url);
  if (!svgUri) return;

  const size = 360;
  const pad = 24;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, size, size);

  const img = new Image();
  img.onload = function () {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, pad, pad, size - pad * 2, size - pad * 2);
    const triggerDownload = (href) => {
      const a = document.createElement('a');
      a.href = href;
      a.download = 'kitedesk-whatsapp-qr.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    };
    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob((blob) => {
        if (!blob) {
          triggerDownload(canvas.toDataURL('image/png'));
          return;
        }
        const objUrl = URL.createObjectURL(blob);
        triggerDownload(objUrl);
        setTimeout(() => URL.revokeObjectURL(objUrl), 2000);
      }, 'image/png');
    } else {
      triggerDownload(canvas.toDataURL('image/png'));
    }
  };
  img.src = svgUri;
}
window.downloadTapPingQrPng = downloadTapPingQrPng;

function downloadTapPingQrSvg() {
  const outEl = document.getElementById('waOutput');
  const dlBtn = document.getElementById('waQrDownloadSvg') || document.getElementById('waQrDownload') || document.getElementById('waDownloadQr');
  const url = (dlBtn && dlBtn.dataset.waUrl) || (outEl && outEl.value) || 'https://wa.me/919876543210';
  const svgUri = buildQrSvgDataUri(url);
  if (!svgUri) return;
  const commaIdx = svgUri.indexOf(',');
  const svgMarkup = commaIdx >= 0 ? decodeURIComponent(svgUri.slice(commaIdx + 1)) : '';
  if (!svgMarkup) return;

  const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const objUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = objUrl;
  a.download = 'kitedesk-whatsapp-qr.svg';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(objUrl), 2000);
}
window.downloadTapPingQrSvg = downloadTapPingQrSvg;


buildWhatsApp();
calcTapPingBroadcastRoi();
calcTapPingCtwaMargin();
    updateStandeeBrand();
    renderSavedTapPingBar();
    renderSavedTapPingTemplates();
  }
  if (document.getElementById("fmtInput")) {
    updateFormatter();
    renderSavedCopyCraftBar();
    updateCopyCraftCtrGuard();
    updateCopyCraftPdpGuard();
  }
  if (document.getElementById("gbpDescInput")) {
    updateGbpProfile();
  }

  if (document.getElementById("mmSell")) {
    restoreMarginMintFromUrl();
    calcMargin();
    renderSavedMarginBar();
  }
  if (document.getElementById("cpOpeningBank")) {
    calcCashPulse();
    renderSavedCashPulseBar();
  }
  if (document.getElementById("spDailySales")) {
    loadStockPulseFromUrl();
    calcStockPulse();
    renderSavedStockPulseBar();
  }
  if (document.getElementById("apAdSpend")) {
    calcAdPulse();
    renderSavedAdPulseBar();
  }
  if (document.getElementById("shpLength")) {
    calcShipPulse();
    renderSavedShipPulseBar();
  }
  if (document.getElementById("txSales")) {
    calcTaxPulse();
    renderSavedTaxPulseBar();
  }
  if (document.getElementById("rpNewBuyers")) {
    calcRetainPulse();
    renderSavedRetainPulseBar();
  }
  if (document.getElementById("ppSinglePrice")) {
    calcPricePulse();
    renderSavedPricePulseBar();
  }
  if (document.getElementById("retOrders")) {
    calcReturnPulse();
    renderSavedReturnPulseBar();
  }
  if (document.getElementById("stpHeadcount")) {
    calcStaffPulse();
    renderSavedStaffPulseBar();
  }
  if (document.getElementById("pkOrders")) {
    calcPackPulse();
    renderSavedPackPulseBar();
  }
  if (document.getElementById("crCreditSales")) {
    calcCreditPulse();
    renderSavedCreditPulseBar();
  }
  if (document.getElementById("crpFee")) {
    calcCreatorPulse();
    renderSavedCreatorPulseBar();
  }
  if (document.getElementById("tpCodOrders")) {
    calcTapPingCodSwitch();
  }
  if (document.getElementById("mpPrice")) {
    calcMarketPulse();
    renderSavedMarketPulseBar();
  }
});

/* === MarginMint Saved SKU Scenarios (localStorage, max 6) === */
const MM_SAVED_KEY = 'mm_saved_skus';
const MM_FIELD_IDS = [
  'mmCur', 'mmSell', 'mmCogs', 'mmQty', 'mmShip', 'mmPack',
  'mmDeadWt', 'mmLen', 'mmWid', 'mmHgt', 'mmSlabRate',
  'mmFee', 'mmMktFee', 'mmGst', 'mmRto', 'mmRevShip', 'mmCpa',
  'mmPrepaidShare', 'mmPrepaidDisc', 'mmMonthlyOrders', 'mmQcomComm', 'mmQcomInward', 'mmPromoCouponPct', 'mmPromoPrepaidPct', 'mmGiftCogs', 'mmGiftGstPct', 'mmCodFee', 'mmCodSharePct'
];

function getSavedMarginScenarios() {
  try {
    const raw = localStorage.getItem(MM_SAVED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.slice(0, 6);
    }
  } catch (e) {}
  return [];
}

function renderSavedMarginBar() {
  const container = document.getElementById('mmSavedList');
  if (!container) return;
  const list = getSavedMarginScenarios();
  if (!list.length) {
    container.innerHTML = '<span class="muted" style="font-size:0.76rem;">No saved SKUs yet. Click "+ Save SKU" to store up to 6 SKU margin setups locally.</span>';
    return;
  }
  container.innerHTML = list.map((item, idx) => {
    const safeLabel = escapeHtml((item.label || 'Saved SKU').slice(0, 28));
    const cur = item.fields && item.fields.mmCur ? item.fields.mmCur : '₹';
    const sellVal = item.fields && item.fields.mmSell ? item.fields.mmSell : '0';
    const safeMeta = escapeHtml(`${cur}${sellVal}`);
    return `
      <span class="bf-saved-chip" onclick="loadSavedMarginScenario(${idx})" title="Click to reload ${safeLabel} (${safeMeta})">
        <span>${safeLabel} &bull; <span class="muted" style="font-weight:400;">${safeMeta}</span></span>
        <button type="button" class="bf-saved-del" onclick="deleteSavedMarginScenario(${idx}, event)" aria-label="Delete saved SKU ${safeLabel}" title="Remove saved SKU">&times;</button>
      </span>
    `;
  }).join('');
}

function saveMarginScenario() {
  const sellEl = document.getElementById('mmSell');
  if (!sellEl) return;
  const labelInput = document.getElementById('mmSaveLabel');
  const curVal = document.getElementById('mmCur')?.value || '₹';
  const sellNum = Number(sellEl.value) || 0;
  const rawLabel = (labelInput?.value || '').trim() || `SKU ${curVal}${sellNum}`;
  const fields = {};
  MM_FIELD_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) fields[id] = el.value;
  });
  const entry = {
    label: rawLabel.slice(0, 28),
    fields: fields,
    savedAt: Date.now()
  };
  const existing = getSavedMarginScenarios().filter(
    item => (item.label || '').toLowerCase() !== entry.label.toLowerCase()
  );
  const trimmed = [entry, ...existing].slice(0, 6);
  try {
    localStorage.setItem(MM_SAVED_KEY, JSON.stringify(trimmed));
  } catch (e) {}
  if (labelInput) labelInput.value = '';
  renderSavedMarginBar();
}

function clearSavedMarginScenarios() {
  try {
    localStorage.removeItem(MM_SAVED_KEY);
  } catch (e) {}
  renderSavedMarginBar();
}
window.clearSavedMarginScenarios = clearSavedMarginScenarios;


function exportMarginScenariosCsv() {
  let list = getSavedMarginScenarios();
  if (!list.length) {
    const fields = {};
    MM_FIELD_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (el) fields[id] = el.value;
    });
    const curVal = fields.mmCur || '₹';
    const sellNum = Number(fields.mmSell) || 0;
    const rawLabel = (document.getElementById('mmSaveLabel')?.value || '').trim() || `Live SKU ${curVal}${sellNum}`;
    list = [{ label: rawLabel.slice(0, 28), fields: fields }];
  }

  const headers = [
    'SKU', 'SellingPrice', 'GSTPct', 'COGS', 'Pack', 'Shipping',
    'FeePct', 'RTOPct', 'NetProfit', 'BreakEvenROAS', 'MaxSafeCPA',
    'QComCommPct', 'QComEffectiveTakePct', 'QComInwardFreight', 'QComNetPerUnit', 'QComMonthlyGap', 'MinSafeQComMRP',
    'PromoCouponPct', 'PromoPrepaidPct', 'StackedPromoPrice', 'PostPromoNetProfit', 'PostPromoNetMarginPct', 'MonthlyPromoLost',
    'CodFeeRs', 'CodSharePct', 'BlendedPayCodFee', 'MonthlyCashSaved25UpiShift'
  ];
  const lines = [headers.join(',')];

  list.forEach(item => {
    const f = item.fields || {};
    const sell = Number(f.mmSell) || 0;
    const gstPct = Number(f.mmGst) || 0;
    const qtyRaw = Number(f.mmQty);
    const qty = Number.isFinite(qtyRaw) && qtyRaw >= 1 ? Math.round(qtyRaw) : 1;
    const cogs = (Number(f.mmCogs) || 0) * qty;
    const pack = Number(f.mmPack) || 0;
    const ship = Number(f.mmShip) || 0;
    const feePct = Number(f.mmFee) || 0;
    const mktFeePct = Math.max(0, Number(f.mmMktFee) || 0);
    const rtoPct = Number(f.mmRto) || 0;

    const feeAmt = sell * (feePct / 100);
    const mktFeeAmt = sell * (mktFeePct / 100);
    const gstAmt = sell - (sell / (1 + gstPct / 100));
    const rtoLossPerDelivered = rtoPct > 0 && rtoPct < 100
      ? ((rtoPct / 100) / (1 - rtoPct / 100)) * (ship * 1.8 + pack)
      : 0;
    const opsTotal = ship + pack + feeAmt + mktFeeAmt + rtoLossPerDelivered;
    const totalCost = cogs + opsTotal + gstAmt;
    const net = sell - totalCost;
    const breakevenRoas = net > 0 ? (sell / net) : 0;
    const rtoFrac = Math.min(0.99, Math.max(0, rtoPct / 100));
    const targetNetProfit = sell * 0.15;
    const maxSafeCpa = Math.max(0, (net - targetNetProfit) * (1 - rtoFrac));
    const qcomCommRaw = Number(f.mmQcomComm);
    const qcomCommPct = Number.isFinite(qcomCommRaw) ? Math.min(60, Math.max(0, qcomCommRaw)) : 22;
    const qcomInwardRaw = Number(f.mmQcomInward);
    const qcomInward = Number.isFinite(qcomInwardRaw) && qcomInwardRaw >= 0 ? qcomInwardRaw : 38;
    const qcomEffTakePct = qcomCommPct * 1.18;
    const qcomNetUnit = sell - cogs - pack - qcomInward - (sell * (qcomEffTakePct / 100)) - gstAmt;
    const ownUpiNet = sell - cogs - ship - pack - (sell * 0.02) - gstAmt;
    const monthlyOrdRaw = Number(f.mmMonthlyOrders);
    const monthlyOrd = Number.isFinite(monthlyOrdRaw) && monthlyOrdRaw > 0 ? Math.round(monthlyOrdRaw) : 300;
    const qcomMonthlyGap = Math.round((qcomNetUnit - ownUpiNet) * monthlyOrd);
    const qcomMrpDenom = (1 / (1 + gstPct / 100)) - (qcomEffTakePct / 100) - 0.15;
    const minSafeQcomMrp = qcomMrpDenom > 0 ? Math.ceil((cogs + pack + qcomInward) / qcomMrpDenom) : 0;
    const promoCouponRaw = Number(f.mmPromoCouponPct);
    const promoCouponPct = Number.isFinite(promoCouponRaw) ? Math.min(80, Math.max(0, promoCouponRaw)) : 15;
    const promoPrepaidRaw = Number(f.mmPromoPrepaidPct);
    const promoPrepaidPct = Number.isFinite(promoPrepaidRaw) ? Math.min(30, Math.max(0, promoPrepaidRaw)) : 5;
    const stackedSell = sell * (1 - promoCouponPct / 100) * (1 - promoPrepaidPct / 100);
    const promoGstAmt = stackedSell - (stackedSell / (1 + gstPct / 100));
    const promoNetUnit = stackedSell - cogs - ship - pack - (stackedSell * (feePct / 100)) - (stackedSell * (mktFeePct / 100)) - promoGstAmt;
    const promoNetMarginPct = stackedSell > 0 ? (promoNetUnit / stackedSell) * 100 : 0;
    const monthlyPromoLost = Math.round((ownUpiNet - promoNetUnit) * monthlyOrd);
    const codFeeRaw = Number(f.mmCodFee);
    const codFee = Number.isFinite(codFeeRaw) && codFeeRaw >= 0 ? codFeeRaw : 40;
    const codShareRaw = Number(f.mmCodSharePct);
    const codSharePct = Number.isFinite(codShareRaw) ? Math.min(100, Math.max(0, codShareRaw)) : 65;
    const prepaidTotPct = 100 - codSharePct;
    const cardShareFrac = (prepaidTotPct * 0.25) / 100;
    const cardTdrUnit = sell * 0.0236;
    const blendedPayCodFee = (cardShareFrac * cardTdrUnit) + ((codSharePct / 100) * codFee);
    const revShipCsvRaw = Number(f.mmRevShip);
    const revShipCsv = Number.isFinite(revShipCsvRaw) && revShipCsvRaw >= 0 ? revShipCsvRaw : 75;
    const shiftAppliedPct = Math.min(25, codSharePct);
    const monthlyCashSaved25Upi = Math.round(monthlyOrd * (shiftAppliedPct / 100) * (codFee + (rtoFrac * (ship + revShipCsv + pack))));

    const row = [
      item.label || 'Saved SKU',
      sell.toFixed(2),
      gstPct.toFixed(2),
      cogs.toFixed(2),
      pack.toFixed(2),
      ship.toFixed(2),
      feePct.toFixed(2),
      rtoPct.toFixed(2),
      net.toFixed(2),
      breakevenRoas > 0 ? breakevenRoas.toFixed(2) : 'N/A',
      maxSafeCpa.toFixed(2),
      qcomCommPct.toFixed(1),
      qcomEffTakePct.toFixed(2),
      qcomInward.toFixed(2),
      qcomNetUnit.toFixed(2),
      qcomMonthlyGap.toFixed(0),
      minSafeQcomMrp > 0 ? minSafeQcomMrp.toFixed(0) : 'N/A',
      promoCouponPct.toFixed(1),
      promoPrepaidPct.toFixed(1),
      stackedSell.toFixed(2),
      promoNetUnit.toFixed(2),
      promoNetMarginPct.toFixed(1),
      monthlyPromoLost.toFixed(0),
      codFee.toFixed(2),
      codSharePct.toFixed(1),
      blendedPayCodFee.toFixed(2),
      monthlyCashSaved25Upi.toFixed(0)
    ].map(escapeCsvCell);

    lines.push(row.join(','));
  });

  const csvContent = '\uFEFF' + lines.join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `marginmint-sku-scenarios-${stamp}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function loadSavedMarginScenario(idx) {
  const list = getSavedMarginScenarios();
  const item = list[idx];
  if (!item || !item.fields) return;
  MM_FIELD_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el && item.fields[id] !== undefined) {
      el.value = item.fields[id];
    }
  });
  if (typeof calcVolumetricWeight === 'function') calcVolumetricWeight(false);
  calcMargin();
}

function deleteSavedMarginScenario(idx, evt) {
  if (evt && evt.stopPropagation) evt.stopPropagation();
  const list = getSavedMarginScenarios();
  list.splice(idx, 1);
  try {
    localStorage.setItem(MM_SAVED_KEY, JSON.stringify(list));
  } catch (e) {}
  renderSavedMarginBar();
}


function toggleNav() {
  const nav = document.getElementById('siteNav');
  if (nav) nav.classList.toggle('open');
}

function getPostWordCount(post) {
  if (!post) return 0;
  if (post.wordCount) return post.wordCount;
  const raw = post.bodyHtml || (Array.isArray(post.content) ? post.content.join(' ') : (post.content || post.body || ''));
  const text = String(raw).replace(/<[^>]+>/g, ' ').trim();
  return text ? text.split(/\s+/).length : 0;
}

function getPostBodyHtml(post) {
  if (!post) return '';
  if (post.bodyHtml) return post.bodyHtml;
  if (post.contentHtml) return post.contentHtml;
  const raw = post.content || post.body || '';
  if (Array.isArray(raw)) {
    return raw.map(p => `<p>${escapeHtml(p)}</p>`).join('');
  }
  return String(raw);
}

function renderPostCard(post) {
  const safeSlug = encodeURIComponent(post.slug || '');
  const articleHref = `articles/${safeSlug}.html`;
  const safeImg = post.image ? escapeHtml(post.image) : '';
  const safeTitle = escapeHtml(post.title || '');
  const safeCat = escapeHtml(post.category || '');
  const safeExcerpt = escapeHtml(post.excerpt || '');
  const safeDate = escapeHtml(post.date || '');
  const safeRead = escapeHtml(post.readTime || '');
  return `
    <article class="card post-card">
      <div>
        ${safeImg ? `<a href="${articleHref}"><img src="${safeImg}" alt="${safeTitle}" class="post-card-thumb" loading="lazy" /></a>` : ''}
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
          <span class="card-tag" style="margin:0;">${safeCat}</span>
          ${(post.aiVideoKey) ? `<span class="mini-badge">&#9654; AI Video + Guide</span>` : ''}
        </div>
        <h3><a href="${articleHref}">${safeTitle}</a></h3>
        <p class="muted">${safeExcerpt}</p>
      </div>
      <div class="post-meta">
        <span>${safeDate} &bull; ${safeRead}</span>
        <a href="${articleHref}" class="read-link">Read Guide &rarr;</a>
      </div>
    </article>
  `;
}

const homeGrid = document.getElementById('homePostsGrid');
if (homeGrid && window.KITEDESK_POSTS) {
  homeGrid.innerHTML = window.KITEDESK_POSTS.slice(0, 3).map(renderPostCard).join('');
}

let activeCategory = 'All';
function filterPosts(cat, btn) {
  activeCategory = cat;
  document.querySelectorAll('#journalFilters .pill').forEach(p => p.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderJournalPage();
}

function applyJournalKeyword(kw) {
  const input = document.getElementById('journalSearch');
  if (!input) return;
  input.value = (input.value.trim().toLowerCase() === kw.toLowerCase()) ? '' : kw;
  renderJournalPage();
}

function resetJournalFilters() {
  const input = document.getElementById('journalSearch');
  if (input) input.value = '';
  const allBtn = document.querySelector('#journalFilters .pill');
  filterPosts('All', allBtn);
}

function renderJournalPage() {
  const grid = document.getElementById('journalGrid');
  if (!grid || !window.KITEDESK_POSTS) return;
  const total = window.KITEDESK_POSTS.length;
  const rawQuery = (document.getElementById('journalSearch')?.value || '').trim();
  const q = rawQuery.toLowerCase();
  const filtered = window.KITEDESK_POSTS.filter(p => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory || (p.category || '').toLowerCase().includes(activeCategory.toLowerCase());
    if (!q) return matchCat;
    const bodyPlain = (typeof getPostBodyHtml === 'function' ? getPostBodyHtml(p) : (p.content || '')).replace(/<[^>]+>/g, ' ').toLowerCase();
    const matchQ = p.title.toLowerCase().includes(q) ||
      (p.excerpt || '').toLowerCase().includes(q) ||
      (p.category || '').toLowerCase().includes(q) ||
      bodyPlain.includes(q);
    return matchCat && matchQ;
  });
  const counterEl = document.getElementById('playbookCounter');
  if (counterEl) {
    counterEl.textContent = `Showing ${filtered.length} of ${total} Playbooks`;
  }
  grid.innerHTML = filtered.length
    ? filtered.map(renderPostCard).join('')
    : `<div class="muted" style="grid-column:1/-1;padding:24px;border:1px dashed var(--border-strong);border-radius:12px;">No matching playbooks found${rawQuery ? ` for "${escapeHtml(rawQuery)}"` : ''}. <button type="button" class="pill" style="margin-left:8px;" onclick="resetJournalFilters()">Reset Filters</button></div>`;
}
renderJournalPage();

const renderJournal = renderJournalPage;

function openArticleModal(slugOrIndex) {
  if (!window.KITEDESK_POSTS || !window.KITEDESK_POSTS.length) return;
  let matched = null;
  let notFoundSlug = '';
  if (typeof slugOrIndex === 'number') {
    matched = window.KITEDESK_POSTS[slugOrIndex];
  } else if (slugOrIndex) {
    matched = window.KITEDESK_POSTS.find(p => p.slug === slugOrIndex);
    if (!matched) notFoundSlug = String(slugOrIndex);
  }
  const post = matched || window.KITEDESK_POSTS[0];
  if (!post) return;
  const articleBodyEl = document.getElementById('articleBody');
  if (!articleBodyEl) {
    window.location.href = `post.html?slug=${encodeURIComponent(post.slug)}`;
    return;
  }
  const wc = getPostWordCount(post);
  document.title = `${post.title} — KiteDesk Studio`;
  const postUrl = `https://srivastavt37-sys.github.io/kitedesk-web/articles/${encodeURIComponent(post.slug)}.html`;
  const descText = post.excerpt || `${post.title} — Plain-English playbook by KiteDesk Studio.`;
  const metaDescEl = document.getElementById('metaDescription');
  if (metaDescEl) metaDescEl.setAttribute('content', descText);
  const canonEl = document.getElementById('canonicalLink');
  if (canonEl) canonEl.setAttribute('href', postUrl);
  const schemaEl = document.getElementById('blogPostingSchema');
  if (schemaEl) {
    const parsedDate = Date.parse(post.date || '');
    const isoDate = !isNaN(parsedDate) ? new Date(parsedDate).toISOString().slice(0, 10) : '2026-11-21';
    schemaEl.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": post.title,
      "description": descText,
      "datePublished": isoDate,
      "dateModified": isoDate,
      "author": { "@type": "Organization", "name": "KiteDesk Studio" },
      "publisher": {
        "@type": "Organization",
        "name": "KiteDesk Studio",
        "logo": { "@type": "ImageObject", "url": "https://srivastavt37-sys.github.io/kitedesk-web/images/logo.jpg" }
      },
      "image": post.image ? `https://srivastavt37-sys.github.io/kitedesk-web/${post.image}` : "https://srivastavt37-sys.github.io/kitedesk-web/images/kitedesk-hero.jpg",
      "mainEntityOfPage": { "@type": "WebPage", "@id": postUrl }
    });
  }
  const missingBanner = notFoundSlug
    ? `<div class="article-callout" style="margin-top:0;margin-bottom:18px;">Requested playbook <code>${escapeHtml(notFoundSlug)}</code> was not found. Showing our latest featured playbook below.</div>`
    : '';
  articleBodyEl.innerHTML = `
    ${missingBanner}
    <span class="card-tag">${escapeHtml(post.category)}</span>
    <h1>${escapeHtml(post.title)}</h1>
    <div class="post-meta" style="margin-bottom:16px;">${escapeHtml(post.date)} &bull; ${escapeHtml(post.readTime)} ${wc ? `&bull; ${escapeHtml(wc)} words` : ''} &bull; Plain-English Playbook</div>
    ${post.image ? `<img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.title)}" class="article-hero-img" />` : ''}
    ${(post.aiVideoKey && typeof window.renderAiVideoPlayer === 'function') ? `
          <div style="margin: 0 0 28px 0;">
            <span class="inv-badge" style="margin-bottom:8px;">WATCH OUR ORIGINAL AI-NARRATED WALKTHROUGH</span>
            ${window.renderAiVideoPlayer(post.aiVideoKey || "kitedesk-studio", post.videoCaption || post.title)}
          </div>` : ''}
    ${getPostBodyHtml(post)}
    <div style="margin-top:32px;padding-top:20px;border-top:2px solid var(--border);display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
      <strong>Use the free KiteDesk tools mentioned in this guide:</strong>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <a href="billfold.html" class="btn btn-sm btn-primary">BillFold Invoicing</a>
        <a href="tapping.html" class="btn btn-sm btn-outline">TapPing WhatsApp QR</a>
        <a href="marginmint.html" class="btn btn-sm btn-outline">MarginMint Profit Lab</a>
        <a href="copycraft.html" class="btn btn-sm btn-outline">CopyCraft Bio &amp; SERP</a>
      </div>
    </div>
  `;
  if (typeof window.initAiVideoPlayers === 'function') {
    window.initAiVideoPlayers(articleBodyEl);
  }
}

const articleBody = document.getElementById('articleBody');
if (articleBody) {
  if (articleBody.dataset.staticArticle === 'true') {
    const videoSlot = articleBody.querySelector('.ai-video-slot');
    if (videoSlot && typeof window.renderAiVideoPlayer === 'function') {
      const vKey = videoSlot.getAttribute('data-video-key') || 'kitedesk-studio';
      const vTitle = videoSlot.getAttribute('data-video-title') || '';
      videoSlot.innerHTML = window.renderAiVideoPlayer(vKey, vTitle);
    }
    if (typeof window.initAiVideoPlayers === 'function') {
      window.initAiVideoPlayers(articleBody);
    }
  } else if (window.KITEDESK_POSTS) {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    openArticleModal(slug);
  }
}

/* 1. BILLFOLD — GST INVOICE, AMOUNT IN WORDS, SAVED HISTORY & UPI QR ENGINE */
let invoiceItems = [
  { desc: 'Handcrafted Jooti Pair — Festive Edition', qty: 2, rate: 1450 },
  { desc: 'Express Courier & Gift Packaging', qty: 1, rate: 150 }
];
try {
  const savedInv = localStorage.getItem('bf_items');
  if (savedInv) {
    const parsed = JSON.parse(savedInv);
    if (Array.isArray(parsed) && parsed.length) invoiceItems = parsed;
  }
} catch (e) {}

const DEFAULT_SAVED_INVOICES = [
  {
    num: 'INV-2026-104',
    from: 'KiteDesk Crafts',
    fromGstin: '09AABCK7741P1Z2',
    to: 'Aarav Retail Pvt Ltd',
    toGstin: '09XYZAB5678G1Z2',
    currency: '₹',
    discount: 0,
    taxMode: 'cgst_sgst',
    tax: 12,
    upi: 'merchant@upi',
    notes: 'Scan the UPI QR code to pay instantly, or remit via NEFT within 7 days.',
    items: [
      { desc: 'Handcrafted Jooti Pair — Festive Edition', qty: 2, rate: 1450 },
      { desc: 'Express Courier & Gift Packaging', qty: 1, rate: 150 }
    ],
    total: 3416
  },
  {
    num: 'B2B-2026-041',
    from: 'KiteDesk Digital Labs LLP',
    fromGstin: '09AABCK7741P1Z2',
    to: 'Vanguard D2C Foods Pvt Ltd',
    toGstin: '27AAACV5519R1Z6',
    currency: '₹',
    discount: 0,
    taxMode: 'igst',
    tax: 18,
    upi: 'kitedesklabs@hdfcbank',
    notes: 'Inter-State B2B supply (18% IGST). Eligible for full GSTR-2B Input Tax Credit.',
    items: [
      { desc: 'Performance Ads & Local SEO Retainer (SAC 998361)', qty: 1, rate: 35000 }
    ],
    total: 41300
  }
];

function getSavedInvoicesList() {
  try {
    const raw = localStorage.getItem('bf_saved_invoices');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
    localStorage.setItem('bf_saved_invoices', JSON.stringify(DEFAULT_SAVED_INVOICES));
    return DEFAULT_SAVED_INVOICES.slice();
  } catch (e) {
    return DEFAULT_SAVED_INVOICES.slice();
  }
}

function renderSavedInvoicesBar() {
  const container = document.getElementById('bfSavedList');
  if (!container) return;
  const list = getSavedInvoicesList();
  if (!list.length) {
    container.innerHTML = '<span class="muted" style="font-size:0.76rem;">No saved bills yet. Click "Save Current Bill" to store up to 8 invoices locally.</span>';
    return;
  }
  container.innerHTML = list.map((inv, idx) => {
    const safeNum = escapeHtml(inv.num || 'INV');
    const safeTo = escapeHtml((inv.to || 'Client').slice(0, 20));
    const safeCur = escapeHtml(inv.currency || '₹');
    const safeTot = Number(inv.total || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });
    return `
      <span class="bf-saved-chip" onclick="loadSavedInvoice(${idx})" title="Click to load ${safeNum}">
        <span>${safeNum} &bull; ${safeTo} (${safeCur}${escapeHtml(safeTot)})</span>
        <button type="button" class="bf-saved-del" onclick="deleteSavedInvoice(${idx}, event)" aria-label="Delete saved invoice ${safeNum}" title="Remove saved invoice">&times;</button>
      </span>
    `;
  }).join('');
}

function saveInvoiceToHistory() {
  if (!document.getElementById('invoicePreview')) return;
  const cur = document.getElementById('invCurrency')?.value || '₹';
  const taxRate = Number(document.getElementById('invTax')?.value) || 0;
  const taxMode = document.getElementById('invTaxMode')?.value || 'cgst_sgst';
  const discount = Math.max(0, Number(document.getElementById('invDiscount')?.value) || 0);
  const shipping = Math.max(0, Number(document.getElementById('invShipping')?.value) || 0);
  const sub = invoiceItems.reduce((acc, i) => acc + (Number(i.qty) || 0) * (Number(i.rate) || 0), 0);
  const taxable = Math.max(0, sub - discount) + shipping;
  const taxAmt = (taxMode === 'none' || taxRate === 0) ? 0 : taxable * (taxRate / 100);
  const rawTotal = Math.round((taxable + taxAmt) * 100) / 100;
  const roundOffEnabled = Boolean(document.getElementById('invRoundOff')?.checked);
  const total = roundOffEnabled ? Math.round(rawTotal) : rawTotal;
  const roundDiff = Math.round((total - rawTotal) * 100) / 100;

  const entry = {
    date: document.getElementById('invDate')?.value || new Date().toISOString().slice(0, 10),
    docType: document.getElementById('invDocType')?.value || 'TAX INVOICE',
    num: (document.getElementById('invNum')?.value || 'INV-2026-001').trim(),
    from: document.getElementById('invFrom')?.value || 'Your Business',
    fromGstin: document.getElementById('invFromGstin')?.value || '',
    to: document.getElementById('invTo')?.value || 'Customer',
    toGstin: document.getElementById('invToGstin')?.value || '',
    currency: cur,
    discount: discount,
    shipping: shipping,
    paymentTerms: document.getElementById('invPaymentTerms')?.value ?? '15',
    taxMode: taxMode,
    tax: taxRate,
    tdsRate: Number(document.getElementById('invTdsRate')?.value) || 0,
    roundOff: roundOffEnabled,
    advancePaid: Math.max(0, Number(document.getElementById('invAdvancePaid')?.value) || 0),
    advancePct: Math.min(100, Math.max(0, Number(document.getElementById('invAdvancePct')?.value) || 0)),
    upi: (document.getElementById('invUpi')?.value || '').trim(),
    notes: document.getElementById('invNotes')?.value || '',
    items: invoiceItems.map(i => ({ desc: String(i.desc || ''), qty: Number(i.qty) || 0, rate: Number(i.rate) || 0 })),
    total: total
  };

  const list = getSavedInvoicesList().filter(item => item.num !== entry.num);
  list.unshift(entry);
  const trimmed = list.slice(0, 8);
  try {
    localStorage.setItem('bf_saved_invoices', JSON.stringify(trimmed));
  } catch (e) {}
  renderSavedInvoicesBar();
}

function loadSavedInvoice(idx) {
  const list = getSavedInvoicesList();
  const p = list[idx];
  if (!p) return;
  if (p.date && document.getElementById('invDate')) document.getElementById('invDate').value = p.date;
  if (document.getElementById('invPaymentTerms')) document.getElementById('invPaymentTerms').value = String(p.paymentTerms ?? '15');
  if (document.getElementById('invDocType')) document.getElementById('invDocType').value = p.docType || 'TAX INVOICE';
  if (document.getElementById('invRoundOff')) document.getElementById('invRoundOff').checked = p.roundOff !== undefined ? Boolean(p.roundOff) : true;
  if (document.getElementById('invFrom')) document.getElementById('invFrom').value = p.from || '';
  if (document.getElementById('invFromGstin')) document.getElementById('invFromGstin').value = p.fromGstin || '';
  if (document.getElementById('invTo')) document.getElementById('invTo').value = p.to || '';
  if (document.getElementById('invToGstin')) document.getElementById('invToGstin').value = p.toGstin || '';
  if (document.getElementById('invNum')) document.getElementById('invNum').value = p.num || '';
  if (document.getElementById('invCurrency')) document.getElementById('invCurrency').value = p.currency || '₹';
  if (document.getElementById('invDiscount')) document.getElementById('invDiscount').value = p.discount || 0;
  if (document.getElementById('invShipping')) document.getElementById('invShipping').value = p.shipping || 0;
  if (document.getElementById('invAdvancePaid')) document.getElementById('invAdvancePaid').value = p.advancePaid || 0;
  if (document.getElementById('invAdvancePct')) document.getElementById('invAdvancePct').value = String(p.advancePct ?? 0);
  if (document.getElementById('invTaxMode')) document.getElementById('invTaxMode').value = p.taxMode || 'cgst_sgst';
  if (document.getElementById('invTax')) document.getElementById('invTax').value = p.tax ?? 12;
  if (document.getElementById('invTdsRate')) document.getElementById('invTdsRate').value = String(p.tdsRate ?? 0);
  if (document.getElementById('invUpi')) document.getElementById('invUpi').value = p.upi || '';
  if (document.getElementById('invNotes')) document.getElementById('invNotes').value = p.notes || '';
  if (Array.isArray(p.items) && p.items.length) {
    invoiceItems = p.items.map(i => ({ desc: String(i.desc || ''), qty: Number(i.qty) || 0, rate: Number(i.rate) || 0 }));
  }
  renderInvoiceInputs();
  renderInvoice();
}

function deleteSavedInvoice(idx, ev) {
  if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
  const list = getSavedInvoicesList();
  list.splice(idx, 1);
  try {
    localStorage.setItem('bf_saved_invoices', JSON.stringify(list));
  } catch (e) {}
  renderSavedInvoicesBar();
}

function clearSavedInvoices() {
  try {
    localStorage.setItem('bf_saved_invoices', '[]');
  } catch (e) {}
  renderSavedInvoicesBar();
  setBackupStatus('Cleared saved sales register from browser storage.', false);
}
window.clearSavedInvoices = clearSavedInvoices;

function setBackupStatus(msg, isError) {
  const el = document.getElementById('bfBackupStatus');
  if (!el) return;
  el.textContent = msg;
  el.style.display = 'block';
  el.style.color = isError ? '#b91c1c' : '#0f766e';
}

function exportSavedInvoicesJson() {
  const list = getSavedInvoicesList();
  if (!list.length) {
    setBackupStatus('No saved invoices to export yet.', true);
    return;
  }
  const blob = new Blob([JSON.stringify(list, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `billfold-invoices-backup-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  setBackupStatus(`Exported ${list.length} saved invoice(s) to JSON backup.`, false);
}

function escapeCsvCell(val) {
  let s = String(val === null || val === undefined ? '' : val).replace(/\r?\n/g, ' ');
  if (/^[=+\-@\t\r]/.test(s)) {
    s = "'" + s;
  }
  if (/[",]/.test(s)) {
    s = '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

function exportSavedInvoicesCsv() {
  let list = getSavedInvoicesList();
  if (!list.length) {
    const curTaxRate = Number(document.getElementById('invTax')?.value) || 0;
    const curTaxMode = document.getElementById('invTaxMode')?.value || 'cgst_sgst';
    const curDiscount = Number(document.getElementById('invDiscount')?.value) || 0;
    const curSub = (typeof invoiceItems !== 'undefined' && Array.isArray(invoiceItems))
      ? invoiceItems.reduce((acc, i) => acc + (Number(i.qty) || 0) * (Number(i.rate) || 0), 0)
      : 0;
    const curTaxable = Math.max(0, curSub - curDiscount);
    const curTaxAmt = (curTaxMode === 'none' || curTaxRate === 0) ? 0 : curTaxable * (curTaxRate / 100);
    list = [{
      date: document.getElementById('invDate')?.value || new Date().toISOString().slice(0, 10),
      docType: document.getElementById('invDocType')?.value || 'TAX INVOICE',
      num: (document.getElementById('invNum')?.value || 'INV-2026-001').trim(),
      to: document.getElementById('invTo')?.value || 'Customer',
      toGstin: document.getElementById('invToGstin')?.value || '',
      taxMode: curTaxMode,
      tax: curTaxRate,
      discount: curDiscount,
      tdsRate: Number(document.getElementById('invTdsRate')?.value) || 0,
      advancePct: Math.min(100, Math.max(0, Number(document.getElementById('invAdvancePct')?.value) || 0)),
      items: (typeof invoiceItems !== 'undefined' && Array.isArray(invoiceItems)) ? invoiceItems : [],
      total: curTaxable + curTaxAmt
    }];
  }

  const headers = ['Date', 'DocType', 'InvoiceNo', 'Client', 'ClientGSTIN', 'TaxMode', 'TaxableBase', 'GSTTotal', 'GrandTotal', 'TDSRate', 'TDSWithheld', 'NetBankReceivable', 'AdvancePct', 'AdvanceDueNow', 'BalanceOnDispatch'];
  const lines = [headers.join(',')];

  list.forEach(inv => {
    const items = Array.isArray(inv.items) ? inv.items : [];
    const sub = items.reduce((acc, i) => acc + (Number(i.qty) || 0) * (Number(i.rate) || 0), 0);
    const discount = Math.max(0, Number(inv.discount) || 0);
    const taxableBase = Math.max(0, sub - discount);
    const taxMode = inv.taxMode || 'cgst_sgst';
    const taxRate = Number(inv.tax) || 0;
    const gstTotal = (taxMode === 'none' || taxRate === 0) ? 0 : taxableBase * (taxRate / 100);
    const grandTotal = items.length ? (taxableBase + gstTotal) : (Number(inv.total) || 0);
    const tdsRate = Math.max(0, Number(inv.tdsRate) || 0);
    const tdsWithheld = tdsRate > 0 ? taxableBase * (tdsRate / 100) : 0;
    const netBankReceivable = Math.max(0, grandTotal - tdsWithheld);
    const advPct = Math.min(100, Math.max(0, Number(inv.advancePct) || 0));
    const advDueNow = advPct > 0 ? Math.round((grandTotal * (advPct / 100)) * 100) / 100 : 0;
    const balOnDispatch = advPct > 0 ? Math.max(0, Math.round((grandTotal - advDueNow - tdsWithheld) * 100) / 100) : netBankReceivable;
    const invDate = inv.date || document.getElementById('invDate')?.value || new Date().toISOString().slice(0, 10);

    const row = [
      invDate,
      inv.docType || 'TAX INVOICE',
      inv.num || 'INV-2026-001',
      inv.to || 'Customer',
      inv.toGstin || '',
      taxMode,
      taxableBase.toFixed(2),
      gstTotal.toFixed(2),
      grandTotal.toFixed(2),
      tdsRate.toFixed(2),
      tdsWithheld.toFixed(2),
      netBankReceivable.toFixed(2),
      advPct.toFixed(0),
      advDueNow.toFixed(2),
      balOnDispatch.toFixed(2)
    ].map(escapeCsvCell);

    lines.push(row.join(','));
  });

  const csvContent = '\uFEFF' + lines.join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `billfold-sales-register-${stamp}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  setBackupStatus(`Exported ${list.length} invoice(s) to GST Sales Register CSV.`, false);
}


function importSavedInvoicesJson(ev) {
  const file = ev?.target?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    try {
      const parsed = JSON.parse(String(e.target?.result || ''));
      if (!Array.isArray(parsed)) throw new Error('Backup must be a JSON array.');
      const valid = parsed
        .filter(item => item && typeof item === 'object' && Array.isArray(item.items))
        .map(item => ({
          num: String(item.num || 'INV-2026-001').slice(0, 60),
          from: String(item.from || 'Your Business').slice(0, 120),
          fromGstin: String(item.fromGstin || '').slice(0, 20),
          to: String(item.to || 'Customer').slice(0, 120),
          toGstin: String(item.toGstin || '').slice(0, 20),
          currency: ['₹', '$', '€', '£'].includes(item.currency) ? item.currency : '₹',
          discount: Math.max(0, Number(item.discount) || 0),
          taxMode: ['cgst_sgst', 'igst', 'none'].includes(item.taxMode) ? item.taxMode : 'cgst_sgst',
          tax: Math.min(28, Math.max(0, Number(item.tax) || 0)),
          upi: String(item.upi || '').slice(0, 100),
          notes: String(item.notes || '').slice(0, 500),
          items: item.items.slice(0, 50).map(i => ({
            desc: String(i?.desc || 'Item').slice(0, 200),
            qty: Math.max(1, Number(i?.qty) || 1),
            rate: Math.max(0, Number(i?.rate) || 0)
          })),
          total: Math.max(0, Number(item.total) || 0)
        }));
      if (!valid.length) throw new Error('No valid invoices found in JSON.');
      const existing = getSavedInvoicesList();
      const merged = [...valid];
      existing.forEach(oldInv => {
        if (!merged.some(m => m.num === oldInv.num)) merged.push(oldInv);
      });
      const finalList = merged.slice(0, 12);
      localStorage.setItem('bf_saved_invoices', JSON.stringify(finalList));
      renderSavedInvoicesBar();
      setBackupStatus(`Imported ${valid.length} invoice(s). ${finalList.length} total saved locally.`, false);
    } catch (err) {
      setBackupStatus('Invalid backup file. Please select a valid BillFold JSON export.', true);
    } finally {
      if (ev?.target) ev.target.value = '';
    }
  };
  reader.readAsText(file);
}

function applyHsnQuickFill(selectEl) {
  const val = selectEl?.value || '';
  if (!val) return;
  const parts = val.split('|');
  if (parts.length < 4) return;
  const label = parts[1];
  const gstRate = Number(parts[2]) || 18;
  const defaultRate = Number(parts[3]) || 500;

  const taxInput = document.getElementById('invTax');
  const taxModeSel = document.getElementById('invTaxMode');
  if (taxInput) taxInput.value = gstRate;
  if (taxModeSel && taxModeSel.value === 'none') {
    taxModeSel.value = 'cgst_sgst';
  }

  const placeholderIdx = invoiceItems.findIndex(i => i.desc === 'New Line Item');
  if (placeholderIdx !== -1) {
    invoiceItems[placeholderIdx] = { desc: label, qty: 1, rate: defaultRate };
  } else {
    invoiceItems.push({ desc: label, qty: 1, rate: defaultRate });
  }

  selectEl.value = '';
  renderInvoiceInputs();
  renderInvoice();
}

function renderInvoiceInputs() {
  const list = document.getElementById('invoiceItemsList');
  if (!list) return;
  list.innerHTML = invoiceItems.map((item, idx) => `
    <div class="item-row">
      <input type="text" value="${escapeHtml(item.desc)}" oninput="invoiceItems[${idx}].desc=this.value;renderInvoice()" placeholder="Item or service description" />
      <input type="number" class="mono-input" value="${escapeHtml(item.qty)}" min="1" oninput="invoiceItems[${idx}].qty=Number(this.value)||0;renderInvoice()" />
      <input type="number" class="mono-input" value="${escapeHtml(item.rate)}" min="0" oninput="invoiceItems[${idx}].rate=Number(this.value)||0;renderInvoice()" />
      <button type="button" class="btn btn-sm btn-secondary" onclick="removeInvoiceItem(${idx})" title="Remove item">&times;</button>
    </div>
  `).join('');
}

function addInvoiceItem() {
  invoiceItems.push({ desc: 'New Line Item', qty: 1, rate: 500 });
  renderInvoiceInputs();
  renderInvoice();
}


function addMsmeNote() {
  const notesEl = document.getElementById('invNotes');
  if (!notesEl) return;
  const msmeClause = 'MSME Registered (Sec 43B(h)): Payable within 15 days of invoice date.';
  const current = notesEl.value.trim();
  if (!current.includes(msmeClause)) {
    notesEl.value = current ? `${current}\n${msmeClause}` : msmeClause;
  }
  renderInvoice();
}

function extractMrpBase() {
  const mrpInput = document.getElementById('bfMrpInclusive');
  const statusEl = document.getElementById('bfMrpStatus');
  const mrpVal = Number(mrpInput?.value) || 0;
  if (mrpVal <= 0) {
    if (statusEl) statusEl.textContent = 'Enter MRP > 0';
    return;
  }
  const taxMode = document.getElementById('invTaxMode')?.value || 'cgst_sgst';
  const rawRate = Number(document.getElementById('invTax')?.value) || 0;
  const taxRate = taxMode === 'none' ? 0 : rawRate;
  const baseRate = Number((mrpVal / (1 + (taxRate / 100))).toFixed(2));

  if (invoiceItems.length === 0) {
    invoiceItems.push({ desc: 'Line Item', qty: 1, rate: baseRate });
  } else {
    invoiceItems[invoiceItems.length - 1].rate = baseRate;
  }

  const cur = document.getElementById('invCurrency')?.value || '₹';
  if (statusEl) statusEl.textContent = `Base: ${cur}${baseRate.toFixed(2)} (${taxRate}% GST)`;
  renderInvoiceInputs();
  renderInvoice();
}

function removeInvoiceItem(idx) {
  if (invoiceItems.length <= 1) return;
  invoiceItems.splice(idx, 1);
  renderInvoiceInputs();
  renderInvoice();
}

const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

const GST_STATE_CODES = {
  '01': 'Jammu & Kashmir',
  '02': 'Himachal Pradesh',
  '03': 'Punjab',
  '04': 'Chandigarh',
  '05': 'Uttarakhand',
  '06': 'Haryana',
  '07': 'Delhi',
  '08': 'Rajasthan',
  '09': 'Uttar Pradesh',
  '10': 'Bihar',
  '11': 'Sikkim',
  '12': 'Arunachal Pradesh',
  '13': 'Nagaland',
  '14': 'Manipur',
  '15': 'Mizoram',
  '16': 'Tripura',
  '17': 'Meghalaya',
  '18': 'Assam',
  '19': 'West Bengal',
  '20': 'Jharkhand',
  '21': 'Odisha',
  '22': 'Chhattisgarh',
  '23': 'Madhya Pradesh',
  '24': 'Gujarat',
  '25': 'Daman & Diu',
  '26': 'Dadra & Nagar Haveli and Daman & Diu',
  '27': 'Maharashtra',
  '28': 'Andhra Pradesh (Pre-2014)',
  '29': 'Karnataka',
  '30': 'Goa',
  '31': 'Lakshadweep',
  '32': 'Kerala',
  '33': 'Tamil Nadu',
  '34': 'Puducherry',
  '35': 'Andaman & Nicobar Islands',
  '36': 'Telangana',
  '37': 'Andhra Pradesh',
  '38': 'Ladakh'
};

function updateGstinStatus(rawVal, statusId) {
  const el = document.getElementById(statusId);
  if (!el) return;
  const val = (rawVal || '').trim().toUpperCase();
  if (!val) {
    el.textContent = '';
    el.className = 'gstin-status';
    return;
  }
  if (GSTIN_REGEX.test(val)) {
    const stateCode = val.slice(0, 2);
    const stateName = GST_STATE_CODES[stateCode];
    if (stateName) {
      el.textContent = `Valid 15-char GSTIN · ${stateName} (${stateCode}) ✓`;
      el.className = 'gstin-status is-valid';
    } else {
      el.textContent = `Check GSTIN state code (${stateCode} is outside 01–38)`;
      el.className = 'gstin-status is-invalid';
    }
  } else {
    el.textContent = 'Check GSTIN format (15 chars, e.g. 27AABCU9603R1ZM)';
    el.className = 'gstin-status is-invalid';
  }
}

function incrementInvoiceNumber() {
  const input = document.getElementById('invNum');
  if (!input) return;
  const raw = (input.value || '').trim();
  const match = raw.match(/^(.*?)(\d+)$/);
  if (match) {
    const prefix = match[1];
    const numStr = match[2];
    const nextNum = String(parseInt(numStr, 10) + 1).padStart(numStr.length, '0');
    input.value = prefix + nextNum;
  } else {
    input.value = raw ? `${raw}-001` : 'INV-2026-105';
  }
  renderInvoice();
}

function duplicateInvoiceAsNext() {
  const invDateEl = document.getElementById('invDate');
  if (invDateEl) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    invDateEl.value = `${yyyy}-${mm}-${dd}`;
  }
  incrementInvoiceNumber();
}

const BF_SELLER_PROFILE_KEY = 'bf_seller_profile';

function saveSellerProfile() {
  if (!document.getElementById('invoicePreview')) return;
  const fromNameEl = document.getElementById('invFromName') || document.getElementById('invFrom');
  const fromGstinEl = document.getElementById('invFromGstin');
  const fromStateEl = document.getElementById('invFromState');
  const upiIdEl = document.getElementById('invUpiId') || document.getElementById('invUpi');
  const upiNameEl = document.getElementById('invUpiName');
  const profile = {
    fromName: fromNameEl ? fromNameEl.value : '',
    fromGstin: fromGstinEl ? fromGstinEl.value : '',
    fromState: fromStateEl ? fromStateEl.value : '',
    upiId: upiIdEl ? upiIdEl.value : '',
    upiName: upiNameEl ? upiNameEl.value : ''
  };
  try {
    localStorage.setItem(BF_SELLER_PROFILE_KEY, JSON.stringify(profile));
  } catch (e) {}
}

function restoreSellerProfile() {
  try {
    const raw = localStorage.getItem(BF_SELLER_PROFILE_KEY);
    if (!raw) return;
    const p = JSON.parse(raw);
    if (!p || typeof p !== 'object') return;
    if (p.fromName !== undefined) {
      if (document.getElementById('invFromName')) document.getElementById('invFromName').value = p.fromName;
      if (document.getElementById('invFrom')) document.getElementById('invFrom').value = p.fromName;
    }
    if (p.fromGstin !== undefined && document.getElementById('invFromGstin')) {
      document.getElementById('invFromGstin').value = p.fromGstin;
    }
    if (p.fromState !== undefined && document.getElementById('invFromState')) {
      document.getElementById('invFromState').value = p.fromState;
    }
    if (p.upiId !== undefined) {
      if (document.getElementById('invUpiId')) document.getElementById('invUpiId').value = p.upiId;
      if (document.getElementById('invUpi')) document.getElementById('invUpi').value = p.upiId;
    }
    if (p.upiName !== undefined && document.getElementById('invUpiName')) {
      document.getElementById('invUpiName').value = p.upiName;
    }
  } catch (e) {}
}

function renderInvoice() {
  if (!document.getElementById('invoicePreview')) return;
  const cur = document.getElementById('invCurrency')?.value || '₹';
  const safeCur = escapeHtml(cur);
  const taxRate = Number(document.getElementById('invTax')?.value) || 0;
  const taxMode = document.getElementById('invTaxMode')?.value || 'cgst_sgst';
  const discount = Math.max(0, Number(document.getElementById('invDiscount')?.value) || 0);
  const shipping = Math.max(0, Number(document.getElementById('invShipping')?.value) || 0);
  const fromName = document.getElementById('invFrom')?.value || 'Your Business';
  const fromGstin = document.getElementById('invFromGstin')?.value || '';
  const toName = document.getElementById('invTo')?.value || 'Customer';
  const toGstin = document.getElementById('invToGstin')?.value || '';
  updateGstinStatus(fromGstin, 'invFromGstinStatus');
  updateGstinStatus(toGstin, 'invToGstinStatus');
  const upiId = (document.getElementById('invUpi')?.value || '').trim();
  saveSellerProfile();

  const docType = document.getElementById('invDocType')?.value || 'TAX INVOICE';
  const prevDocTypeEl = document.getElementById('prevDocType');
  if (prevDocTypeEl) prevDocTypeEl.textContent = docType;
  const copyLabel = document.getElementById('invCopyLabel')?.value || 'Original for Recipient';
  const prevCopyLabelEl = document.getElementById('prevCopyLabel');
  if (prevCopyLabelEl) prevCopyLabelEl.textContent = copyLabel;
  document.getElementById('prevFrom').textContent = fromName;
  document.getElementById('prevFromGstin').textContent = fromGstin ? `GSTIN: ${fromGstin}` : '';
  document.getElementById('prevTo').textContent = toName;
  document.getElementById('prevToGstin').textContent = toGstin ? `GSTIN: ${toGstin}` : '';
  const invNumVal = (document.getElementById('invNum')?.value || 'INV-2026-001').trim() || 'INV-2026-001';
  document.getElementById('prevNum').textContent = invNumVal;
  const invDateEl = document.getElementById('invDate');
  let baseDate = new Date();
  if (invDateEl && /^\d{4}-\d{2}-\d{2}$/.test(invDateEl.value)) {
    const [y, m, d] = invDateEl.value.split('-').map(Number);
    baseDate = new Date(y, m - 1, d);
  }
  document.getElementById('prevDate').textContent = baseDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  const termsRaw = document.getElementById('invPaymentTerms')?.value;
  const termsDays = (termsRaw !== undefined && termsRaw !== '') ? Math.max(0, Number(termsRaw) || 0) : 15;
  const dueDate = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + termsDays);
  const dueDateStr = dueDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  const termsLabel = termsDays === 0 ? 'Due on Receipt' : termsDays === 45 ? 'MSME 45d · Sec 43B(h)' : `Net ${termsDays}d`;
  window._currentBillfoldDueDateText = dueDateStr;
  window._currentBillfoldTermsLabel = termsLabel;
  const prevDueDateEl = document.getElementById('prevDueDate');
  if (prevDueDateEl) {
    prevDueDateEl.textContent = termsDays === 0 ? `Due: On Receipt (${dueDateStr})` : `Due: ${dueDateStr} (${termsLabel})`;
  }
  const advancePct = Math.min(100, Math.max(0, Number(document.getElementById('invAdvancePct')?.value) || 0));
  const settleLabelEl = document.getElementById('prevSettlementLabel');
  if (settleLabelEl) {
    if (advancePct === 100) {
      settleLabelEl.textContent = '100% Prepaid';
    } else if (advancePct > 0) {
      settleLabelEl.textContent = `${advancePct}% Advance · Balance on Dispatch`;
    } else {
      settleLabelEl.textContent = termsLabel;
    }
  }
  document.getElementById('prevNotes').textContent = document.getElementById('invNotes')?.value || '';

  let sub = 0;
  document.getElementById('prevItemsBody').innerHTML = invoiceItems.map(i => {
    const qty = Number(i.qty) || 0;
    const rate = Number(i.rate) || 0;
    const amt = qty * rate;
    sub += amt;
    return `<tr><td>${escapeHtml(i.desc)}</td><td class="mono-val">${escapeHtml(qty)}</td><td class="mono-val">${safeCur}${escapeHtml(rate.toFixed(2))}</td><td>${safeCur}${escapeHtml(amt.toFixed(2))}</td></tr>`;
  }).join('');

  const taxable = Math.max(0, sub - discount) + shipping;
  const taxAmt = (taxMode === 'none' || taxRate === 0) ? 0 : taxable * (taxRate / 100);
  const rawTotal = Math.round((taxable + taxAmt) * 100) / 100;
  const roundOffEnabled = Boolean(document.getElementById('invRoundOff')?.checked);
  const total = roundOffEnabled ? Math.round(rawTotal) : rawTotal;
  const roundDiff = Math.round((total - rawTotal) * 100) / 100;

  document.getElementById('prevSub').textContent = `${cur}${sub.toFixed(2)}`;
  const discRow = document.getElementById('prevDiscRow');
  if (discRow) {
    discRow.style.display = discount > 0 ? 'flex' : 'none';
    document.getElementById('prevDisc').textContent = `-${cur}${discount.toFixed(2)}`;
  }

  const shipRow = document.getElementById('prevShipRow');
  if (shipRow) {
    shipRow.style.display = shipping > 0 ? 'flex' : 'none';
    const shipEl = document.getElementById('prevShip');
    if (shipEl) shipEl.textContent = `${cur}${shipping.toFixed(2)}`;
  }

  const taxBox = document.getElementById('prevTaxBreakdown');
  if (taxBox) {
    const _fc = (document.getElementById('invFromGstin')?.value || '').trim().slice(0, 2);
    const _tc = (document.getElementById('invToGstin')?.value || '').trim().slice(0, 2);
    const _autoIgst = taxMode === 'igst' || (taxMode === 'cgst_sgst' && /^\d{2}$/.test(_fc) && /^\d{2}$/.test(_tc) && _fc !== _tc);
    if (taxRate === 0 || taxMode === 'none') {
      taxBox.innerHTML = `<div><span>Tax (0%)</span><strong>${safeCur}0.00</strong></div>`;
    } else if (!_autoIgst) {
      const halfRate = (taxRate / 2).toFixed(1).replace('.0', '');
      const halfAmt = (taxAmt / 2).toFixed(2);
      taxBox.innerHTML = `
        <div><span>CGST (${escapeHtml(halfRate)}%)</span><strong>${safeCur}${escapeHtml(halfAmt)}</strong></div>
        <div><span>SGST (${escapeHtml(halfRate)}%)</span><strong>${safeCur}${escapeHtml(halfAmt)}</strong></div>
      `;
    } else {
      taxBox.innerHTML = `<div><span>IGST (${escapeHtml(taxRate)}%)</span><strong>${safeCur}${escapeHtml(taxAmt.toFixed(2))}</strong></div>`;
    }
  }

  const roundRow = document.getElementById('prevRoundRow');
  const roundAmtEl = document.getElementById('prevRoundAmt');
  if (roundRow && roundAmtEl) {
    if (roundOffEnabled && Math.abs(roundDiff) >= 0.005) {
      roundRow.style.display = 'flex';
      const sign = roundDiff > 0 ? '+' : '-';
      roundAmtEl.textContent = `${sign}${cur}${Math.abs(roundDiff).toFixed(2)}`;
    } else {
      roundRow.style.display = 'none';
    }
  }

  document.getElementById('prevTotal').textContent = `${cur}${total.toFixed(2)}`;

  const advancePaid = Math.max(0, Number(document.getElementById('invAdvancePaid')?.value) || 0);
  const balancePayable = Math.max(0, Math.round((total - advancePaid) * 100) / 100);
  window._currentBillfoldAdvancePaid = advancePaid;
  window._currentBillfoldBalancePayable = balancePayable;
  window._currentBillfoldCurrency = cur;
  const advRow = document.getElementById('prevAdvanceRow');
  const balRow = document.getElementById('prevBalanceRow');
  if (advRow && balRow) {
    if (advancePaid > 0) {
      advRow.style.display = 'flex';
      balRow.style.display = 'flex';
      const advAmtEl = document.getElementById('prevAdvanceAmt');
      if (advAmtEl) advAmtEl.textContent = `-${cur}${advancePaid.toFixed(2)}`;
      const balTotEl = document.getElementById('prevBalanceTotal');
      if (balTotEl) balTotEl.textContent = `${cur}${balancePayable.toFixed(2)}`;
    } else {
      advRow.style.display = 'none';
      balRow.style.display = 'none';
    }
  }

  const tdsRate = Math.max(0, Number(document.getElementById('invTdsRate')?.value) || 0);
  const tdsAmt = tdsRate > 0 ? taxable * (tdsRate / 100) : 0;
  const payableBeforeTds = advancePaid > 0 ? balancePayable : total;
  const netReceivable = Math.max(0, payableBeforeTds - tdsAmt);
  const tdsSectionMap = {
    '0.1': 'Sec 194O (E-Com)',
    '1': 'Sec 194C (Ind/HUF)',
    '2': 'Sec 194C (Co./Firm)',
    '5': 'Sec 194H (Comm.)',
    '10': 'Sec 194J (Prof./Tech)'
  };
  const tdsSectionLabel = tdsSectionMap[String(tdsRate)] || 'TDS';
  window._currentBillfoldTdsRate = tdsRate;
  window._currentBillfoldTdsAmt = tdsAmt;
  window._currentBillfoldNetReceivable = netReceivable;
  const tdsRow = document.getElementById('prevTdsRow');
  const netRow = document.getElementById('prevNetRow');
  if (tdsRow && netRow) {
    if (tdsRate > 0) {
      tdsRow.style.display = 'flex';
      netRow.style.display = 'flex';
      const tdsLabelEl = document.getElementById('prevTdsLabel');
      if (tdsLabelEl) tdsLabelEl.textContent = `TDS ${tdsSectionLabel} (${tdsRate}%)`;
      const tdsAmtEl = document.getElementById('prevTdsAmt');
      if (tdsAmtEl) tdsAmtEl.textContent = `-${cur}${tdsAmt.toFixed(2)}`;
      const netTotEl = document.getElementById('prevNetTotal');
      if (netTotEl) netTotEl.textContent = `${cur}${netReceivable.toFixed(2)}`;
    } else {
      tdsRow.style.display = 'none';
      netRow.style.display = 'none';
    }
  }
  const tdsGuardEl = document.getElementById('bfTdsReceivableGuard');
  if (tdsGuardEl) {
    if (tdsRate > 0 && cur === '₹' && total > 0) {
      const fmtTaxable = taxable.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const fmtTds = tdsAmt.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const fmtNet = netReceivable.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const msme43bhNote = 'MSME Sec 43B(h) 45-Day Reminder: Collect net receivable within 45 days (15 days if no written agreement) and match buyer TDS deposit in Form 26AS / AIS.';
      tdsGuardEl.style.display = 'block';
      tdsGuardEl.innerHTML = `<strong>TDS Deduction (${escapeHtml(tdsSectionLabel)} @ ${escapeHtml(tdsRate)}%) &amp; Net Bank Receivable Guard:</strong> TDS on taxable value (₹${escapeHtml(fmtTaxable)}, excl. GST) = <strong>-₹${escapeHtml(fmtTds)}</strong> withheld. <strong>Net Bank Receivable After TDS: ₹${escapeHtml(fmtNet)}</strong>. ${escapeHtml(msme43bhNote)}`;
      window._currentBillfoldTdsGuardText = `TDS (${tdsSectionLabel} @ ${tdsRate}% on taxable ₹${fmtTaxable}): -₹${fmtTds} | Net Bank Receivable After TDS: ₹${fmtNet}. ${msme43bhNote}`;
    } else {
      tdsGuardEl.style.display = 'none';
      tdsGuardEl.textContent = '';
      window._currentBillfoldTdsGuardText = '';
    }
  }

  const advanceDueNow = advancePct > 0 ? Math.round((total * (advancePct / 100)) * 100) / 100 : 0;
  const balDispatchBeforeTds = Math.max(0, Math.round((total - advanceDueNow) * 100) / 100);
  const balDispatchAfterTds = Math.max(0, Math.round((balDispatchBeforeTds - tdsAmt) * 100) / 100);
  window._currentBillfoldAdvancePct = advancePct;
  window._currentBillfoldAdvanceDueNow = advanceDueNow;
  window._currentBillfoldBalanceOnDispatch = balDispatchAfterTds;

  const advSplitRow = document.getElementById('prevAdvSplitRow');
  const balDispRow = document.getElementById('prevBalDispatchRow');
  if (advSplitRow && balDispRow) {
    if (advancePct > 0 && total > 0) {
      advSplitRow.style.display = 'flex';
      const lbl = document.getElementById('prevAdvSplitLabel');
      if (lbl) lbl.textContent = advancePct === 100 ? 'Prepaid Due Now (100%)' : `Advance Due Now (${advancePct}%)`;
      const amtEl = document.getElementById('prevAdvSplitAmt');
      if (amtEl) amtEl.textContent = `${cur}${advanceDueNow.toFixed(2)}`;
      if (advancePct < 100) {
        balDispRow.style.display = 'flex';
        const balDispEl = document.getElementById('prevBalDispatchAmt');
        if (balDispEl) balDispEl.textContent = `${cur}${balDispatchAfterTds.toFixed(2)}`;
      } else {
        balDispRow.style.display = 'none';
      }
    } else {
      advSplitRow.style.display = 'none';
      balDispRow.style.display = 'none';
    }
  }

  const advGuardEl = document.getElementById('bfAdvanceDepositGuard');
  if (advGuardEl) {
    if (advancePct > 0 && total > 0) {
      const fmtAdv = advanceDueNow.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const fmtBalDisp = balDispatchAfterTds.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const fmtTdsDed = tdsAmt.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const tdsClause = tdsRate > 0 ? ` (after ${cur}${fmtTdsDed} TDS)` : '';
      const gstAdvNote = 'GST-on-Advance Note: Services (SAC) trigger GST on advance receipt via Receipt Voucher (GSTR-1 Table 11A); Goods (HSN) are exempt on advances under Notif. 66/2017-CT (taxed at dispatch).';
      advGuardEl.style.display = 'block';
      advGuardEl.innerHTML = `<strong>Advance Deposit Split (${escapeHtml(advancePct)}%) &amp; Balance-on-Dispatch Guard:</strong> Advance Due Now = <strong>${safeCur}${escapeHtml(fmtAdv)}</strong>. Balance Due on Dispatch / Completion${escapeHtml(tdsClause)} = <strong>${safeCur}${escapeHtml(fmtBalDisp)}</strong>. ${escapeHtml(gstAdvNote)}`;
      window._currentBillfoldAdvanceGuardText = `Advance Split (${advancePct}%): Due Now ${cur}${fmtAdv} | Balance on Dispatch${tdsClause}: ${cur}${fmtBalDisp}.`;
    } else {
      advGuardEl.style.display = 'none';
      advGuardEl.textContent = '';
      window._currentBillfoldAdvanceGuardText = '';
    }
  }

  const irnGuardEl = document.getElementById('bfIrnGuard');
  if (irnGuardEl) {
    const aatoTier = document.getElementById('bfAatoTier')?.value || 'under5cr';
    const toGstinClean = (toGstin || '').trim().toUpperCase();
    const isB2bValid = GSTIN_REGEX.test(toGstinClean);
    const fmtItc = taxAmt.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (cur === '₹' && isB2bValid && aatoTier === 'over5cr') {
      const sec122Pen = Math.max(10000, taxAmt);
      const fmtPen = sec122Pen.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      irnGuardEl.style.display = 'block';
      irnGuardEl.style.background = '#fef2f2';
      irnGuardEl.style.borderColor = '#fecaca';
      irnGuardEl.style.color = '#991b1b';
      irnGuardEl.innerHTML = `<strong>E-Invoice IRN &amp; Rule 48(4) B2B ITC-Lock Guard (IRN MANDATORY):</strong> Buyer GSTIN <strong>${escapeHtml(toGstinClean)}</strong> is B2B and supplier AATO is <strong>&ge; &#8377;5 Cr</strong>. Stamp a 64-char IRN &amp; signed QR via IRP before dispatch. Without IRN, Rule 48(5) voids this invoice: buyer loses <strong>${safeCur}${escapeHtml(fmtItc)}</strong> ITC (Sec 16(2)(aa)) &amp; seller risks <strong>${safeCur}${escapeHtml(fmtPen)}</strong> Sec 122(1)(i) penalty.`;
    } else if (cur === '₹' && isB2bValid) {
      irnGuardEl.style.display = 'block';
      irnGuardEl.style.background = '#f8fafc';
      irnGuardEl.style.borderColor = '#cbd5e1';
      irnGuardEl.style.color = '#334155';
      irnGuardEl.innerHTML = `<strong>E-Invoice IRN Guard (STANDARD B2B VALID):</strong> Supplier AATO &lt; &#8377;5 Cr &mdash; IRP IRN not required. Buyer <strong>${escapeHtml(toGstinClean)}</strong> can claim <strong>${safeCur}${escapeHtml(fmtItc)}</strong> ITC once filed in GSTR-1 by the 11th.`;
    } else {
      irnGuardEl.style.display = 'none';
      irnGuardEl.textContent = '';
    }
  }

  const wordsEl = document.getElementById('prevAmountWords');
  if (wordsEl) {
    wordsEl.textContent = numberToIndianWords(total, cur);
  }

  const gstr1El = document.getElementById('prevGstr1Bucket');
  if (gstr1El) {
    const cleanToGstin = (toGstin || '').trim().toUpperCase();
    const isValidBuyerGstin = GSTIN_REGEX.test(cleanToGstin) && Boolean(GST_STATE_CODES[cleanToGstin.slice(0, 2)]);
    let gstr1Label = 'B2CS · Table 7';
    let gstr1Title = 'GSTR-1 Table 7: Unregistered / Intra-state or Inter-state B2C supply <= ₹2,50,000';
    let gstr1Bg = '#f1f5f9';
    let gstr1Color = '#334155';
    if (isValidBuyerGstin) {
      gstr1Label = 'B2B · Table 4A';
      gstr1Title = 'GSTR-1 Table 4A: Taxable B2B supply to registered GSTIN';
      gstr1Bg = '#eff6ff';
      gstr1Color = '#1e3a8a';
    } else if (cur === '₹' && taxMode === 'igst' && total > 250000) {
      gstr1Label = 'B2CL · Table 5A';
      gstr1Title = 'GSTR-1 Table 5A: Inter-state B2C Large invoice > ₹2,50,000';
      gstr1Bg = '#fef3c7';
      gstr1Color = '#92400e';
    }
    gstr1El.textContent = gstr1Label;
    gstr1El.setAttribute('title', gstr1Title);
    gstr1El.style.background = gstr1Bg;
    gstr1El.style.color = gstr1Color;
  }

  const supplyEl = document.getElementById('prevSupplyType');
  if (supplyEl) {
    const cleanFromGstin = (fromGstin || '').trim().toUpperCase();
    const cleanToGstin = (toGstin || '').trim().toUpperCase();
    const fromCode = GSTIN_REGEX.test(cleanFromGstin) && GST_STATE_CODES[cleanFromGstin.slice(0, 2)] ? cleanFromGstin.slice(0, 2) : '';
    const toCode = GSTIN_REGEX.test(cleanToGstin) && GST_STATE_CODES[cleanToGstin.slice(0, 2)] ? cleanToGstin.slice(0, 2) : '';
    const posCode = toCode || fromCode;
    const posState = posCode ? GST_STATE_CODES[posCode] : '';
    let supplyMode = 'Intra-State CGST+SGST';
    if (taxMode === 'none' || taxRate === 0) {
      supplyMode = 'Tax Exempt / 0% GST';
    } else if (taxMode === 'igst' || (fromCode && toCode && fromCode !== toCode)) {
      supplyMode = 'Inter-State IGST';
    }
    supplyEl.textContent = posState
      ? `Place of Supply: ${posState} (${posCode}) · ${supplyMode}`
      : `Place of Supply: ${supplyMode}`;
  }

  const cleanToGstinForCompliance = (toGstin || '').trim().toUpperCase();
  const hasB2bGstin = GSTIN_REGEX.test(cleanToGstinForCompliance);
  const compBadgeEl = document.getElementById('bfComplianceBadge');
  const compLabelEl = document.getElementById('bfComplianceLabel');
  const compValueEl = document.getElementById('bfComplianceValue');

  const ewayAlertEl = document.getElementById('prevEwayAlert');
  if (ewayAlertEl) {
    if (cur === '₹' && total >= 50000) {
      const formattedTotal = total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const modeNote = taxMode === 'igst' ? 'Inter-state dispatch (IGST): ' : '';
      const irnNote = hasB2bGstin ? ' B2B GSTIN detected: verify E-Invoice IRN if turnover ≥ ₹5 Cr.' : '';
      ewayAlertEl.style.display = 'block';
      ewayAlertEl.innerHTML = `<strong>E-Way Bill Required (GST Rule 138):</strong> ${escapeHtml(modeNote)}Consignment value is ₹${escapeHtml(formattedTotal)} (≥ ₹50,000). Generate Part-A &amp; Part-B on ewaybillgst.gov.in before dispatch to avoid Section 129 transit penalties.${escapeHtml(irnNote)}`;
      window._currentBillfoldEwayNote = hasB2bGstin
        ? `Compliance Note: Consignment ≥ ₹50,000 — E-Way Bill (Part-A & Part-B) required before dispatch; B2B GSTIN (${cleanToGstinForCompliance}) eligible for E-Invoice IRN if applicable.`
        : `Compliance Note: Consignment ≥ ₹50,000 — E-Way Bill (Part-A & Part-B) required before dispatch under GST Rule 138.`;
    } else {
      ewayAlertEl.style.display = 'none';
      ewayAlertEl.textContent = '';
      window._currentBillfoldEwayNote = '';
    }
  }

  if (compBadgeEl && compLabelEl && compValueEl) {
    if (cur === '₹' && total > 0) {
      compBadgeEl.style.display = 'flex';
      if (total >= 50000) {
        compBadgeEl.style.background = '#fff7ed';
        compBadgeEl.style.borderColor = '#fdba74';
        compBadgeEl.style.color = '#9a3412';
        compLabelEl.textContent = hasB2bGstin ? 'E-Way + B2B IRN' : 'E-Way Bill';
        compValueEl.textContent = 'Required (≥ ₹50k)';
      } else {
        compBadgeEl.style.background = '#f0fdf4';
        compBadgeEl.style.borderColor = '#bbf7d0';
        compBadgeEl.style.color = '#166534';
        compLabelEl.textContent = hasB2bGstin ? 'B2B E-Way Check' : 'E-Way Check';
        compValueEl.textContent = 'Exempt (< ₹50k)';
      }
    } else {
      compBadgeEl.style.display = 'none';
    }
  }

  const msmeGuardEl = document.getElementById('bfMsmeInterestGuard');
  const netPayableForMsme = advancePaid > 0 ? balancePayable : total;
  if (msmeGuardEl) {
    if (cur === '₹' && netPayableForMsme > 0) {
      const termsDays = Math.max(0, Number(document.getElementById('invPaymentTerms')?.value ?? 15) || 0);
      const monthlyRate = 0.195 / 12; // MSMED Act Sec 16: 3x RBI bank rate (19.5% p.a. compound monthly)
      const per30Interest = netPayableForMsme * monthlyRate;
      const fmtInterest = per30Interest.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const dueLabel = window._currentBillfoldDueDateText || (termsDays === 0 ? 'Due on Receipt' : `Net ${termsDays} Days`);
      let overdueNote = '';
      if (window._currentBillfoldDueDateText && /^\d{4}-\d{2}-\d{2}$/.test(window._currentBillfoldDueDateText)) {
        const dueMs = new Date(window._currentBillfoldDueDateText + 'T00:00:00').getTime();
        const todayMs = new Date().setHours(0, 0, 0, 0);
        const overdueDays = Math.floor((todayMs - dueMs) / 86400000);
        if (overdueDays > 0) {
          const monthsOverdue = overdueDays / 30;
          const accrued = netPayableForMsme * (Math.pow(1 + monthlyRate, monthsOverdue) - 1);
          const fmtAccrued = accrued.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          overdueNote = ` · Overdue by ${overdueDays}d (Accrued: ₹${fmtAccrued})`;
        }
      }
      msmeGuardEl.style.display = 'block';
      msmeGuardEl.innerHTML = `<strong>MSME Sec 16 Payment Guardrail:</strong> Due <strong>${escapeHtml(dueLabel)}</strong>${escapeHtml(overdueNote)}. Statutory compound monthly interest @ <strong>19.5% p.a.</strong> (3&times; RBI rate) = <strong>₹${escapeHtml(fmtInterest)}</strong> per 30 days overdue (Sec 43B(h) 45-day cap).`;
      window._currentBillfoldMsmeGuardText = `MSME Act Sec 16: 19.5% p.a. compound monthly interest (₹${fmtInterest} per 30 days overdue) applies after ${dueLabel}.`;
    } else {
      msmeGuardEl.style.display = 'none';
      msmeGuardEl.textContent = '';
      window._currentBillfoldMsmeGuardText = '';
    }
  }

  const upiWrap = document.getElementById('prevUpiWrap');
  if (upiWrap) {
    if (upiId && cur === '₹') {
      upiWrap.style.display = 'block';
      const useAdvDepositQr = advancePaid === 0 && advancePct > 0 && advancePct < 100 && advanceDueNow > 0;
      const upiAmount = (useAdvDepositQr ? advanceDueNow : balancePayable).toFixed(2);
      const upiNote = advancePaid > 0 ? `Balance for ${invNumVal}` : (useAdvDepositQr ? `${advancePct}% Advance ${invNumVal}` : `Invoice ${invNumVal}`);
      const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(fromName)}&am=${upiAmount}&cu=INR&tr=${encodeURIComponent(invNumVal)}&tn=${encodeURIComponent(upiNote)}`;
      window._currentBillfoldUpiUri = upiUri;
      const qrEl = document.getElementById('prevUpiQr');
      const localQr = buildQrSvgDataUri(upiUri, 120);
      if (qrEl) {
        if (localQr) {
          qrEl.src = localQr;
          qrEl.style.display = 'inline-block';
        } else {
          qrEl.removeAttribute('src');
          qrEl.style.display = 'none';
        }
      }
      document.getElementById('prevUpiId').textContent = upiId;
    } else {
      window._currentBillfoldUpiUri = '';
      upiWrap.style.display = 'none';
    }
  }

  try { localStorage.setItem('bf_items', JSON.stringify(invoiceItems)); } catch (e) {}
}


function copyBillfoldUpiLink(btn) {
  const uri = window._currentBillfoldUpiUri || '';
  if (!uri) return;
  const finish = () => {
    if (!btn) return;
    const orig = btn.textContent;
    btn.textContent = 'Copied upi://pay Link!';
    setTimeout(() => { btn.textContent = orig; }, 1600);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(uri).then(finish).catch(() => {
      const ta = document.createElement('textarea');
      ta.value = uri;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      finish();
    });
  } else {
    const ta = document.createElement('textarea');
    ta.value = uri;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    finish();
  }
}


function copyBillfoldPaymentReminder(btn) {
  const toName = (document.getElementById('invTo')?.value || 'there').trim() || 'there';
  const fromName = (document.getElementById('invFrom')?.value || 'Our Store').trim() || 'Our Store';
  const invNum = (document.getElementById('invNum')?.value || 'Invoice').trim() || 'Invoice';
  const invDate = (document.getElementById('invDate')?.value || '').trim();
  const totalText = (document.getElementById('prevTotal')?.textContent || '₹0.00').trim();
  const advPaid = Number(window._currentBillfoldAdvancePaid) || 0;
  const balPay = Number(window._currentBillfoldBalancePayable);
  const curSym = window._currentBillfoldCurrency || '₹';
  const upiId = (document.getElementById('invUpi')?.value || '').trim();
  const dueText = advPaid > 0 && Number.isFinite(balPay) ? `${curSym}${balPay.toFixed(2)}` : totalText;
  const dateNote = invDate ? ` dated ${invDate}` : '';
  const dueLine = window._currentBillfoldDueDateText
    ? `\nDue Date: ${window._currentBillfoldDueDateText}${window._currentBillfoldTermsLabel ? ` (${window._currentBillfoldTermsLabel})` : ''}`
    : '';
  const upiLine = upiId ? `\nUPI ID: ${upiId}` : '';
  const uriLine = window._currentBillfoldUpiUri ? `\nPay via UPI: ${window._currentBillfoldUpiUri}` : '';
  const advPctActive = Number(window._currentBillfoldAdvancePct) || 0;
  const advDueAmt = Number(window._currentBillfoldAdvanceDueNow) || 0;
  const effectiveDueText = (advPaid === 0 && advPctActive > 0 && advPctActive < 100 && advDueAmt > 0)
    ? `${curSym}${advDueAmt.toFixed(2)} (${advPctActive}% Advance of ${totalText})`
    : dueText;
  const advGuardLine = window._currentBillfoldAdvanceGuardText ? `\n${window._currentBillfoldAdvanceGuardText}` : '';
  const tdsLine = window._currentBillfoldTdsGuardText ? `\n${window._currentBillfoldTdsGuardText}` : '';
  const msmeLine = window._currentBillfoldMsmeGuardText ? `\n${window._currentBillfoldMsmeGuardText}` : '';
  const ewayLine = window._currentBillfoldEwayNote ? `\n${window._currentBillfoldEwayNote}` : '';
  const msg = `Hi ${toName},\n\nGentle payment reminder for Invoice ${invNum}${dateNote} from ${fromName}.${dueLine}\nAmount Due: ${effectiveDueText}${advGuardLine}${tdsLine}${upiLine}${uriLine}${msmeLine}${ewayLine}\n\nPlease share the UTR / screenshot once paid. Thank you!`;
  const finish = () => {
    if (!btn) return;
    const orig = btn.textContent;
    btn.textContent = 'Copied Reminder!';
    setTimeout(() => { btn.textContent = orig; }, 1600);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(msg).then(finish).catch(() => {});
  } else {
    const ta = document.createElement('textarea');
    ta.value = msg;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    finish();
  }
  return msg;
}
window.copyBillfoldPaymentReminder = copyBillfoldPaymentReminder;

function openBillfoldWhatsAppReminder(btn) {
  const toName = (document.getElementById('invTo')?.value || 'there').trim() || 'there';
  const fromName = (document.getElementById('invFrom')?.value || 'Our Store').trim() || 'Our Store';
  const invNum = (document.getElementById('invNum')?.value || 'Invoice').trim() || 'Invoice';
  const invDate = (document.getElementById('invDate')?.value || '').trim();
  const totalText = (document.getElementById('prevTotal')?.textContent || '₹0.00').trim();
  const advPaid = Number(window._currentBillfoldAdvancePaid) || 0;
  const balPay = Number(window._currentBillfoldBalancePayable);
  const curSym = window._currentBillfoldCurrency || '₹';
  const upiId = (document.getElementById('invUpi')?.value || '').trim();
  const dueText = advPaid > 0 && Number.isFinite(balPay) ? `${curSym}${balPay.toFixed(2)}` : totalText;
  const dateNote = invDate ? ` dated ${invDate}` : '';
  const dueLine = window._currentBillfoldDueDateText
    ? `\nDue Date: ${window._currentBillfoldDueDateText}${window._currentBillfoldTermsLabel ? ` (${window._currentBillfoldTermsLabel})` : ''}`
    : '';
  const upiLine = upiId ? `\nUPI ID: ${upiId}` : '';
  const uriLine = window._currentBillfoldUpiUri ? `\nPay via UPI: ${window._currentBillfoldUpiUri}` : '';
  const advPctActive = Number(window._currentBillfoldAdvancePct) || 0;
  const advDueAmt = Number(window._currentBillfoldAdvanceDueNow) || 0;
  const effectiveDueText = (advPaid === 0 && advPctActive > 0 && advPctActive < 100 && advDueAmt > 0)
    ? `${curSym}${advDueAmt.toFixed(2)} (${advPctActive}% Advance of ${totalText})`
    : dueText;
  const advGuardLine = window._currentBillfoldAdvanceGuardText ? `\n${window._currentBillfoldAdvanceGuardText}` : '';
  const tdsLine = window._currentBillfoldTdsGuardText ? `\n${window._currentBillfoldTdsGuardText}` : '';
  const msmeLine = window._currentBillfoldMsmeGuardText ? `\n${window._currentBillfoldMsmeGuardText}` : '';
  const ewayLine = window._currentBillfoldEwayNote ? `\n${window._currentBillfoldEwayNote}` : '';
  const msg = `Hi ${toName},\n\nGentle payment reminder for Invoice ${invNum}${dateNote} from ${fromName}.${dueLine}\nBalance Payable: ${effectiveDueText}${advGuardLine}${tdsLine}${upiLine}${uriLine}${msmeLine}${ewayLine}\n\nPlease share the UTR / screenshot once paid. Thank you!`;
  const waUrl = `https://wa.me/?text=${encodeURIComponent(msg)}`;
  window._lastBillfoldWaUrl = waUrl;
  if (typeof window.open === 'function') {
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }
  if (btn) {
    const orig = btn.textContent;
    btn.textContent = 'Opening WhatsApp...';
    setTimeout(() => { btn.textContent = orig; }, 1600);
  }
  return waUrl;
}
window.openBillfoldWhatsAppReminder = openBillfoldWhatsAppReminder;

function copyBillfoldWaMsg(btn) {
  const uri = window._currentBillfoldUpiUri || '';
  if (!uri) return;
  const toName = (document.getElementById('invTo')?.value || 'there').trim() || 'there';
  const fromName = (document.getElementById('invFrom')?.value || 'Our Store').trim() || 'Our Store';
  const invNum = (document.getElementById('invNum')?.value || 'Invoice').trim() || 'Invoice';
  const totalText = (document.getElementById('prevTotal')?.textContent || '₹0.00').trim();
  const advPaid = Number(window._currentBillfoldAdvancePaid) || 0;
  const balPay = Number(window._currentBillfoldBalancePayable);
  const curSym = window._currentBillfoldCurrency || '₹';
  const msg = advPaid > 0
    ? `Hi ${toName},\n\nSharing your invoice ${invNum} from ${fromName}.\nInvoice Total: ${totalText}\nAdvance / Token Paid: ${curSym}${advPaid.toFixed(2)}\nBalance Payable: ${curSym}${balPay.toFixed(2)}\n\nPay the exact balance of ${curSym}${balPay.toFixed(2)} via UPI:\n${uri}\n\nThank you!`
    : `Hi ${toName},\n\nSharing your invoice ${invNum} from ${fromName} for ${totalText}.\n\nYou can pay directly via UPI using this link:\n${uri}\n\nThank you!`;
  const finish = () => {
    if (!btn) return;
    const orig = btn.textContent;
    btn.textContent = 'Copied WhatsApp Message!';
    setTimeout(() => { btn.textContent = orig; }, 1600);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(msg).then(finish).catch(() => {
      const ta = document.createElement('textarea');
      ta.value = msg;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      finish();
    });
  } else {
    const ta = document.createElement('textarea');
    ta.value = msg;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    finish();
  }
}

function resetInvoice() {
  if (document.getElementById('invDocType')) document.getElementById('invDocType').value = 'TAX INVOICE';
  if (document.getElementById('invCopyLabel')) document.getElementById('invCopyLabel').value = 'Original for Recipient';
  if (document.getElementById('invTo')) document.getElementById('invTo').value = '';
  if (document.getElementById('invToGstin')) document.getElementById('invToGstin').value = '';
  if (document.getElementById('invDiscount')) document.getElementById('invDiscount').value = '0';
  if (document.getElementById('invShipping')) document.getElementById('invShipping').value = '0';
  if (document.getElementById('invAdvancePaid')) document.getElementById('invAdvancePaid').value = '0';
  if (document.getElementById('invAdvancePct')) document.getElementById('invAdvancePct').value = '0';
  if (document.getElementById('invNotes')) document.getElementById('invNotes').value = '';
  invoiceItems = [{ desc: 'Consulting / Product Order', qty: 1, rate: 1500 }];
  restoreSellerProfile();
  renderInvoiceInputs();
  renderInvoice();
}

/* Minimal Pure-JS QR Code SVG Generator (Byte mode, ECC Level L, Versions 1-10) */

if (document.getElementById('invoiceItemsList')) {
  const initInvDateEl = document.getElementById('invDate');
  if (initInvDateEl && !initInvDateEl.value) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    initInvDateEl.value = `${yyyy}-${mm}-${dd}`;
  }
  restoreSellerProfile();
  renderInvoiceInputs();
  renderInvoice();
  renderSavedInvoicesBar();
}

/* 2. TAPPING — WHATSAPP LINK & QR GENERATOR */
function setWaTemplate(text, btn) {
  const el = document.getElementById('waMsg');
  if (el) {
    el.value = text;
    buildWhatsApp();
  }
  if (btn && btn.closest) {
    const bar = btn.closest('.preset-chips');
    if (bar) {
      bar.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    }
    btn.classList.add('active');
  }
}

function resetTapPingMsg() {
  const el = document.getElementById('waMsg');
  if (el) {
    el.value = '';
    if (typeof el.focus === 'function') el.focus();
  }
  const bars = document.querySelectorAll('.preset-chips');
  bars.forEach(bar => {
    bar.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  });
  buildWhatsApp();
}
window.resetTapPingMsg = resetTapPingMsg;


function insertWaToken(token) {
  const el = document.getElementById('waMsg');
  if (!el || !token) return;
  const start = typeof el.selectionStart === 'number' ? el.selectionStart : el.value.length;
  const end = typeof el.selectionEnd === 'number' ? el.selectionEnd : el.value.length;
  const before = el.value.slice(0, start);
  const after = el.value.slice(end);
  const padLeft = before.length > 0 && !/\s$/.test(before) ? ' ' : '';
  const padRight = after.length > 0 && !/^\s/.test(after) ? ' ' : '';
  const inserted = `${padLeft}${token}${padRight}`;
  el.value = before + inserted + after;
  const cursor = start + padLeft.length + token.length;
  el.focus();
  if (typeof el.setSelectionRange === 'function') {
    el.setSelectionRange(cursor, cursor);
  }
  buildWhatsApp();
}
window.insertWaToken = insertWaToken;

function sanitizeTapPingSlug(raw, fallback) {
  const cleaned = String(raw || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || fallback || 'whatsapp-chat';
}

function buildTapPingUtmLink(rawUrl, campaignSlug, sourceTag) {
  let clean = String(rawUrl || '').trim();
  if (!clean) return '';
  if (!/^https?:\/\//i.test(clean)) {
    if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(clean)) {
      clean = 'https://' + clean;
    } else {
      return '';
    }
  }
  const slug = sanitizeTapPingSlug(campaignSlug || sourceTag, 'whatsapp-broadcast');
  try {
    const u = new URL(clean);
    u.searchParams.set('utm_source', 'whatsapp');
    u.searchParams.set('utm_medium', 'broadcast');
    u.searchParams.set('utm_campaign', slug);
    return u.toString();
  } catch (e) {
    const sep = clean.includes('?') ? '&' : '?';
    return `${clean}${sep}utm_source=whatsapp&utm_medium=broadcast&utm_campaign=${encodeURIComponent(slug)}`;
  }
}

function calcTapPingBroadcastRoi() {
  const listEl = document.getElementById('tpBcListSize');
  const aovEl = document.getElementById('tpBcAov');
  const marginEl = document.getElementById('tpBcMarginPct');
  const convEl = document.getElementById('tpBcConvPct');
  if (!listEl && !document.getElementById('tpBroadcastRoiGuard')) {
    return { listSize: 2500, fee: 2300, breakEvenOrders: 5, projOrders: 45, netProfit: 20361 };
  }
  const listSize = Math.max(1, parseFloat(listEl?.value) || 0);
  const aov = Math.max(1, parseFloat(aovEl?.value) || 0);
  const marginPct = Math.min(100, Math.max(1, parseFloat(marginEl?.value) || 0));
  const convPct = Math.min(100, Math.max(0, parseFloat(convEl?.value) || 0));
  const tplEl = document.getElementById('tpBcTemplateType');
  const baseRate = tplEl ? Math.max(0, parseFloat(tplEl.value) || 0) : 0.78;
  const feePerMsg = baseRate * 1.18; // incl. 18% GST
  const fee = Math.round(listSize * feePerMsg);
  const contributionPerOrder = Math.max(1, aov * (marginPct / 100));
  const breakEvenOrders = Math.ceil(fee / contributionPerOrder);
  const projOrders = Math.round(listSize * (convPct / 100));
  const netProfit = Math.round((projOrders * contributionPerOrder) - fee);
  const fmt = (n) => Math.abs(n).toLocaleString('en-IN');

  const feeOut = document.getElementById('tpBcFeeOut');
  if (feeOut) feeOut.textContent = `₹${fmt(fee)}`;
  const beOut = document.getElementById('tpBcBreakEvenOut');
  if (beOut) beOut.textContent = `${breakEvenOrders} ${breakEvenOrders === 1 ? 'order' : 'orders'}`;
  const roiOut = document.getElementById('tpBcNetRoiOut');
  if (roiOut) {
    roiOut.textContent = `${netProfit >= 0 ? '+' : '-'}₹${fmt(netProfit)}`;
    roiOut.style.color = netProfit >= 0 ? '#059669' : '#dc2626';
  }
  const badge = document.getElementById('tpBcStatusBadge');
  if (badge) {
    if (netProfit > 0 && projOrders >= breakEvenOrders * 2) {
      badge.textContent = '+ROI Safe';
      badge.style.background = '#dcfce7';
      badge.style.color = '#166534';
    } else if (netProfit >= 0) {
      badge.textContent = 'Tight Margin';
      badge.style.background = '#fef3c7';
      badge.style.color = '#92400e';
    } else {
      badge.textContent = 'Net Loss Risk';
      badge.style.background = '#fee2e2';
      badge.style.color = '#991b1b';
    }
  }
  const note = document.getElementById('tpBcNote');
  if (note) {
    note.textContent = `Est. ${projOrders} orders at ${convPct}% conv · Contribution ₹${Math.round(contributionPerOrder).toLocaleString('en-IN')}/order · Break-even at ${((breakEvenOrders / listSize) * 100).toFixed(2)}% conv.`;
  }
  if (typeof calcTapPingCtwaMargin === 'function' && document.getElementById('tpCtwaLeads')) {
    calcTapPingCtwaMargin(true);
  }
  if (typeof calcTapPingCartRecovery === 'function' && document.getElementById('tpAbandonCarts')) {
    calcTapPingCartRecovery();
  }
  return { listSize, fee, breakEvenOrders, projOrders, netProfit };
}
window.calcTapPingBroadcastRoi = calcTapPingBroadcastRoi;

function calcTapPingCtwaMargin(skipBroadcastSync) {
  const leadsEl = document.getElementById('tpCtwaLeads');
  const closeEl = document.getElementById('tpCtwaClosePct');
  const cplEl = document.getElementById('tpCtwaCpl');
  const aovEl = document.getElementById('tpBcAov');
  const marginEl = document.getElementById('tpBcMarginPct');
  if (!leadsEl && !document.getElementById('tpCtwaMarginGuard')) {
    return { leads: 180, closePct: 14, cpl: 28, closedOrders: 25, metaGstCost: 166, totalCost: 5206, netProfit: 7384, roas: 5.76 };
  }
  const leads = Math.max(1, parseFloat(leadsEl?.value) || 0);
  const closePct = Math.min(100, Math.max(0.1, parseFloat(closeEl?.value) || 0));
  const cpl = Math.max(0, parseFloat(cplEl?.value) || 0);
  const aov = Math.max(1, parseFloat(aovEl?.value) || 1199);
  const marginPct = Math.min(100, Math.max(1, parseFloat(marginEl?.value) || 42));

  const feePerMsg = 0.78 * 1.18; // ₹0.9204 incl. 18% GST
  const metaGstCost = Math.round(leads * feePerMsg);
  const adCost = Math.round(leads * cpl);
  const totalCost = adCost + metaGstCost;
  const closedOrders = Math.round(leads * (closePct / 100));
  const contributionPerOrder = aov * (marginPct / 100);
  const grossContribution = closedOrders * contributionPerOrder;
  const netProfit = Math.round(grossContribution - totalCost);
  const revenue = closedOrders * aov;
  const roas = totalCost > 0 ? (revenue / totalCost) : 0;
  const fmt = (n) => Math.abs(Math.round(n)).toLocaleString('en-IN');

  const ordersOut = document.getElementById('tpCtwaOrdersOut');
  if (ordersOut) ordersOut.textContent = `${closedOrders} ${closedOrders === 1 ? 'order' : 'orders'}`;
  const costOut = document.getElementById('tpCtwaCostOut');
  if (costOut) costOut.textContent = `₹${fmt(totalCost)}`;
  const netOut = document.getElementById('tpCtwaNetOut');
  if (netOut) {
    netOut.textContent = `${netProfit >= 0 ? '+' : '-'}₹${fmt(netProfit)}`;
    netOut.style.color = netProfit >= 0 ? '#059669' : '#dc2626';
  }
  const badge = document.getElementById('tpCtwaBadge');
  if (badge) {
    if (netProfit > 0 && netProfit >= totalCost * 0.5) {
      badge.textContent = 'Net Positive';
      badge.style.background = '#dcfce7';
      badge.style.color = '#166534';
    } else if (netProfit >= 0) {
      badge.textContent = 'Tight Margin';
      badge.style.background = '#fef3c7';
      badge.style.color = '#92400e';
    } else {
      badge.textContent = 'Loss Risk';
      badge.style.background = '#fee2e2';
      badge.style.color = '#991b1b';
    }
  }
  const note = document.getElementById('tpCtwaNote');
  if (note) {
    const roasText = totalCost > 0 ? `${roas.toFixed(2)}x` : 'Organic';
    note.textContent = `${closedOrders} orders at ${closePct}% close · ₹${fmt(adCost)} ad/QR cost + ₹${fmt(metaGstCost)} Meta GST (₹0.9204/msg) · ROAS ${roasText}`;
  }
  return { leads, closePct, cpl, closedOrders, metaGstCost, totalCost, netProfit, roas: Number(roas.toFixed(2)) };
}
window.calcTapPingCtwaMargin = calcTapPingCtwaMargin;

function copyTapPingCtwaBrief(btn) {
  buildWhatsApp();
  const ctwa = calcTapPingCtwaMargin(true);
  const bc = calcTapPingBroadcastRoi();
  const brand = (document.getElementById('waBrand')?.value || 'Your Shop Name').trim();
  const sourceTag = (document.getElementById('waSourceTag')?.value || 'CTWA / QR Funnel').trim();
  const waUrl = document.getElementById('waOutput')?.value || '';
  const netStr = `${ctwa.netProfit >= 0 ? '+' : '-'}₹${Math.abs(ctwa.netProfit).toLocaleString('en-IN')}`;
  const cart = calcTapPingCartRecovery();
  const cartNetStr = `${cart.netMonthlyProfit >= 0 ? '+' : '-'}₹${Math.abs(cart.netMonthlyProfit).toLocaleString('en-IN')}`;
  const brief = [
    `*${brand} — WhatsApp CTWA, Broadcast & Cart Recovery Brief (${sourceTag})*`,
    `• Leads: ${ctwa.leads.toLocaleString('en-IN')} | Close Rate: ${ctwa.closePct}% (${ctwa.closedOrders} orders) | CPL: ₹${ctwa.cpl}`,
    `• Total Cost: ₹${ctwa.totalCost.toLocaleString('en-IN')} (incl. ₹${ctwa.metaGstCost.toLocaleString('en-IN')} Meta GST @ ₹0.9204/msg)`,
    `• Projected CTWA Net Profit: ${netStr} (${ctwa.roas}x ROAS)`,
    `• Abandoned-Cart Recovery (${cart.recoverPct}% of ${cart.carts}): ${cart.recoveredOrders} orders/mo · ${cartNetStr}/mo (${cart.roas}x ROAS)`,
    `• Broadcast Break-Even: ${bc.breakEvenOrders} orders on ${bc.listSize.toLocaleString('en-IN')} msgs`,
    waUrl ? `• Target Link: ${waUrl}` : ''
  ].filter(Boolean).join('\n');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(brief).then(() => {
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = 'Copied Campaign Brief!';
        setTimeout(() => { btn.textContent = orig; }, 1600);
      }
    }).catch(() => {});
  }
  return brief;
}
window.copyTapPingCtwaBrief = copyTapPingCtwaBrief;

function calcTapPingCartRecovery() {
  const cartsEl = document.getElementById('tpAbandonCarts');
  const recEl = document.getElementById('tpAbandonRecoverPct');
  const aovEl = document.getElementById('tpBcAov');
  const marginEl = document.getElementById('tpBcMarginPct');
  if (!cartsEl && !document.getElementById('tpCartRecoveryGuard')) {
    return { carts: 450, recoverPct: 12, recoveredOrders: 54, metaDripCost: 828, netMonthlyProfit: 26365, netAnnualProfit: 316380, roas: 78.2, breakEvenOrders: 2 };
  }
  const carts = Math.max(1, parseFloat(cartsEl?.value) || 0);
  const recoverPct = Math.min(100, Math.max(0.1, parseFloat(recEl?.value) || 0));
  const aov = Math.max(1, parseFloat(aovEl?.value) || 1199);
  const marginPct = Math.min(100, Math.max(1, parseFloat(marginEl?.value) || 42));

  const feePerCart = 2 * 0.78 * 1.18; // ₹1.8408/cart (2-msg Meta India drip incl. 18% GST)
  const metaDripCost = Math.round(carts * feePerCart);
  const recoveredOrders = Math.round(carts * (recoverPct / 100));
  const contributionPerOrder = aov * (marginPct / 100);
  const netMonthlyProfit = Math.round((recoveredOrders * contributionPerOrder) - metaDripCost);
  const netAnnualProfit = netMonthlyProfit * 12;
  const recoveredRevenue = recoveredOrders * aov;
  const roas = metaDripCost > 0 ? (recoveredRevenue / metaDripCost) : 0;
  const breakEvenOrders = contributionPerOrder > 0 ? Math.ceil(metaDripCost / contributionPerOrder) : 0;
  const fmt = (n) => Math.abs(Math.round(n)).toLocaleString('en-IN');

  const recOut = document.getElementById('tpCartRecoveredOut');
  if (recOut) recOut.textContent = `${recoveredOrders} ${recoveredOrders === 1 ? 'order' : 'orders'}`;
  const netOut = document.getElementById('tpCartNetProfitOut');
  if (netOut) {
    const moSign = netMonthlyProfit >= 0 ? '+' : '-';
    const yrSign = netAnnualProfit >= 0 ? '+' : '-';
    netOut.textContent = `${moSign}₹${fmt(netMonthlyProfit)}/mo (${yrSign}₹${fmt(netAnnualProfit)}/yr)`;
    netOut.style.color = netMonthlyProfit >= 0 ? '#059669' : '#dc2626';
  }
  const roasOut = document.getElementById('tpCartRoasOut');
  if (roasOut) roasOut.textContent = `${roas.toFixed(1)}x`;
  const badge = document.getElementById('tpCartBadge');
  if (badge) {
    if (netMonthlyProfit > 0 && roas >= 10) {
      badge.textContent = 'High ROI';
      badge.style.background = '#dcfce7';
      badge.style.color = '#166534';
    } else if (netMonthlyProfit >= 0) {
      badge.textContent = 'Net Positive';
      badge.style.background = '#fef3c7';
      badge.style.color = '#92400e';
    } else {
      badge.textContent = 'Loss Risk';
      badge.style.background = '#fee2e2';
      badge.style.color = '#991b1b';
    }
  }
  const note = document.getElementById('tpCartNote');
  if (note) {
    note.textContent = `${recoveredOrders} recovered orders at ${recoverPct}% · 2-msg Meta drip cost ₹${fmt(metaDripCost)} (₹1.8408/cart incl. 18% GST) · Break-even ${breakEvenOrders} ${breakEvenOrders === 1 ? 'order' : 'orders'}`;
  }
  return { carts, recoverPct, recoveredOrders, metaDripCost, netMonthlyProfit, netAnnualProfit, roas: Number(roas.toFixed(1)), breakEvenOrders };
}
window.calcTapPingCartRecovery = calcTapPingCartRecovery;

function copyTapPingCartBrief(btn) {
  buildWhatsApp();
  const cart = calcTapPingCartRecovery();
  const brand = (document.getElementById('waBrand')?.value || 'Your Shop Name').trim();
  const waUrl = document.getElementById('waOutput')?.value || '';
  const moStr = `${cart.netMonthlyProfit >= 0 ? '+' : '-'}₹${Math.abs(cart.netMonthlyProfit).toLocaleString('en-IN')}`;
  const yrStr = `${cart.netAnnualProfit >= 0 ? '+' : '-'}₹${Math.abs(cart.netAnnualProfit).toLocaleString('en-IN')}`;
  const brief = [
    `*${brand} — 20-Min WhatsApp Abandoned-Cart Recovery Brief*`,
    `• Monthly Abandoned Checkouts: ${cart.carts.toLocaleString('en-IN')} | Recovery Rate: ${cart.recoverPct}% (${cart.recoveredOrders} orders/mo)`,
    `• 2-Msg Meta India Drip Cost: ₹${cart.metaDripCost.toLocaleString('en-IN')} (₹1.8408/cart incl. 18% GST)`,
    `• Net Incremental Profit: ${moStr}/mo (${yrStr}/yr) · ${cart.roas}x Recovery ROAS`,
    `• Break-Even Floor: ${cart.breakEvenOrders} recovered orders/mo`,
    waUrl ? `• Checkout Recovery Link: ${waUrl}` : ''
  ].filter(Boolean).join('\n');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(brief).then(() => {
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = 'Copied Cart Brief!';
        setTimeout(() => { btn.textContent = orig; }, 1600);
      }
    }).catch(() => {});
  }
  return brief;
}
window.copyTapPingCartBrief = copyTapPingCartBrief;

function copyWaBroadcastPack(btn) {
  buildWhatsApp();
  const roi = calcTapPingBroadcastRoi();
  const brand = (document.getElementById('waBrand')?.value || 'Your Shop Name').trim();
  const rawMsg = (document.getElementById('waMsg')?.value || '').trim();
  const sourceTag = (document.getElementById('waSourceTag')?.value || '').trim();
  const utmUrlRaw = (document.getElementById('waUtmUrl')?.value || '').trim();
  const utmCampaignRaw = (document.getElementById('waUtmCampaign')?.value || '').trim();
  const utmLink = buildTapPingUtmLink(utmUrlRaw, utmCampaignRaw, sourceTag);
  const waUrl = document.getElementById('waOutput')?.value || '';
  const slugLabel = sanitizeTapPingSlug(utmCampaignRaw || sourceTag, 'whatsapp-broadcast');
  const netStr = `${roi.netProfit >= 0 ? '+' : '-'}₹${Math.abs(roi.netProfit).toLocaleString('en-IN')}`;
  const lines = [
    `*${brand} — Broadcast Pack (${slugLabel})*`,
    rawMsg || 'Hi! Check out our latest drop and reply here to order.',
    utmLink ? `Shop Link (UTM): ${utmLink}` : '',
    waUrl ? `Reply on WhatsApp: ${waUrl}` : '',
    `Broadcast Guardrail: ${roi.listSize.toLocaleString('en-IN')} msgs · Meta Fee ₹${roi.fee.toLocaleString('en-IN')} (₹0.92/msg incl. GST) · Break-even ${roi.breakEvenOrders} orders · Est. Net ${netStr}`
  ].filter(Boolean);
  const pack = lines.join('\n');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(pack).then(() => {
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = 'Copied Broadcast Pack!';
        setTimeout(() => { btn.textContent = orig; }, 1600);
      }
    }).catch(() => {});
  }
  return pack;
}
window.copyWaBroadcastPack = copyWaBroadcastPack;

function buildWhatsApp() {
  const phoneEl = document.getElementById('waPhone');
  const qrImgEl = document.getElementById('waQrImg');
  if (!phoneEl && !qrImgEl) return;
  const ccEl = document.getElementById('waCountryCode');
  const cc = ccEl ? ccEl.value.replace(/\D/g, '') : '';
  const rawPhone = phoneEl ? phoneEl.value : '9876543210';
  let digits = rawPhone.replace(/\D/g, '').replace(/^0+/, '');
  const minFullLen = { '91': 12, '971': 12, '1': 11, '44': 12, '65': 10 }[cc] || (cc.length + 8);
  let phone = '919876543210';
  if (digits) {
    if (cc && digits.startsWith(cc) && digits.length >= minFullLen) {
      phone = digits;
    } else if (cc) {
      phone = cc + digits;
    } else {
      phone = digits;
    }
  }
  const rawMsg = (document.getElementById('waMsg')?.value || '').trim();
  const sourceTag = (document.getElementById('waSourceTag')?.value || '').trim();
  const utmUrlRaw = (document.getElementById('waUtmUrl')?.value || '').trim();
  const utmCampaignRaw = (document.getElementById('waUtmCampaign')?.value || '').trim();
  const utmTaggedUrl = buildTapPingUtmLink(utmUrlRaw, utmCampaignRaw, sourceTag);
  const msgWithUtm = utmTaggedUrl
    ? (rawMsg ? `${rawMsg} Link: ${utmTaggedUrl}` : `Link: ${utmTaggedUrl}`)
    : rawMsg;
  const taggedMsg = sourceTag
    ? (msgWithUtm ? `${msgWithUtm} [Ref: ${sourceTag}]` : `[Ref: ${sourceTag}]`)
    : msgWithUtm;
  const msg = encodeURIComponent(taggedMsg);
  const url = `https://wa.me/${phone}${msg ? `?text=${msg}` : ''}`;
  const chatPreviewEl = document.getElementById('waChatPreview');
  if (chatPreviewEl) {
    chatPreviewEl.textContent = taggedMsg || 'No pre-filled message (opens blank chat)';
  }
  const msgStatsEl = document.getElementById('waMsgStats');
  if (msgStatsEl) {
    const msgLen = taggedMsg.length;
    let readability = 'Above mobile fold';
    let color = '#059669';
    if (msgLen === 0) {
      readability = 'Blank chat';
      color = '#64748b';
    } else if (msgLen > 4096) {
      readability = 'Exceeds 4,096 limit';
      color = '#dc2626';
    } else if (msgLen > 1024) {
      readability = 'Truncated on mobile fold';
      color = '#c2410c';
    } else if (msgLen > 240) {
      readability = 'Multi-scroll · Good';
      color = '#0f4c5c';
    }
    msgStatsEl.textContent = `${msgLen} / 1,024 fold · 4,096 max · ${readability}`;
    msgStatsEl.style.color = color;
  }
  const outEl = document.getElementById('waOutput');
  if (outEl) outEl.value = url;
  const lenEl = document.getElementById('waLinkLen');
  if (lenEl) {
    const len = url.length;
    const status = len <= 160 ? 'Instagram/SMS-ready' : 'Long';
    lenEl.textContent = `${len} chars · ${status}`;
    lenEl.style.color = len <= 160 ? '#059669' : '#c2410c';
  }
  const testEl = document.getElementById('waTestLink');
  if (testEl) testEl.href = url;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=10&data=${encodeURIComponent(url)}`;
  const svgQr = buildQrSvgDataUri(url);
  if (qrImgEl) {
    qrImgEl.onerror = function () {
      if (this.dataset.fallbackApplied) return;
      this.dataset.fallbackApplied = '1';
      if (svgQr) this.src = svgQr;
    };
    qrImgEl.dataset.fallbackApplied = '';
    qrImgEl.src = svgQr || qrUrl;
  }
  const qrDlEl = document.getElementById('waQrDownload') || document.getElementById('waDownloadQr');
  if (qrDlEl) {
    qrDlEl.dataset.waUrl = url;
    if (qrDlEl.tagName === 'A') {
      qrDlEl.removeAttribute('href');
    }
  }
  const qrSvgDlEl = document.getElementById('waQrDownloadSvg');
  if (qrSvgDlEl) {
    qrSvgDlEl.dataset.waUrl = url;
  }
  const htmlCode = `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#059669;color:#fff;padding:10px 18px;border-radius:8px;font-weight:600;text-decoration:none;">Chat on WhatsApp</a>`;
  const embedEl = document.getElementById('waEmbedCode');
  if (embedEl) embedEl.value = htmlCode;
}
buildWhatsApp();


function getSavedTapPingLinks() {
  try {
    const raw = localStorage.getItem('tp_saved_links');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
    localStorage.setItem('tp_saved_links', JSON.stringify(DEFAULT_TAPPING_LINKS));
    return DEFAULT_TAPPING_LINKS.slice();
  } catch (e) {
    return DEFAULT_TAPPING_LINKS.slice();
  }
}

function formatTapPingUrlFromEntry(item) {
  const cc = String(item.cc || '91').replace(/\D/g, '');
  let digits = String(item.phone || '9876543210').replace(/\D/g, '').replace(/^0+/, '');
  const minFullLen = { '91': 12, '971': 12, '1': 11, '44': 12, '65': 10 }[cc] || (cc.length + 8);
  let phone = '919876543210';
  if (digits) {
    if (cc && digits.startsWith(cc) && digits.length >= minFullLen) phone = digits;
    else if (cc) phone = cc + digits;
    else phone = digits;
  }
  const rawMsg = String(item.msg || '').trim();
  const tag = String(item.sourceTag || '').trim();
  const utmLink = buildTapPingUtmLink(item.utmUrl || '', item.utmCampaign || '', tag);
  const withUtm = utmLink ? (rawMsg ? `${rawMsg} Link: ${utmLink}` : `Link: ${utmLink}`) : rawMsg;
  const tagged = tag ? (withUtm ? `${withUtm} [Ref: ${tag}]` : `[Ref: ${tag}]`) : withUtm;
  const q = encodeURIComponent(tagged);
  return `https://wa.me/${phone}${q ? `?text=${q}` : ''}`;
}

function exportTapPingLinksCsv() {
  let list = getSavedTapPingLinks();
  if (!list.length) {
    const livePhone = document.getElementById('waPhone')?.value.trim() || '9876543210';
    const liveCc = document.getElementById('waCountryCode')?.value || '91';
    const liveSourceTag = (document.getElementById('waSourceTag')?.value || '').trim();
    const liveMsg = (document.getElementById('waMsg')?.value || '').trim();
    const liveLabel = (document.getElementById('tpSaveLabel')?.value || '').trim()
      || liveSourceTag
      || (document.getElementById('waBrand')?.value || '').trim()
      || 'Live Link';
    list = [{
      label: liveLabel.slice(0, 28),
      cc: liveCc,
      phone: livePhone,
      sourceTag: liveSourceTag,
      msg: liveMsg
    }];
  }

  const headers = ['Label', 'Phone', 'SourceTag', 'Message', 'WaMeURL', 'CtwaLeads', 'CtwaClosePct', 'CtwaNetProfit', 'AbandonCarts', 'CartRecoverPct', 'CartNetProfitMo'];
  const lines = [headers.map(escapeCsvCell).join(',')];

  list.forEach(item => {
    const cc = String(item.cc || '91').replace(/\D/g, '');
    const digits = String(item.phone || '').replace(/\D/g, '');
    const minFullLen = { '91': 12, '971': 12, '1': 11, '44': 12, '65': 10 }[cc] || (cc.length + 8);
    let fullPhone = '919876543210';
    if (digits) {
      if (cc && digits.startsWith(cc) && digits.length >= minFullLen) fullPhone = digits;
      else if (cc) fullPhone = cc + digits;
      else fullPhone = digits;
    }
    const leadsVal = Math.max(1, parseFloat(item.ctwaLeads) || parseFloat(document.getElementById('tpCtwaLeads')?.value) || 180);
    const closeVal = Math.min(100, Math.max(0.1, parseFloat(item.ctwaClosePct) || parseFloat(document.getElementById('tpCtwaClosePct')?.value) || 14));
    const cplVal = Math.max(0, parseFloat(item.ctwaCpl ?? document.getElementById('tpCtwaCpl')?.value) || 28);
    const aovVal = Math.max(1, parseFloat(document.getElementById('tpBcAov')?.value) || 1199);
    const marginVal = Math.min(100, Math.max(1, parseFloat(document.getElementById('tpBcMarginPct')?.value) || 42));
    const estOrders = Math.round(leadsVal * (closeVal / 100));
    const estNet = Math.round((estOrders * aovVal * (marginVal / 100)) - (leadsVal * cplVal + leadsVal * 0.78 * 1.18));
    const cartsVal = Math.max(1, parseFloat(item.abandonCarts) || parseFloat(document.getElementById('tpAbandonCarts')?.value) || 450);
    const recVal = Math.min(100, Math.max(0.1, parseFloat(item.abandonRecoverPct) || parseFloat(document.getElementById('tpAbandonRecoverPct')?.value) || 12));
    const cartRecOrders = Math.round(cartsVal * (recVal / 100));
    const cartNetMo = Math.round((cartRecOrders * aovVal * (marginVal / 100)) - (cartsVal * 2 * 0.78 * 1.18));
    const row = [
      item.label || 'Saved Link',
      fullPhone,
      item.sourceTag || '',
      item.msg || '',
      formatTapPingUrlFromEntry(item),
      leadsVal,
      closeVal,
      estNet,
      cartsVal,
      recVal,
      cartNetMo
    ].map(escapeCsvCell);
    lines.push(row.join(','));
  });

  const csvContent = '\uFEFF' + lines.join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `tapping-whatsapp-links-${stamp}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderSavedTapPingBar() {
  const container = document.getElementById('tpSavedList');
  if (!container) return;
  const list = getSavedTapPingLinks();
  if (!list.length) {
    container.innerHTML = '<span class="muted" style="font-size:0.76rem;">No saved links yet. Enter a label and click "+ Save Link" to store up to 8 links locally.</span>';
    return;
  }
  container.innerHTML = list.map((item, idx) => {
    const safeLabel = escapeHtml((item.label || 'Saved Link').slice(0, 28));
    const safePhone = escapeHtml(String(item.phone || '').slice(-10));
    return `
      <span class="bf-saved-chip" onclick="loadSavedTapPingLink(${idx})" title="Click to reload ${safeLabel} + QR code">
        <span>${safeLabel} &bull; ${safePhone}</span>
        <button type="button" class="bf-saved-del" style="font-size:0.68rem;padding:0 4px;" onclick="copySavedTapPingLink(${idx}, event)" aria-label="Copy ${safeLabel} wa.me link" title="Copy wa.me link">Copy</button>
        <button type="button" class="bf-saved-del" onclick="deleteSavedTapPingLink(${idx}, event)" aria-label="Delete saved link ${safeLabel}" title="Remove saved link">&times;</button>
      </span>
    `;
  }).join('');
}

function saveTapPingLink() {
  const phoneEl = document.getElementById('waPhone');
  if (!phoneEl) return;
  const labelInput = document.getElementById('tpSaveLabel');
  const rawLabel = (labelInput?.value || '').trim()
    || (document.getElementById('waSourceTag')?.value || '').trim()
    || (document.getElementById('waBrand')?.value || '').trim()
    || 'Saved Link';
  const entry = {
    label: rawLabel.slice(0, 28),
    cc: document.getElementById('waCountryCode')?.value || '91',
    phone: phoneEl.value.trim() || '9876543210',
    brand: document.getElementById('waBrand')?.value || 'Your Shop Name',
    cta: document.getElementById('waStandeeCta')?.value || 'Scan to Order on WhatsApp',
    sourceTag: document.getElementById('waSourceTag')?.value || '',
    utmUrl: (document.getElementById('waUtmUrl')?.value || '').trim(),
    utmCampaign: (document.getElementById('waUtmCampaign')?.value || '').trim(),
    msg: document.getElementById('waMsg')?.value || '',
    ctwaLeads: document.getElementById('tpCtwaLeads')?.value || '180',
    ctwaClosePct: document.getElementById('tpCtwaClosePct')?.value || '14',
    ctwaCpl: document.getElementById('tpCtwaCpl')?.value || '28',
    abandonCarts: document.getElementById('tpAbandonCarts')?.value || '450',
    abandonRecoverPct: document.getElementById('tpAbandonRecoverPct')?.value || '12'
  };
  const list = getSavedTapPingLinks().filter(item => item.label.toLowerCase() !== entry.label.toLowerCase());
  list.unshift(entry);
  const trimmed = list.slice(0, 8);
  try {
    localStorage.setItem('tp_saved_links', JSON.stringify(trimmed));
  } catch (e) {}
  if (labelInput) labelInput.value = '';
  renderSavedTapPingBar();
}

function clearSavedTapPingLinks() {
  try {
    localStorage.removeItem('tp_saved_links');
  } catch (e) {}
  renderSavedTapPingBar();
}

function getSavedTapPingTemplates() {
  try {
    const raw = localStorage.getItem('tp_custom_templates');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.slice(0, 8);
    }
  } catch (e) {}
  return [];
}

function renderSavedTapPingTemplates() {
  const container = document.getElementById('tpCustomTplList');
  if (!container) return;
  const list = getSavedTapPingTemplates();
  if (!list.length) {
    container.innerHTML = '<span class="muted" style="font-size:0.75rem;">No custom templates yet. Type a message above and click "+ Save Template" to store up to 8 locally.</span>';
    return;
  }
  container.innerHTML = list.map((item, idx) => {
    const safeName = escapeHtml((item.name || 'Template').slice(0, 28));
    const safePreview = escapeHtml((item.msg || '').replace(/\s+/g, ' ').trim().slice(0, 26));
    return `
      <span class="bf-saved-chip" onclick="loadSavedTapPingTemplate(${idx})" title="Click to load template ${safeName}">
        <span>${safeName}${safePreview ? ` &bull; <span class="muted" style="font-weight:400;">${safePreview}</span>` : ''}</span>
        <button type="button" class="bf-saved-del" onclick="deleteSavedTapPingTemplate(${idx}, event)" aria-label="Delete template ${safeName}" title="Remove template">&times;</button>
      </span>
    `;
  }).join('');
}

function saveTapPingCustomTemplate() {
  const msgEl = document.getElementById('waMsg');
  if (!msgEl) return;
  const msg = msgEl.value.trim();
  if (!msg) return;
  const nameInput = document.getElementById('tpCustomTplName');
  const rawName = (nameInput?.value || '').trim() || msg.slice(0, 24) || 'Custom Template';
  const entry = {
    name: rawName.slice(0, 28),
    msg: msg.slice(0, 1000)
  };
  const list = getSavedTapPingTemplates().filter(item => (item.name || '').toLowerCase() !== entry.name.toLowerCase());
  list.unshift(entry);
  try {
    localStorage.setItem('tp_custom_templates', JSON.stringify(list.slice(0, 8)));
  } catch (e) {}
  if (nameInput) nameInput.value = '';
  renderSavedTapPingTemplates();
}

function loadSavedTapPingTemplate(idx) {
  const list = getSavedTapPingTemplates();
  const item = list[idx];
  if (!item) return;
  const msgEl = document.getElementById('waMsg');
  if (msgEl) {
    msgEl.value = item.msg || '';
    if (typeof buildWhatsApp === 'function') buildWhatsApp();
  }
}

function deleteSavedTapPingTemplate(idx, ev) {
  if (ev) ev.stopPropagation();
  const list = getSavedTapPingTemplates();
  list.splice(idx, 1);
  try {
    localStorage.setItem('tp_custom_templates', JSON.stringify(list));
  } catch (e) {}
  renderSavedTapPingTemplates();
}

function clearSavedTapPingTemplates() {
  try {
    localStorage.removeItem('tp_custom_templates');
  } catch (e) {}
  renderSavedTapPingTemplates();
}

function loadSavedTapPingLink(idx) {
  const list = getSavedTapPingLinks();
  const item = list[idx];
  if (!item) return;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('waCountryCode', item.cc || '91');
  setVal('waPhone', item.phone || '9876543210');
  setVal('waBrand', item.brand || 'Your Shop Name');
  setVal('waStandeeCta', item.cta || 'Scan to Order on WhatsApp');
  setVal('waSourceTag', item.sourceTag || '');
  setVal('waUtmUrl', item.utmUrl || '');
  setVal('waUtmCampaign', item.utmCampaign || '');
  setVal('waMsg', item.msg || '');
  if (item.ctwaLeads !== undefined) setVal('tpCtwaLeads', item.ctwaLeads);
  if (item.ctwaClosePct !== undefined) setVal('tpCtwaClosePct', item.ctwaClosePct);
  if (item.ctwaCpl !== undefined) setVal('tpCtwaCpl', item.ctwaCpl);
  if (item.abandonCarts !== undefined) setVal('tpAbandonCarts', item.abandonCarts);
  if (item.abandonRecoverPct !== undefined) setVal('tpAbandonRecoverPct', item.abandonRecoverPct);
  buildWhatsApp();
  if (typeof updateStandeeBrand === 'function') updateStandeeBrand();
  if (typeof calcTapPingCtwaMargin === 'function') calcTapPingCtwaMargin();
  if (typeof calcTapPingCartRecovery === 'function') calcTapPingCartRecovery();
}

function copySavedTapPingLink(idx, event) {
  if (event) event.stopPropagation();
  const list = getSavedTapPingLinks();
  const item = list[idx];
  if (!item) return;
  loadSavedTapPingLink(idx);
  const url = formatTapPingUrlFromEntry(item);
  const btn = event?.currentTarget || null;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => {
      if (btn) {
        const prev = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => { btn.textContent = prev; }, 1200);
      }
    }).catch(() => {});
  }
}

function deleteSavedTapPingLink(idx, event) {
  if (event) event.stopPropagation();
  const list = getSavedTapPingLinks();
  list.splice(idx, 1);
  try {
    localStorage.setItem('tp_saved_links', JSON.stringify(list));
  } catch (e) {}
  renderSavedTapPingBar();
}

/* 3. COPYCRAFT — BIO, LISTING & SERP FORMATTER */
let _serpCanvasCtx = null;

function measureSerpTitlePx(str) {
  if (!str) return 0;
  try {
    if (!_serpCanvasCtx && typeof document !== 'undefined') {
      const c = document.createElement('canvas');
      _serpCanvasCtx = c.getContext('2d');
    }
    if (_serpCanvasCtx) {
      _serpCanvasCtx.font = '20px Arial, sans-serif';
      return Math.round(_serpCanvasCtx.measureText(str).width);
    }
  } catch (e) {}
  let total = 0;
  for (const ch of str) {
    if (SERP_CHAR_WIDTHS[ch] !== undefined) total += SERP_CHAR_WIDTHS[ch];
    else if (/[A-Z]/.test(ch)) total += 13.5;
    else if (/[0-9]/.test(ch)) total += 11.1;
    else total += 10.5;
  }
  return Math.round(total);
}

function truncateSerpTitleByPx(str, maxPx) {
  if (measureSerpTitlePx(str) <= maxPx) return str;
  let end = str.length;
  while (end > 0 && measureSerpTitlePx(str.slice(0, end).trimEnd() + '...') > maxPx) {
    end -= 1;
  }
  return str.slice(0, end).trimEnd() + '...';
}

function measureSerpDescPx(str) {
  if (!str) return 0;
  try {
    if (!_serpCanvasCtx && typeof document !== 'undefined') {
      const c = document.createElement('canvas');
      _serpCanvasCtx = c.getContext('2d');
    }
    if (_serpCanvasCtx) {
      _serpCanvasCtx.font = '14px Arial, sans-serif';
      return Math.round(_serpCanvasCtx.measureText(str).width);
    }
  } catch (e) {}
  let total = 0;
  for (const ch of str) {
    if (SERP_CHAR_WIDTHS[ch] !== undefined) total += SERP_CHAR_WIDTHS[ch] * 0.7;
    else if (/[A-Z]/.test(ch)) total += 9.45;
    else if (/[0-9]/.test(ch)) total += 7.77;
    else total += 7.35;
  }
  return Math.round(total);
}

function truncateSerpDescByPx(str, maxPx) {
  if (measureSerpDescPx(str) <= maxPx) return str;
  let end = str.length;
  while (end > 0 && measureSerpDescPx(str.slice(0, end).trimEnd() + '...') > maxPx) {
    end -= 1;
  }
  return str.slice(0, end).trimEnd() + '...';
}

function updateCopyCraftSlopGuard() {
  const guardEl = document.getElementById('ccSlopGuard');
  if (!guardEl) return;
  const serpTitle = (document.getElementById('serpTitleInput')?.value || '').trim();
  const cleanDesc = (document.getElementById('fmtInput')?.value || '').replace(/\s+/g, ' ').trim();
  const gbpCity = (document.getElementById('gbpCityInput')?.value || '').trim();
  const gbpDesc = (document.getElementById('gbpDescInput')?.value || '').replace(/\s+/g, ' ').trim();
  const combined = `${serpTitle} ${cleanDesc} ${gbpDesc}`.trim();

  const hypeWords = [
    'delve', 'unleash', 'unlock', 'elevate', 'game-changer',
    'seamless', 'holistic', 'synergy', 'revolutionary', 'best-in-class'
  ];
  const flagged = hypeWords.filter(w => new RegExp('\\b' + w.replace(/-/g, '[-\\s]?') + '\\b', 'i').test(combined));

  const citySource = `${serpTitle} ${cleanDesc} ${gbpCity} ${gbpDesc}`;
  const cityRegex = /\b(jaipur|surat|delhi|mumbai|bengaluru|bangalore|pune|hyderabad|chennai|kolkata|ahmedabad|lucknow|indore|kochi|chandigarh|noida|gurgaon|gurugram|varanasi|nagpur|ludhiana|coimbatore|patna|bhopal|vadodara|nashik|kanpur|bazaar|\d{6})\b/i;
  const broadIndiaRegex = /\b(pan-india|india)\b/i;
  const cityMatch = citySource.match(cityRegex) || citySource.match(broadIndiaRegex);
  const cityHit = cityMatch ? cityMatch[1] : '';

  if (flagged.length > 0) {
    guardEl.textContent = `Hype flagged: ${flagged.slice(0, 3).join(', ')}${cityHit ? ` · City: ${cityHit}` : ' · Add Indian city/PIN'}`;
    guardEl.style.color = '#c2410c';
  } else if (cityHit) {
    guardEl.textContent = `Zero AI slop · Local SEO: ${cityHit} \u2713`;
    guardEl.style.color = '#059669';
  } else {
    guardEl.textContent = 'Zero AI slop · Add Indian city/PIN for local SEO';
    guardEl.style.color = '#0f4c5c';
  }
}


function updateCopyCraftCtrGuard() {
  const guardEl = document.getElementById('ccCtrConversionGuard');
  if (!guardEl) return;

  const serpTitle = (document.getElementById('serpTitleInput')?.value || '').trim();
  const cleanDesc = (document.getElementById('fmtInput')?.value || '').replace(/\s+/g, ' ').trim();
  const ogDesc = (document.getElementById('ogDescInput')?.value || '').replace(/\s+/g, ' ').trim();
  const kw = (document.getElementById('serpKeyword')?.value || '').trim().toLowerCase();
  const gbpCity = (document.getElementById('gbpCityInput')?.value || '').trim();
  const gbpDesc = (document.getElementById('gbpDescInput')?.value || '').replace(/\s+/g, ' ').trim();

  const impRaw = Number(document.getElementById('ccCtrImpressions')?.value);
  const aovRaw = Number(document.getElementById('ccCtrAov')?.value);
  const convRaw = Number(document.getElementById('ccCtrConvPct')?.value);
  const impressions = Number.isFinite(impRaw) && impRaw > 0 ? impRaw : 14000;
  const aov = Number.isFinite(aovRaw) && aovRaw > 0 ? aovRaw : 549;
  const convPct = Number.isFinite(convRaw) && convRaw > 0 ? Math.min(50, convRaw) : 2.8;

  const first50 = serpTitle.slice(0, 50);
  const hasMobileHook = first50.length >= 20 && (
    (kw && first50.toLowerCase().includes(kw)) ||
    /\b(serum|kurta|clinic|jootis|oil|tea|coffee|cream|shirt|bag|watch|book|kit|pack|set|store)\b/i.test(first50) ||
    /(?:₹|rs\.?|inr|\d+%|free|same-day|48-hr|24-hr)/i.test(first50)
  );

  const combinedOffer = `${serpTitle} ${cleanDesc} ${ogDesc}`;
  const hasRupeeAnchor = /(?:₹|rs\.?\s*|inr\s*)\d+|\b\d+%\s*off\b|\bflat\s*(?:₹|rs\.?\s*)?\d+/i.test(combinedOffer);
  const hasTrustCue = /\b(upi|cod|prepaid|free\s*ship|free\s*delivery|zero\s*cod|gst|exchange|return|whatsapp)\b/i.test(combinedOffer);
  const localPool = `${serpTitle} ${cleanDesc} ${gbpCity} ${gbpDesc}`;
  const hasLocalOrSpeed = /\b(jaipur|surat|delhi|mumbai|bengaluru|bangalore|pune|hyderabad|chennai|kolkata|ahmedabad|lucknow|indore|kochi|chandigarh|noida|gurgaon|gurugram|indiranagar|pan-india|india|24-hr|48-hr|24\s*hr|48\s*hr|same-day|same\s*day|dispatch|\d{6})\b/i.test(localPool);

  let score = 0;
  if (hasMobileHook) score += 25;
  if (hasRupeeAnchor) score += 25;
  if (hasTrustCue) score += 25;
  if (hasLocalOrSpeed) score += 25;

  const setSig = (id, ok, passText, missText) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = ok ? passText : missText;
    el.style.color = ok ? '#059669' : '#c2410c';
  };
  setSig('ccSigMobile', hasMobileHook, '+25 pts · Crisp ✓', '0 pts · Tighten first 50 chars');
  setSig('ccSigRupee', hasRupeeAnchor, '+25 pts · ₹ Anchor ✓', '0 pts · Add ₹ price or % off');
  setSig('ccSigTrust', hasTrustCue, '+25 pts · UPI/COD/Ship ✓', '0 pts · Add UPI/COD/Free Ship');
  setSig('ccSigLocal', hasLocalOrSpeed, '+25 pts · City/Speed ✓', '0 pts · Add city or 48-hr ETA');

  const baseCtr = 1.8;
  const liftPct = Number(((score / 100) * 1.8).toFixed(2));
  const projectedCtr = Number((baseCtr + liftPct).toFixed(2));
  const extraClicks = Math.round(impressions * (liftPct / 100));
  const extraOrders = Math.round(extraClicks * (convPct / 100));
  const extraRevenue = Math.round(extraClicks * (convPct / 100) * aov);

  const scoreEl = document.getElementById('ccCtrScore');
  if (scoreEl) {
    const tier = score === 100 ? 'High-Intent SERP' : (score >= 75 ? 'Strong SERP' : (score >= 50 ? 'Needs Trust Cue' : 'Low-CTR Risk'));
    scoreEl.textContent = `${score} / 100 · ${tier}`;
    scoreEl.style.color = score >= 75 ? '#059669' : (score >= 50 ? '#0f4c5c' : '#c2410c');
  }
  const liftEl = document.getElementById('ccCtrLift');
  if (liftEl) liftEl.textContent = `+${liftPct.toFixed(1)}% CTR (${baseCtr.toFixed(1)}% → ${projectedCtr.toFixed(1)}%)`;
  const clicksEl = document.getElementById('ccCtrTrafficDelta');
  if (clicksEl) clicksEl.textContent = `+${extraClicks.toLocaleString('en-IN')} clicks/mo`;
  const revEl = document.getElementById('ccCtrRevenueDelta');
  if (revEl) revEl.textContent = `+₹${extraRevenue.toLocaleString('en-IN')}/mo (~${extraOrders.toLocaleString('en-IN')} extra orders)`;

  const missing = [];
  if (!hasMobileHook) missing.push('put your core product keyword + proof in the first 50 title chars');
  if (!hasRupeeAnchor) missing.push('add an explicit ₹ price or Flat ₹/percentage savings anchor');
  if (!hasTrustCue) missing.push('add Free UPI, Zero COD fee, or GST invoice trust cue');
  if (!hasLocalOrSpeed) missing.push('add an Indian city name or 24-hr/48-hr dispatch ETA');

  const hintEl = document.getElementById('ccCtrFixHint');
  if (hintEl) {
    hintEl.textContent = missing.length
      ? `Next CTR lift fix: ${missing.join('; ')}.`
      : 'All 4 Indian D2C SERP conversion triggers active — ready to paste into your store <head>.';
  }
}
window.updateCopyCraftCtrGuard = updateCopyCraftCtrGuard;

function parseCopyCraftFaqPairs(rawText) {
  const lines = String(rawText || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const pairs = [];
  for (const line of lines) {
    const parts = line.split('|');
    if (parts.length < 2) continue;
    const q = parts[0].replace(/^Q:\s*/i, '').trim();
    const a = parts.slice(1).join('|').replace(/^A:\s*/i, '').trim();
    if (q && a) pairs.push({ q, a });
  }
  return pairs;
}

function buildCopyCraftFaqSchemaObj() {
  const faqRaw = document.getElementById('ccPdpFaqInput')?.value || '';
  const pairs = parseCopyCraftFaqPairs(faqRaw);
  if (!pairs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pairs.map(p => ({
      '@type': 'Question',
      name: p.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: p.a
      }
    }))
  };
}
window.buildCopyCraftFaqSchemaObj = buildCopyCraftFaqSchemaObj;

function updateCopyCraftPdpGuard() {
  const bulletsEl = document.getElementById('ccPdpBullets');
  if (!bulletsEl) return;
  const priceVal = Math.max(0, Number(document.getElementById('ccPdpPrice')?.value) || 0);
  const packVal = (document.getElementById('ccPdpPackSize')?.value || '').trim();
  const dispatchVal = (document.getElementById('ccPdpDispatch')?.value || '').trim();
  const bulletsRaw = bulletsEl.value || '';
  const faqRaw = document.getElementById('ccPdpFaqInput')?.value || '';
  const combined = `${bulletsRaw} ${faqRaw} ${packVal} ${dispatchVal}`.trim();

  const hasRupee = /(?:₹\s?\d|\brs\.?\s?\d)/i.test(combined) || priceVal > 0;
  const hasUnitOrDays = /\b\d+(?:\.\d+)?\s*(?:ml|l|ltr|g|gm|gms|kg|mg|days?|hrs?|hours?|mins?|sessions?|packs?|pcs|units?|%|drops?)\b/i.test(combined);
  const concreteProofOk = hasRupee && hasUnitOrDays;

  const bannedHype = [
    'delve', 'tapestry', 'testament', 'beacon', 'unlock', 'unleash', 'elevate',
    'game-changer', 'seamless', 'holistic', 'synergy', 'paradigm', 'moreover', 'furthermore'
  ];
  const hypeHit = bannedHype.find(w => new RegExp('\\b' + w.replace(/-/g, '[-\\s]?') + '\\b', 'i').test(combined));
  const zeroHypeOk = !hypeHit;

  const hasPayClarity = /\b(upi|cod|prepaid|cash on delivery|gst)\b/i.test(combined);
  const hasDispatchClarity = /\b(dispatch|ship|deliver|hrs?|hours?|days?|same[-\s]?day|pan[-\s]?india|warehouse|tracking)\b/i.test(combined);
  const payDispatchOk = hasPayClarity && hasDispatchClarity;

  const faqPairs = parseCopyCraftFaqPairs(faqRaw);
  const faqReadyOk = faqPairs.length >= 2;

  let score = 0;
  if (concreteProofOk) score += 30;
  else if (hasRupee || hasUnitOrDays) score += 15;
  if (zeroHypeOk) score += 25;
  if (payDispatchOk) score += 25;
  else if (hasPayClarity || hasDispatchClarity) score += 12;
  if (faqReadyOk) score += 20;
  else if (faqPairs.length === 1) score += 10;

  const scoreEl = document.getElementById('ccPdpScore');
  if (scoreEl) {
    const tier = score >= 85 ? 'Conversion Ready' : (score >= 60 ? 'Needs Proof' : 'Weak PDP');
    scoreEl.textContent = `${score} / 100 · ${tier}`;
    scoreEl.style.color = score >= 85 ? '#059669' : (score >= 60 ? '#0f4c5c' : '#c2410c');
  }

  const proofEl = document.getElementById('ccPdpProofStatus');
  if (proofEl) {
    proofEl.textContent = concreteProofOk ? '₹ + Unit/Day Proof ✓' : 'Add ₹ + g/ml/day proof';
    proofEl.style.color = concreteProofOk ? '#059669' : '#c2410c';
  }
  const hypeEl = document.getElementById('ccPdpHypeStatus');
  if (hypeEl) {
    hypeEl.textContent = zeroHypeOk ? 'Clean Plain English ✓' : `Flagged: ${hypeHit}`;
    hypeEl.style.color = zeroHypeOk ? '#059669' : '#c2410c';
  }
  const payEl = document.getElementById('ccPdpPayStatus');
  if (payEl) {
    payEl.textContent = payDispatchOk ? 'COD/UPI + Dispatch ✓' : 'Add COD/UPI & dispatch ETA';
    payEl.style.color = payDispatchOk ? '#059669' : '#c2410c';
  }
  const faqEl = document.getElementById('ccPdpFaqCountStatus');
  if (faqEl) {
    faqEl.textContent = faqPairs.length ? `${faqPairs.length} FAQ${faqPairs.length === 1 ? '' : 's'} Ready ✓` : '0 FAQs (Add Q: | A:)';
    faqEl.style.color = faqReadyOk ? '#059669' : (faqPairs.length === 1 ? '#0f4c5c' : '#c2410c');
  }

  const previewEl = document.getElementById('ccPdpFaqJsonLdPreview');
  if (previewEl) {
    const schemaObj = buildCopyCraftFaqSchemaObj();
    previewEl.textContent = schemaObj
      ? `<script type="application/ld+json">\n${JSON.stringify(schemaObj, null, 2).replace(/</g, '\\u003c')}\n</script>`
      : 'Add at least 1 "Q: ... | A: ..." line above to generate FAQPage JSON-LD.';
  }
}
window.updateCopyCraftPdpGuard = updateCopyCraftPdpGuard;

function copyCopyCraftFaqJsonLd(btn) {
  const schemaObj = buildCopyCraftFaqSchemaObj();
  if (!schemaObj) return;
  const snippet = `<script type="application/ld+json">\n${JSON.stringify(schemaObj, null, 2).replace(/</g, '\\u003c')}\n</script>`;
  copyWithFallback(snippet, btn);
  if (btn) {
    if (!btn.dataset.origLabel) btn.dataset.origLabel = btn.textContent;
    btn.textContent = 'Copied FAQPage JSON-LD ✓';
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => { btn.textContent = btn.dataset.origLabel; }, 1600);
  }
}
window.copyCopyCraftFaqJsonLd = copyCopyCraftFaqJsonLd;

function applyCopyCraftPreset(presetKey, btn) {
  const presets = {
    skincare: {
      serpTitle: '10% Niacinamide Face Serum for Oily Skin | ₹549 + Free UPI',
      serpUrl: 'https://kitedesk.in/shop/niacinamide-face-serum',
      ogTitle: '10% Niacinamide Face Serum — Flat ₹150 OFF + Free UPI Ship',
      ogDesc: 'Oil-control 10% Niacinamide serum at ₹549. Zero COD fee on UPI, 48-hr dispatch.',
      fmtInput: 'Clear pores & fade marks with 10% Niacinamide + 1% Zinc serum at ₹549. Flat 15% OFF on UPI prepaid orders with 48-hr pan-India dispatch.',
      serpKeyword: 'niacinamide face serum',
      schemaType: 'Product',
      gbpCity: 'Jaipur',
      gbpService: 'niacinamide face serum',
      gbpDesc: 'Formulated in Jaipur for humid Indian weather. 10% Niacinamide + 1% Zinc serum (30 ml) at ₹549 incl. GST with ₹0 COD fee on UPI and 48-hr pan-India dispatch.',
      ctrImpressions: 14000,
      ctrAov: 549,
      ctrConvPct: 2.8,
      pdpPrice: 549,
      pdpPackSize: '30 ml',
      pdpDispatch: '48 hrs pan-India',
      pdpBullets: '10% Niacinamide + 1% Zinc PCA in a 30 ml UV-amber dropper bottle (45-day morning/night supply at ₹12.20/day).\nReduces T-zone shine within 14 days with 0% added fragrance or essential oils.\n₹549 incl. 18% GST — Pay via UPI for ₹0 COD fee & free shipping, or ₹60 COD fee on cash orders.\nDispatches within 48 hrs from our Jaipur warehouse with Delhivery/BlueDart tracking on WhatsApp.',
      pdpFaq: 'Q: How long does one 30 ml bottle last? | A: At 3-4 drops twice daily, one 30 ml bottle lasts 45 days (about ₹12.20 per day).\nQ: Is Cash on Delivery available or is UPI cheaper? | A: Both are available. UPI prepaid orders ship free with ₹0 COD fee; COD orders carry a ₹60 courier handling fee.\nQ: How fast do orders dispatch across India? | A: Orders placed before 4 PM IST dispatch within 48 hrs pan-India with live WhatsApp tracking.'
    },
    kurta: {
      serpTitle: 'Pure Cotton Chikankari Kurta Set | ₹1,499 + ₹100 OFF UPI',
      serpUrl: 'https://kitedesk.in/shop/lucknow-chikankari-kurta-set',
      ogTitle: 'Lucknow Chikankari Kurta Set — ₹1,499 (Save ₹100 on UPI)',
      ogDesc: '180 GSM breathable cotton kurta + palazzo from Lucknow. Same-day 24-hr dispatch, easy 7-day exchange.',
      fmtInput: 'Hand-embroidered 180 GSM pure cotton Lucknow Chikankari kurta set at ₹1,499 incl. 5% GST. Flat ₹100 OFF on UPI prepaid with 24-hr dispatch.',
      serpKeyword: 'chikankari kurta set',
      schemaType: 'Product',
      gbpCity: 'Lucknow',
      gbpService: 'chikankari kurta set',
      gbpDesc: 'Hand-embroidered Lucknow Chikankari kurta sets in 180 GSM mulmul cotton since 2016. Ready sizes XS to 3XL at ₹1,499 with GST billing and 24-hr pan-India dispatch.',
      ctrImpressions: 18500,
      ctrAov: 1499,
      ctrConvPct: 2.4,
      pdpPrice: 1499,
      pdpPackSize: 'Kurta + Palazzo (180 GSM, 380 g)',
      pdpDispatch: '24 hrs from Lucknow',
      pdpBullets: '180 GSM combed cotton (380 g full set) with pre-shrunk finish — zero colour bleed after 20+ washes.\nHand-worked Bakhiya & Phanda stitches by Lucknow artisans; 44-inch kurta length with side pockets.\n₹1,499 incl. 5% GST — Save ₹100 on UPI prepaid (₹1,399 net) or pay ₹75 COD verification fee.\nDispatches in 24 hrs from Lucknow with 7-day size exchange via WhatsApp.',
      pdpFaq: 'Q: Does the cotton kurta shrink after the first wash? | A: No, the 180 GSM fabric is pre-washed and pre-shrunk; hand-wash in cold water for best stitch life.\nQ: What is the difference between UPI and COD pricing? | A: UPI prepaid orders get flat ₹100 OFF (₹1,399 final) with free shipping; COD orders are ₹1,499 plus ₹75 COD fee.\nQ: How many days does delivery take outside Uttar Pradesh? | A: Metro cities receive parcels in 2-4 days and Tier-2/3 pincodes in 4-6 days after 24-hr dispatch.'
    },
    clinic: {
      serpTitle: 'Dental Implant & Root Canal Clinic Indiranagar | ₹499 Consult',
      serpUrl: 'https://kitedesk.in/bengaluru/indiranagar-dental-clinic',
      ogTitle: 'Indiranagar Dental Clinic — ₹499 Consult + Same-Day Slot',
      ogDesc: 'Digital X-ray + painless single-sitting RCT in Indiranagar, Bengaluru. Open 9 AM–8 PM, UPI accepted.',
      fmtInput: 'Same-day digital X-ray & single-sitting root canal in Indiranagar, Bengaluru. ₹499 consultation incl. scan, GST receipt & UPI billing.',
      serpKeyword: 'dental clinic indiranagar',
      schemaType: 'LocalBusiness',
      gbpCity: 'Bengaluru',
      gbpService: 'single-sitting root canal',
      gbpDesc: 'MDS-led dental clinic on 100 Feet Road, Indiranagar, Bengaluru. Digital RVG X-ray, single-sitting root canal, and zirconia crowns with transparent ₹499 consultation and UPI/card receipts.',
      ctrImpressions: 9200,
      ctrAov: 2400,
      ctrConvPct: 4.5,
      pdpPrice: 499,
      pdpPackSize: '30-min Consult + Digital X-Ray',
      pdpDispatch: 'Same-day slot (9 AM - 8 PM)',
      pdpBullets: '₹499 fixed consultation includes 2 digital RVG X-rays and written treatment estimate before any procedure.\nSingle-sitting rotary root canal completed in 45 mins with imported local anaesthesia.\nZero hidden lab markups — UPI, RuPay, and itemized GST medical receipts issued at reception.\nWalk-in and WhatsApp slot confirmation within 15 mins; open Monday–Sunday 9 AM to 8 PM in Indiranagar.',
      pdpFaq: 'Q: Does the ₹499 consultation include an X-ray? | A: Yes, it covers the clinical exam, up to 2 digital RVG X-rays, and a written rupee estimate.\nQ: Can I pay via UPI or split crown payments? | A: Yes, we accept UPI, cards, and split 50% advance / 50% on crown seating with itemized GST receipts.\nQ: How quickly can I get an emergency toothache slot? | A: Same-day slots are held daily between 9 AM and 8 PM with 15-min WhatsApp confirmation.'
    }
  };
  const p = presets[presetKey];
  if (!p) return;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('serpTitleInput', p.serpTitle);
  setVal('serpUrlInput', p.serpUrl);
  setVal('ogTitleInput', p.ogTitle);
  setVal('ogDescInput', p.ogDesc);
  setVal('fmtInput', p.fmtInput);
  setVal('serpKeyword', p.serpKeyword);
  setVal('schemaTypeSelect', p.schemaType);
  setVal('gbpCityInput', p.gbpCity);
  setVal('gbpServiceInput', p.gbpService);
  setVal('gbpDescInput', p.gbpDesc);
  setVal('ccCtrImpressions', p.ctrImpressions);
  setVal('ccCtrAov', p.ctrAov);
  setVal('ccCtrConvPct', p.ctrConvPct);
  setVal('ccPdpPrice', p.pdpPrice);
  setVal('ccPdpPackSize', p.pdpPackSize);
  setVal('ccPdpDispatch', p.pdpDispatch);
  setVal('ccPdpBullets', p.pdpBullets);
  setVal('ccPdpFaqInput', p.pdpFaq);

  document.querySelectorAll('.sub-hero-actions .preset-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.preset === presetKey || b === btn);
  });
  updateFormatter();
  updateGbpProfile();
  updateCopyCraftCtrGuard();
  updateCopyCraftPdpGuard();
}
window.applyCopyCraftPreset = applyCopyCraftPreset;

function updateFormatter() {
  const el = document.getElementById('fmtInput');
  if (!el) return;
  const text = el.value;
  const chars = text.length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  document.getElementById('cntChars').textContent = chars;
  const readSec = words > 0 ? Math.max(1, Math.round((words / 200) * 60)) : 0;
  const wordLabel = words === 1 ? '1 word' : `${words} words`;
  const cntWordsEl = document.getElementById('cntWords');
  if (cntWordsEl) cntWordsEl.textContent = `${wordLabel} · ~${readSec} sec read`;
  document.getElementById('cntIg').textContent = chars <= 150 ? `${150 - chars} left` : `${chars - 150} over`;
  document.getElementById('cntSeo').textContent = chars <= 160 ? `${160 - chars} left` : `${chars - 160} over`;

  const slopEl = document.getElementById('ccSlopCheck');
  if (slopEl) {
    const slopWords = ['delve', 'unleash', 'elevate', 'game-changer', 'seamless', 'holistic', 'synergy', 'paradigm', 'tapestry'];
    const flagged = slopWords.find(w => new RegExp('\\b' + w.replace('-', '[-\\s]?') + '\\b', 'i').test(text));
    if (flagged) {
      slopEl.textContent = 'Flagged: ' + flagged;
      slopEl.style.color = '#c2410c';
    } else {
      slopEl.textContent = 'Tone: Plain English \u2713';
      slopEl.style.color = '#059669';
    }
  }

  const serpTitle = document.getElementById('serpTitleInput')?.value || 'Your Brand — Official Store & Custom Orders';
  const serpUrl = document.getElementById('serpUrlInput')?.value || 'https://yourstore.in';
  const prevTitle = document.getElementById('serpPrevTitle');
  const prevUrl = document.getElementById('serpPrevUrl');
  const prevDesc = document.getElementById('serpPrevDesc');

  const isMobile = serpDeviceMode === 'mobile';
  const maxPx = isMobile ? 640 : 580;
  const maxDesc = isMobile ? 120 : 160;
  const titleChars = serpTitle.length;
  const titlePx = measureSerpTitlePx(serpTitle);
  const charsEl = document.getElementById('serpTitleChars');
  const pxEl = document.getElementById('serpTitlePx');
  const statusEl = document.getElementById('serpTitleStatus');
  if (charsEl) charsEl.textContent = `${titleChars} / 60 chars`;
  if (pxEl) {
    pxEl.textContent = isMobile ? `~${titlePx} / 640 px (2 lines)` : `~${titlePx} / 580 px`;
    pxEl.style.color = titlePx > maxPx ? '#c2410c' : 'var(--ink)';
  }
  if (statusEl) {
    if (titlePx > maxPx) {
      statusEl.textContent = isMobile
        ? `+${titlePx - maxPx} px over (>2 lines)`
        : `+${titlePx - maxPx} px over (truncates)`;
      statusEl.style.color = '#c2410c';
    } else if (isMobile) {
      statusEl.textContent = titlePx <= 320 ? 'Fits 1st mobile line' : 'Fits 2-line mobile card';
      statusEl.style.color = '#059669';
    } else if (titlePx >= 520) {
      statusEl.textContent = `${580 - titlePx} px buffer left`;
      statusEl.style.color = '#0f4c5c';
    } else {
      statusEl.textContent = 'Fits desktop SERP';
      statusEl.style.color = '#059669';
    }
  }

  const cleanDesc = text.replace(/\n+/g, ' ').trim();
  const maxDescPx = isMobile ? 680 : 920;
  const descChars = cleanDesc.length;
  const descPx = measureSerpDescPx(cleanDesc);
  const descCharsEl = document.getElementById('serpDescChars');
  const descPxEl = document.getElementById('serpDescPx');
  const descStatusEl = document.getElementById('serpDescStatus');
  if (descCharsEl) descCharsEl.textContent = `${descChars} / ${maxDesc} chars`;
  if (descPxEl) {
    descPxEl.textContent = `~${descPx} / ${maxDescPx} px`;
    descPxEl.style.color = descPx > maxDescPx ? '#c2410c' : 'var(--ink)';
  }
  if (descStatusEl) {
    if (descChars === 0) {
      descStatusEl.textContent = 'Add meta description';
      descStatusEl.style.color = 'var(--muted)';
    } else if (descPx > maxDescPx) {
      descStatusEl.textContent = `+${descPx - maxDescPx} px over (truncates)`;
      descStatusEl.style.color = '#c2410c';
    } else if (maxDescPx - descPx <= 80) {
      descStatusEl.textContent = `${maxDescPx - descPx} px buffer left`;
      descStatusEl.style.color = '#0f4c5c';
    } else {
      descStatusEl.textContent = isMobile ? 'Fits mobile SERP' : 'Fits desktop SERP';
      descStatusEl.style.color = '#059669';
    }
  }
  if (prevTitle) prevTitle.textContent = truncateSerpTitleByPx(serpTitle, maxPx);
  if (prevUrl) prevUrl.textContent = serpUrl;
  if (prevDesc) prevDesc.textContent = truncateSerpDescByPx(cleanDesc, maxDescPx) || 'Write your description above to preview how your page appears on Google Search.';

  const kwInput = document.getElementById('serpKeyword');
  const kwStatusEl = document.getElementById('serpKeywordStatus');
  if (kwStatusEl) {
    const kw = (kwInput?.value || '').trim().toLowerCase();
    if (!kw) {
      kwStatusEl.textContent = 'Optional keyword check';
      kwStatusEl.style.color = 'var(--muted)';
    } else {
      const countOcc = (haystack, needle) => (needle ? haystack.toLowerCase().split(needle).length - 1 : 0);
      const titleHits = countOcc(serpTitle, kw);
      const descHits = countOcc(cleanDesc, kw);
      if (titleHits > 2 || descHits > 3) {
        const warns = [];
        if (titleHits > 2) warns.push(`Title ${titleHits}x (>2)`);
        if (descHits > 3) warns.push(`Desc ${descHits}x (>3)`);
        kwStatusEl.textContent = `Stuffing risk: ${warns.join(', ')}`;
        kwStatusEl.style.color = '#c2410c';
      } else if (titleHits > 0 && descHits > 0) {
        kwStatusEl.textContent = 'Matched in Title + Desc \u2713';
        kwStatusEl.style.color = '#059669';
      } else if (titleHits > 0) {
        kwStatusEl.textContent = 'Title only';
        kwStatusEl.style.color = '#0f4c5c';
      } else if (descHits > 0) {
        kwStatusEl.textContent = 'Desc only';
        kwStatusEl.style.color = '#0f4c5c';
      } else {
        kwStatusEl.textContent = 'Missing from Title & Desc';
        kwStatusEl.style.color = '#c2410c';
      }
    }
  }

  const indiaHookEl = document.getElementById('serpIndiaHookStatus');
  if (indiaHookEl) {
    const combinedSerp = `${serpTitle} ${cleanDesc}`.trim();
    const hooks = [];
    if (/(?:₹\s?\d|\brs\.?\s?\d)/i.test(combinedSerp)) hooks.push('₹ price');
    if (/(?:\d+\s?%|\bflat\s+\d+|\bunder\s+₹?\d+)/i.test(combinedSerp)) hooks.push('% off');
    if (/\b(upi|cod|gst|prepaid|cash on delivery)\b/i.test(combinedSerp)) hooks.push('UPI/COD/GST');
    if (/\b(\d{6}|open|hours|timings?|am|pm|daily|dispatch|jaipur|surat|delhi|mumbai|bengaluru|bangalore|pune|hyderabad|chennai|kolkata|ahmedabad|lucknow|indore|kochi|chandigarh|noida|gurgaon|gurugram)\b/i.test(combinedSerp)) hooks.push('city/pin/hours');
    if (hooks.length >= 2) {
      indiaHookEl.textContent = `Hooks: ${hooks.join(' + ')} \u2713`;
      indiaHookEl.style.color = '#059669';
    } else if (hooks.length === 1) {
      indiaHookEl.textContent = `1 hook (${hooks[0]}) — add UPI/COD, % off, or city/hours`;
      indiaHookEl.style.color = '#0f4c5c';
    } else {
      indiaHookEl.textContent = 'Missing ₹ price, % off, UPI/COD/GST, or city/hours';
      indiaHookEl.style.color = '#c2410c';
    }
  }

  const mobileHookEl = document.getElementById('serpMobileHookStatus');
  if (mobileHookEl) {
    const first50 = serpTitle.slice(0, 50);
    const first50Lower = first50.toLowerCase();
    const kwRaw = (kwInput?.value || '').trim().toLowerCase();
    const kwList = kwRaw.split(/\s+/).map(t => t.replace(/[^a-z0-9]/g, '')).filter(t => t.length >= 2);
    const hasKwIn50 = kwList.length === 0 || kwList.every(t => first50Lower.includes(t));
    const signals50 = [];
    if (/(?:₹\s?\d|\brs\.?\s?\d|\d+\s?%|\bunder\s+₹?\d+)/i.test(first50)) signals50.push('price/offer');
    if (/\b\d+(?:\.\d+)?\s*(?:ml|l|ltr|g|gm|gms|kg|mg|pack|pcs|pc|set|pair|pairs|units?|tabs?|caps?)\b/i.test(first50)) signals50.push('pack-size');
    if (/\b(upi|cod|gst|free|combo|kit|pure|organic|handmade)\b/i.test(first50)) signals50.push('buyer-proof');

    if (hasKwIn50 && signals50.length >= 1) {
      const kwNote = kwList.length > 0 ? 'keyword + ' : '';
      mobileHookEl.textContent = `Strong 50ch hook (${kwNote}${signals50.join(' + ')}) \u2713`;
      mobileHookEl.style.color = '#059669';
    } else if (!hasKwIn50 && signals50.length >= 1) {
      mobileHookEl.textContent = `Move keyword into first 50 chars (has ${signals50[0]})`;
      mobileHookEl.style.color = '#0f4c5c';
    } else if (hasKwIn50 && kwList.length > 0) {
      mobileHookEl.textContent = 'Keyword in 50ch — add ₹ price, % off, or pack-size early';
      mobileHookEl.style.color = '#0f4c5c';
    } else {
      mobileHookEl.textContent = 'Put keyword + ₹ price or pack-size in first 50 chars';
      mobileHookEl.style.color = '#c2410c';
    }
  }

  const ogStatusEl = document.getElementById('serpOgStatus');
  if (ogStatusEl) {
    const ogTitleRaw = (document.getElementById('ogTitleInput')?.value || '').trim();
    const ogDescRaw = (document.getElementById('ogDescInput')?.value || '').replace(/\s+/g, ' ').trim();
    const ogTitleLen = (ogTitleRaw || serpTitle).trim().length;
    const ogDescLen = (ogDescRaw || cleanDesc).length;
    if (ogDescLen === 0) {
      ogStatusEl.textContent = 'Add description for WhatsApp og:description';
      ogStatusEl.style.color = 'var(--muted)';
    } else if (ogTitleLen <= 60 && ogDescLen <= 110) {
      ogStatusEl.textContent = `OG Ready (${ogTitleLen}/60 title · ${ogDescLen}/110 desc) \u2713`;
      ogStatusEl.style.color = '#059669';
    } else {
      const warns = [];
      if (ogTitleLen > 60) warns.push(`og:title ${ogTitleLen}/60`);
      if (ogDescLen > 110) warns.push(`og:description ${ogDescLen}/110`);
      ogStatusEl.textContent = `WhatsApp trim risk: ${warns.join(', ')}`;
      ogStatusEl.style.color = '#c2410c';
    }
  }

  const slugStatusEl = document.getElementById('serpSlugStatus');
  if (slugStatusEl) {
    let rawPath = '';
    try {
      const parsed = new URL(serpUrl.startsWith('http') ? serpUrl : 'https://' + serpUrl);
      rawPath = (parsed.pathname || '') + (parsed.search || '');
    } catch (_) {
      rawPath = serpUrl.replace(/^https?:\/\/[^/]+/i, '');
    }
    const cleanPath = rawPath.replace(/^\/+|\/+$/g, '');
    const kw = (kwInput?.value || '').trim().toLowerCase();
    const kwTokens = kw.split(/\s+/).map(t => t.replace(/[^a-z0-9]/g, '')).filter(t => t.length >= 2);
    if (!cleanPath) {
      slugStatusEl.textContent = 'Homepage URL (add /slug for product pages)';
      slugStatusEl.style.color = 'var(--muted)';
    } else {
      const hasBadChars = /[A-Z_\s?&=]/.test(cleanPath);
      const tooLong = cleanPath.length > 65;
      if (hasBadChars || tooLong) {
        const issues = [];
        if (hasBadChars) issues.push('non-kebab chars');
        if (tooLong) issues.push(`${cleanPath.length}ch (>65)`);
        slugStatusEl.textContent = `Needs cleanup (${issues.join(', ')}) — click Auto-Clean Slug`;
        slugStatusEl.style.color = '#c2410c';
      } else if (kwTokens.length > 0) {
        const lowerPath = cleanPath.toLowerCase();
        const missing = kwTokens.filter(t => !lowerPath.includes(t));
        if (missing.length === 0) {
          slugStatusEl.textContent = `Aligned with keyword (${cleanPath.length}ch) \u2713`;
          slugStatusEl.style.color = '#059669';
        } else {
          slugStatusEl.textContent = `Clean slug · missing "${missing[0]}"`;
          slugStatusEl.style.color = '#0f4c5c';
        }
      } else {
        slugStatusEl.textContent = `Clean kebab-case slug (${cleanPath.length}ch) \u2713`;
        slugStatusEl.style.color = '#059669';
      }
    }
  }
  updateCopyCraftSlopGuard();
  updateCopyCraftCtrGuard();
}

function setSerpDeviceMode(mode) {
  serpDeviceMode = mode === 'mobile' ? 'mobile' : 'desktop';
  document.querySelectorAll('#serpDeviceToggle .serp-toggle-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.serpDevice === serpDeviceMode);
  });
  const card = document.getElementById('serpPreviewCard');
  if (card) card.classList.toggle('is-mobile', serpDeviceMode === 'mobile');
  updateFormatter();
}

function autoCleanSerpSlug() {
  const titleEl = document.getElementById('serpTitleInput');
  const urlEl = document.getElementById('serpUrlInput');
  if (!urlEl) return;

  const rawTitle = (titleEl?.value || '').trim();
  const stopWords = new Set([
    'a', 'an', 'the', 'and', 'or', 'but', 'for', 'of', 'in', 'on', 'at',
    'to', 'from', 'by', 'with', 'as', 'is', 'are', 'was', 'were', 'be',
    'into', 'onto', 'per', 'via'
  ]);

  const tokens = rawTitle
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/[\s-]+/)
    .filter(w => w && !stopWords.has(w));

  let slug = tokens.join('-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  if (slug.length > 60) {
    slug = slug.slice(0, 60).replace(/-[^-]*$/, '') || slug.slice(0, 60);
  }
  if (!slug) slug = 'product-page';

  const currentUrl = (urlEl.value || '').trim() || 'https://kitedesk.in';
  let prefix = 'https://kitedesk.in';
  const protoMatch = currentUrl.match(/^(https?:\/\/[^\/?#]+)/i);
  if (protoMatch) {
    prefix = protoMatch[1];
  } else {
    const bareHost = currentUrl.split(/[\/?#]/)[0];
    if (bareHost) prefix = 'https://' + bareHost;
  }

  urlEl.value = `${prefix.replace(/\/+$/, '')}/${slug}`;
  updateFormatter();
}

function formatAs(mode) {
  const el = document.getElementById('fmtInput');
  if (!el) return;
  let t = el.value;
  if (mode === 'bullets') {
    t = t.split('\n').map(l => l.trim()).filter(Boolean).map(l => l.replace(/^[•\-\*]\s*/, '')).map(l => `• ${l}`).join('\n');
  } else if (mode === 'checks') {
    t = t.split('\n').map(l => l.trim()).filter(Boolean).map(l => l.replace(/^[✓•\-\*]\s*/, '')).map(l => `✓ ${l}`).join('\n');
  } else if (mode === 'clean') {
    t = t.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
  } else if (mode === 'title') {
    t = t.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
  } else if (mode === 'slug') {
    t = t.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  } else if (mode === 'wacard') {
    const rawLines = t.split('\n').map(l => l.trim()).filter(Boolean)
      .map(l => l.replace(/^[✓•\-]\s*/, '').trim());
    const cleanField = (line, labelRe) => line.replace(labelRe, '').replace(/^\*+|\*+$/g, '').trim();
    const serpTitle = (document.getElementById('serpTitleInput')?.value || '').trim();

    let productName = '';
    let priceVal = '';
    let etaVal = '';
    let upiVal = '';

    for (const line of rawLines) {
      if (/^\*?price:?\*?/i.test(line)) {
        priceVal = cleanField(line, /^\*?price:?\*?\s*/i);
      } else if (/^\*?dispatch(?:\s*eta)?:?\*?/i.test(line)) {
        etaVal = cleanField(line, /^\*?dispatch(?:\s*eta)?:?\*?\s*/i);
      } else if (/^\*?upi\s*offer:?\*?/i.test(line)) {
        upiVal = cleanField(line, /^\*?upi\s*offer:?\*?\s*/i);
      } else if (!productName) {
        productName = line.replace(/^\*+|\*+$/g, '').trim();
      } else if (!priceVal && /(?:₹|rs\.?\s*|inr\s*)\d/i.test(line)) {
        priceVal = line.replace(/^\*+|\*+$/g, '').trim();
      } else if (!etaVal && /(dispatch|ship|deliver|eta|hrs?|hours?|days?)/i.test(line)) {
        etaVal = line.replace(/^\*+|\*+$/g, '').trim();
      } else if (!upiVal && /(upi|prepaid|offer|discount|cashback|\boff\b)/i.test(line)) {
        upiVal = line.replace(/^\*+|\*+$/g, '').trim();
      }
    }

    if (!productName) productName = serpTitle || 'Product Name';
    if (!priceVal) priceVal = '₹1,549 (Incl. GST)';
    if (!etaVal) etaVal = 'Dispatches in 24 hrs (Pan-India)';
    if (!upiVal) upiVal = 'Flat ₹100 OFF on Prepaid UPI';

    t = [
      `*${productName}*`,
      `• *Price:* ${priceVal}`,
      `• *Dispatch ETA:* ${etaVal}`,
      `• *UPI Offer:* ${upiVal}`
    ].join('\n');
  } else if (mode === 'festive') {
    const rawLines = t.split('\n').map(l => l.trim()).filter(Boolean)
      .map(l => l.replace(/^[✓•\-]\s*/, '').trim());
    const cleanField = (line, labelRe) => line.replace(labelRe, '').replace(/^\*+|\*+$/g, '').trim();
    const serpTitle = (document.getElementById('serpTitleInput')?.value || '').trim();

    let productName = '';
    let upiSavings = '';
    let sameDayShip = '';
    let waOrder = '';

    for (const line of rawLines) {
      if (/^\*?festive\s*dispatch\s*offer\*?$/i.test(line)) continue;
      if (/^\*?upi\s*savings:?\*?/i.test(line)) {
        upiSavings = cleanField(line, /^\*?upi\s*savings:?\*?\s*/i);
      } else if (/^\*?same[-\s]*day\s*ship(?:ping)?:?\*?/i.test(line)) {
        sameDayShip = cleanField(line, /^\*?same[-\s]*day\s*ship(?:ping)?:?\*?\s*/i);
      } else if (/^\*?order\s*via\s*whatsapp:?\*?/i.test(line)) {
        waOrder = cleanField(line, /^\*?order\s*via\s*whatsapp:?\*?\s*/i);
      } else if (!productName && !/(?:₹|rs\.?\s*|inr\s*)\d/i.test(line)) {
        productName = line.replace(/^\*+|\*+$/g, '').trim();
      } else if (!upiSavings && /(upi|prepaid|offer|discount|save|savings|off|₹|rs\.?|inr)/i.test(line)) {
        upiSavings = line.replace(/^\*+|\*+$/g, '').trim();
      } else if (!sameDayShip && /(dispatch|ship|cut[-\s]*off|pm|am|same[-\s]*day|eta|deliver)/i.test(line)) {
        sameDayShip = line.replace(/^\*+|\*+$/g, '').trim();
      } else if (!waOrder && /(whatsapp|wa\.me|reply|dm|pincode|order)/i.test(line)) {
        waOrder = line.replace(/^\*+|\*+$/g, '').trim();
      }
    }

    if (!productName) productName = serpTitle;
    if (!upiSavings) upiSavings = 'Flat ₹150 OFF on Prepaid UPI (Zero COD Fee)';
    if (!sameDayShip) sameDayShip = 'Dispatches today on orders paid before 4:00 PM IST';
    if (!waOrder) waOrder = 'Reply with your pincode and size/variant to get your instant UPI QR';

    const lines = ['*Festive Dispatch Offer*'];
    if (productName) lines.push(`*${productName}*`);
    lines.push(
      `• *UPI Savings:* ${upiSavings}`,
      `• *Same-Day Ship:* ${sameDayShip}`,
      `• *Order via WhatsApp:* ${waOrder}`
    );
    t = lines.join('\n');
  }
  el.value = t;
  updateFormatter();
}

function updateGbpProfile() {
  const descEl = document.getElementById('gbpDescInput');
  if (!descEl) return;
  const text = descEl.value;
  const chars = text.length;
  const city = (document.getElementById('gbpCityInput')?.value || '').trim();
  const service = (document.getElementById('gbpServiceInput')?.value || '').trim();

  const cntEl = document.getElementById('gbpCntChars');
  const leftEl = document.getElementById('gbpCntLeft');
  const cityEl = document.getElementById('gbpCityStatus');
  const svcEl = document.getElementById('gbpServiceStatus');
  const prevEl = document.getElementById('gbpPrevSnippet');

  if (cntEl) cntEl.textContent = `${chars} / 750`;
  if (leftEl) {
    leftEl.textContent = chars <= 750 ? `${750 - chars} left` : `${chars - 750} over`;
    leftEl.style.color = chars <= 750 ? 'var(--brand)' : 'var(--danger)';
  }

  const lowerText = text.toLowerCase();
  if (cityEl) {
    if (!city) {
      cityEl.textContent = 'Enter city';
      cityEl.style.color = 'var(--muted)';
    } else {
      const hasCity = lowerText.includes(city.toLowerCase());
      cityEl.textContent = hasCity ? 'Found' : 'Missing';
      cityEl.style.color = hasCity ? 'var(--brand)' : 'var(--danger)';
    }
  }
  if (svcEl) {
    if (!service) {
      svcEl.textContent = 'Enter service';
      svcEl.style.color = 'var(--muted)';
    } else {
      const hasSvc = lowerText.includes(service.toLowerCase());
      svcEl.textContent = hasSvc ? 'Found' : 'Missing';
      svcEl.style.color = hasSvc ? 'var(--brand)' : 'var(--danger)';
    }
  }
  if (prevEl) {
    const clean = text.replace(/\s+/g, ' ').trim();
    prevEl.textContent = clean ? clean.slice(0, 750) : 'Write your Google Business Profile description to check length and local keyword coverage.';
  }
  updateCopyCraftSlopGuard();
  updateCopyCraftCtrGuard();
}

function formatGbpClean() {
  const descEl = document.getElementById('gbpDescInput');
  if (!descEl) return;
  const cleaned = descEl.value.replace(/[ \t]+/g, ' ').replace(/\n{2,}/g, ' ').trim().slice(0, 750);
  descEl.value = cleaned;
  updateGbpProfile();
}

function appendGbpCta() {
  const descEl = document.getElementById('gbpDescInput');
  if (!descEl) return;
  const cta = 'Message us on WhatsApp or visit today.';
  let base = descEl.value.replace(/[ \t]+/g, ' ').replace(/\n{2,}/g, ' ').trim();
  if (base.toLowerCase().includes('message us on whatsapp or visit today')) {
    descEl.value = base.slice(0, 749);
    updateGbpProfile();
    return;
  }
  if (!base) {
    descEl.value = cta;
    updateGbpProfile();
    return;
  }
  const hasEndPunct = /[.!?]$/.test(base);
  const sep = hasEndPunct ? ' ' : '. ';
  const maxBaseLen = 749 - sep.length - cta.length;
  if (base.length > maxBaseLen) {
    base = base.slice(0, maxBaseLen).replace(/[,;:\s]+$/, '').trim();
    const lastSpace = base.lastIndexOf(' ');
    if (lastSpace > Math.floor(maxBaseLen * 0.7)) {
      base = base.slice(0, lastSpace);
    }
    base = base.replace(/[.,;:\s]+$/, '');
    descEl.value = base ? `${base}. ${cta}` : cta;
  } else {
    descEl.value = `${base}${sep}${cta}`;
  }
  updateGbpProfile();
}
function getSavedCopyCraftDrafts() {
  try {
    const raw = localStorage.getItem('cc_saved_drafts');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.slice(0, 6);
    }
  } catch (e) {}
  return [];
}

function renderSavedCopyCraftBar() {
  const container = document.getElementById('ccSavedList');
  if (!container) return;
  const list = getSavedCopyCraftDrafts();
  if (!list.length) {
    container.innerHTML = '<span class="muted" style="font-size:0.76rem;">No saved drafts yet. Click "+ Save Draft" to store up to 6 bio/SERP/GBP drafts locally.</span>';
    return;
  }
  container.innerHTML = list.map((item, idx) => {
    const safeLabel = escapeHtml((item.label || 'Saved Draft').slice(0, 28));
    const rawSnippet = (item.fmtInput || item.gbpDesc || item.serpTitle || '').replace(/\s+/g, ' ').trim();
    const safeSnippet = escapeHtml(rawSnippet.slice(0, 24));
    return `
      <span class="bf-saved-chip" onclick="loadSavedCopyCraftDraft(${idx})" title="Click to reload ${safeLabel}${safeSnippet ? ' — ' + safeSnippet : ''}">
        <span>${safeLabel}${safeSnippet ? ` &bull; <span class="muted" style="font-weight:400;">${safeSnippet}</span>` : ''}</span>
        <button type="button" class="bf-saved-del" onclick="deleteSavedCopyCraftDraft(${idx}, event)" aria-label="Delete saved draft ${safeLabel}" title="Remove saved draft">&times;</button>
      </span>
    `;
  }).join('');
}

function saveCopyCraftDraft() {
  const fmtEl = document.getElementById('fmtInput');
  const gbpEl = document.getElementById('gbpDescInput');
  if (!fmtEl && !gbpEl) return;
  const labelInput = document.getElementById('ccSaveLabel');
  const serpTitle = (document.getElementById('serpTitleInput')?.value || '').trim();
  const gbpCity = (document.getElementById('gbpCityInput')?.value || '').trim();
  const rawLabel = (labelInput?.value || '').trim()
    || serpTitle.slice(0, 28)
    || (gbpCity ? `${gbpCity} GBP` : '')
    || 'Saved Draft';
  const entry = {
    label: rawLabel.slice(0, 28),
    serpTitle: serpTitle,
    serpUrl: (document.getElementById('serpUrlInput')?.value || '').trim(),
    ogTitle: (document.getElementById('ogTitleInput')?.value || '').trim(),
    ogDesc: (document.getElementById('ogDescInput')?.value || '').trim(),
    serpKeyword: (document.getElementById('serpKeyword')?.value || '').trim(),
    schemaType: (document.getElementById('schemaTypeSelect')?.value || 'WebPage').trim(),
    fmtInput: fmtEl ? fmtEl.value : '',
    gbpCity: gbpCity,
    gbpService: (document.getElementById('gbpServiceInput')?.value || '').trim(),
    gbpDesc: gbpEl ? gbpEl.value : '',
    ctrImpressions: Number(document.getElementById('ccCtrImpressions')?.value) || 14000,
    ctrAov: Number(document.getElementById('ccCtrAov')?.value) || 549,
    ctrConvPct: Number(document.getElementById('ccCtrConvPct')?.value) || 2.8,
    pdpPrice: Number(document.getElementById('ccPdpPrice')?.value) || 549,
    pdpPackSize: (document.getElementById('ccPdpPackSize')?.value || '').trim(),
    pdpDispatch: (document.getElementById('ccPdpDispatch')?.value || '').trim(),
    pdpBullets: document.getElementById('ccPdpBullets')?.value || '',
    pdpFaq: document.getElementById('ccPdpFaqInput')?.value || ''
  };
  const list = getSavedCopyCraftDrafts().filter(item => (item.label || '').toLowerCase() !== entry.label.toLowerCase());
  list.unshift(entry);
  const trimmed = list.slice(0, 6);
  try {
    localStorage.setItem('cc_saved_drafts', JSON.stringify(trimmed));
  } catch (e) {}
  if (labelInput) labelInput.value = '';
  renderSavedCopyCraftBar();
}

function loadSavedCopyCraftDraft(idx) {
  const list = getSavedCopyCraftDrafts();
  const d = list[idx];
  if (!d) return;
  if (document.getElementById('serpTitleInput')) document.getElementById('serpTitleInput').value = d.serpTitle || '';
  if (document.getElementById('serpUrlInput')) document.getElementById('serpUrlInput').value = d.serpUrl || '';
  if (document.getElementById('ogTitleInput')) document.getElementById('ogTitleInput').value = d.ogTitle || '';
  if (document.getElementById('ogDescInput')) document.getElementById('ogDescInput').value = d.ogDesc || '';
  if (document.getElementById('serpKeyword')) document.getElementById('serpKeyword').value = d.serpKeyword || '';
  if (document.getElementById('schemaTypeSelect') && d.schemaType) document.getElementById('schemaTypeSelect').value = d.schemaType;
  if (document.getElementById('fmtInput')) document.getElementById('fmtInput').value = d.fmtInput || '';
  if (document.getElementById('gbpCityInput')) document.getElementById('gbpCityInput').value = d.gbpCity || '';
  if (document.getElementById('gbpServiceInput')) document.getElementById('gbpServiceInput').value = d.gbpService || '';
  if (document.getElementById('gbpDescInput')) document.getElementById('gbpDescInput').value = d.gbpDesc || '';
  if (document.getElementById('ccCtrImpressions') && d.ctrImpressions) document.getElementById('ccCtrImpressions').value = d.ctrImpressions;
  if (document.getElementById('ccCtrAov') && d.ctrAov) document.getElementById('ccCtrAov').value = d.ctrAov;
  if (document.getElementById('ccCtrConvPct') && d.ctrConvPct) document.getElementById('ccCtrConvPct').value = d.ctrConvPct;
  if (document.getElementById('ccPdpPrice') && d.pdpPrice) document.getElementById('ccPdpPrice').value = d.pdpPrice;
  if (document.getElementById('ccPdpPackSize') && d.pdpPackSize !== undefined) document.getElementById('ccPdpPackSize').value = d.pdpPackSize;
  if (document.getElementById('ccPdpDispatch') && d.pdpDispatch !== undefined) document.getElementById('ccPdpDispatch').value = d.pdpDispatch;
  if (document.getElementById('ccPdpBullets') && d.pdpBullets !== undefined) document.getElementById('ccPdpBullets').value = d.pdpBullets;
  if (document.getElementById('ccPdpFaqInput') && d.pdpFaq !== undefined) document.getElementById('ccPdpFaqInput').value = d.pdpFaq;
  updateFormatter();
  updateGbpProfile();
  updateCopyCraftCtrGuard();
  updateCopyCraftPdpGuard();
}

function deleteSavedCopyCraftDraft(idx, ev) {
  if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
  const list = getSavedCopyCraftDrafts();
  list.splice(idx, 1);
  try {
    localStorage.setItem('cc_saved_drafts', JSON.stringify(list));
  } catch (e) {}
  renderSavedCopyCraftBar();
}

function clearSavedCopyCraftDrafts() {
  try {
    localStorage.removeItem('cc_saved_drafts');
  } catch (e) {}
  renderSavedCopyCraftBar();
}

function exportCopyCraftDraftsCsv() {
  let list = getSavedCopyCraftDrafts();
  if (!list.length) {
    const fmtEl = document.getElementById('fmtInput');
    const gbpEl = document.getElementById('gbpDescInput');
    const serpTitle = (document.getElementById('serpTitleInput')?.value || '').trim();
    const serpUrl = (document.getElementById('serpUrlInput')?.value || '').trim();
    const gbpCity = (document.getElementById('gbpCityInput')?.value || '').trim();
    const gbpService = (document.getElementById('gbpServiceInput')?.value || '').trim();
    const rawLabel = (document.getElementById('ccSaveLabel')?.value || '').trim()
      || serpTitle.slice(0, 28)
      || (gbpCity ? `${gbpCity} GBP` : '')
      || 'Live Draft';
    list = [{
      label: rawLabel.slice(0, 28),
      serpTitle: serpTitle,
      serpUrl: serpUrl,
      fmtInput: fmtEl ? fmtEl.value : '',
      gbpCity: gbpCity,
      gbpService: gbpService,
      gbpDesc: gbpEl ? gbpEl.value : ''
    }];
  }

  const headers = ['Label', 'BioCopy', 'SerpTitle', 'SerpURL', 'SerpDesc', 'GbpDesc'];
  const lines = [headers.map(escapeCsvCell).join(',')];

  list.forEach(item => {
    const bioCopy = String(item.fmtInput || '');
    const cleanDesc = bioCopy.replace(/\s+/g, ' ').trim();
    const serpDesc = (typeof truncateSerpDescByPx === 'function')
      ? truncateSerpDescByPx(cleanDesc, 920)
      : cleanDesc.slice(0, 160);
    const row = [
      item.label || 'Saved Draft',
      bioCopy,
      item.serpTitle || '',
      item.serpUrl || '',
      serpDesc,
      item.gbpDesc || ''
    ].map(escapeCsvCell);
    lines.push(row.join(','));
  });

  const csvContent = '\uFEFF' + lines.join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `copycraft-drafts-${stamp}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

updateGbpProfile();
updateFormatter();
renderSavedCopyCraftBar();
updateCopyCraftPdpGuard();

/* 4. MARGINMINT — D2C UNIT ECONOMICS, VOLUMETRIC WEIGHT, COD RTO & ROAS CALCULATOR */
function calcVolumetricWeight(autoApply) {
  const lenEl = document.getElementById('mmLen');
  if (!lenEl) return;
  const deadWt = Math.max(0.05, Number(document.getElementById('mmDeadWt')?.value) || 0);
  const L = Math.max(1, Number(lenEl.value) || 0);
  const W = Math.max(1, Number(document.getElementById('mmWid')?.value) || 0);
  const H = Math.max(1, Number(document.getElementById('mmHgt')?.value) || 0);
  const slabRate = Math.max(1, Number(document.getElementById('mmSlabRate')?.value) || 42.5);
  const cur = document.getElementById('mmCur')?.value || '₹';

  const volWt = (L * W * H) / 5000;
  const chargeWt = Math.max(deadWt, volWt);
  const billedBy = volWt > deadWt ? 'Volumetric' : 'Dead Wt';
  const slabs = Math.max(1, Math.ceil(chargeWt / 0.5));
  const suggestedShip = Math.round(slabs * slabRate);

  const volEl = document.getElementById('mmVolWt');
  const chargeEl = document.getElementById('mmChargeWt');
  const sugEl = document.getElementById('mmSuggestedShip');

  if (volEl) volEl.textContent = `${volWt.toFixed(2)} kg`;
  if (chargeEl) chargeEl.textContent = `${chargeWt.toFixed(2)} kg (${billedBy} • ${slabs} × 0.5kg)`;
  if (sugEl) sugEl.textContent = `${cur}${suggestedShip}`;

  if (autoApply) {
    const shipEl = document.getElementById('mmShip');
    if (shipEl) {
      shipEl.value = suggestedShip;
      calcMargin();
    }
  }
  return suggestedShip;
}

function applyVolumetricShip() {
  const suggested = calcVolumetricWeight(true);
  if (typeof suggested === 'number') {
    calcMargin();
  }
}

function calcMargin() {
  const sell = Number(document.getElementById('mmSell')?.value) || 0;
  const unitCogs = Number(document.getElementById('mmCogs')?.value) || 0;
  const qtyRaw = Number(document.getElementById('mmQty')?.value);
  const qty = Number.isFinite(qtyRaw) && qtyRaw >= 1 ? Math.round(qtyRaw) : 1;
  const cogs = unitCogs * qty;
  const ship = Number(document.getElementById('mmShip')?.value) || 0;
  const pack = Number(document.getElementById('mmPack')?.value) || 0;
  const feePct = Number(document.getElementById('mmFee')?.value) || 0;
  const mktFeePct = Math.max(0, Number(document.getElementById('mmMktFee')?.value) || 0);
  const gstPct = Number(document.getElementById('mmGst')?.value) || 0;
  const rtoPct = Math.min(90, Math.max(0, Number(document.getElementById('mmRto')?.value) || 0));
  const revShipRaw = Number(document.getElementById('mmRevShip')?.value);
  const revShip = Number.isFinite(revShipRaw) && revShipRaw >= 0 ? revShipRaw : 75;
  const cur = document.getElementById('mmCur')?.value || '₹';
  if (!document.getElementById('mmNet')) return;

  calcVolumetricWeight(false);

  const feeAmt = sell * (feePct / 100);
  const mktFeeAmt = sell * (mktFeePct / 100);
  const gstAmt = sell - (sell / (1 + gstPct / 100));
  const rtoCostPerReturn = ship + revShip + pack;
  const rtoLossPerDelivered = rtoPct > 0 && rtoPct < 100
    ? ((rtoPct / 100) / (1 - rtoPct / 100)) * rtoCostPerReturn
    : 0;

  const opsTotal = ship + pack + feeAmt + mktFeeAmt + rtoLossPerDelivered;
  const totalCost = cogs + opsTotal + gstAmt;
  const net = sell - totalCost;
  const marginPct = sell > 0 ? (net / sell) * 100 : 0;
  const breakevenRoas = net > 0 ? (sell / net) : 0;

  document.getElementById('mmNet').textContent = `${cur}${net.toFixed(2)}`;
  document.getElementById('mmNet').style.color = net >= 0 ? 'var(--brand)' : 'var(--danger)';
  document.getElementById('mmMarginPct').textContent = `${marginPct.toFixed(1)}%`;
  document.getElementById('mmRoas').textContent = breakevenRoas > 0 ? `${breakevenRoas.toFixed(2)}x` : 'N/A';
  document.getElementById('mmCostTotal').textContent = `${cur}${totalCost.toFixed(2)}`;
  document.getElementById('mmFeeAmt').textContent = `${cur}${(feeAmt + mktFeeAmt).toFixed(2)}`;
  const mktFeeEl = document.getElementById('mmMktFeeAmt');
  if (mktFeeEl) mktFeeEl.textContent = `${cur}${mktFeeAmt.toFixed(2)}`;
  document.getElementById('mmGstAmt').textContent = `${cur}${gstAmt.toFixed(2)}`;
  const rtoEl = document.getElementById('mmRtoAmt');
  if (rtoEl) rtoEl.textContent = `${cur}${rtoLossPerDelivered.toFixed(2)}`;
  const rtoLoss100 = 100 * (rtoPct / 100) * rtoCostPerReturn;
  const net100AfterRto = 100 * net * (1 - (rtoPct / 100));
  const rtoLoss100El = document.getElementById('mmRtoLoss100');
  if (rtoLoss100El) {
    rtoLoss100El.textContent = `${cur}${Math.round(rtoLoss100).toLocaleString('en-IN')}`;
    rtoLoss100El.style.color = rtoLoss100 > 0 ? 'var(--danger)' : 'var(--brand)';
  }
  const net100El = document.getElementById('mmNet100AfterRto');
  if (net100El) {
    const sign = net100AfterRto < 0 ? '-' : '';
    net100El.textContent = `${sign}${cur}${Math.round(Math.abs(net100AfterRto)).toLocaleString('en-IN')}`;
    net100El.style.color = net100AfterRto >= 0 ? 'var(--brand)' : 'var(--danger)';
  }

  const exGstRev = sell / (1 + gstPct / 100);
  const contribBeforeAds = exGstRev - cogs - pack - ship - feeAmt - mktFeeAmt - rtoLossPerDelivered;
  const contribEl = document.getElementById('mmContribProfit');
  if (contribEl) {
    const contribPct = exGstRev > 0 ? (contribBeforeAds / exGstRev) * 100 : 0;
    contribEl.textContent = `${cur}${contribBeforeAds.toFixed(2)} (${contribPct.toFixed(1)}% Ex-GST)`;
    contribEl.style.color = contribBeforeAds >= 0 ? 'var(--brand)' : 'var(--danger)';
  }
  const breakEvenRoasEl = document.getElementById('mmBreakEvenRoas');
  if (breakEvenRoasEl) {
    const cm2 = contribBeforeAds;
    const cm2Roas = (cm2 > 0 && sell > 0) ? (sell / cm2) : 0;
    if (Number.isFinite(cm2Roas) && cm2Roas > 0) {
      breakEvenRoasEl.textContent = `${cm2Roas.toFixed(2)}\u00d7`;
      breakEvenRoasEl.style.color = 'var(--brand)';
    } else {
      breakEvenRoasEl.textContent = 'Unprofitable';
      breakEvenRoasEl.style.color = 'var(--danger)';
    }
  }

  const prepaidShareRaw = Number(document.getElementById('mmPrepaidShare')?.value);
  const prepaidShare = Number.isFinite(prepaidShareRaw) ? Math.min(100, Math.max(0, prepaidShareRaw)) : 35;
  const prepaidDiscRaw = Number(document.getElementById('mmPrepaidDisc')?.value);
  const prepaidDisc = Number.isFinite(prepaidDiscRaw) ? Math.max(0, prepaidDiscRaw) : 75;

  const rtoFrac = Math.min(0.99, Math.max(0, rtoPct / 100));
  const codNetPerPlaced = net * (1 - rtoFrac);
  const prepaidSell = Math.max(0, sell - prepaidDisc);
  const prepaidFee = prepaidSell * (feePct / 100);
  const prepaidMktFee = prepaidSell * (mktFeePct / 100);
  const prepaidGst = prepaidSell - (prepaidSell / (1 + gstPct / 100));
  const prepaidNetPerOrder = prepaidSell - cogs - ship - pack - prepaidFee - prepaidMktFee - prepaidGst;

  const blended100 = (prepaidShare * prepaidNetPerOrder) + ((100 - prepaidShare) * codNetPerPlaced);
  const allCod100 = 100 * codNetPerPlaced;
  const codGain = blended100 - allCod100;

  const blendedEl = document.getElementById('mmBlended100');
  if (blendedEl) {
    blendedEl.textContent = `${cur}${Math.round(blended100).toLocaleString('en-IN')}`;
    blendedEl.style.color = blended100 >= 0 ? 'var(--brand)' : 'var(--danger)';
  }
  const gainEl = document.getElementById('mmCodGain');
  if (gainEl) {
    const sign = codGain >= 0 ? '+' : '-';
    gainEl.textContent = `${sign}${cur}${Math.round(Math.abs(codGain)).toLocaleString('en-IN')}`;
    gainEl.style.color = codGain >= 0 ? 'var(--brand)' : 'var(--danger)';
  }

  const prepaidProfitAtZeroDisc = sell - cogs - ship - pack - feeAmt - mktFeeAmt - gstAmt;
  const maxSafePrepaidDisc = Math.max(0, prepaidProfitAtZeroDisc - codNetPerPlaced);
  const maxPrepaidDiscEl = document.getElementById('mmMaxPrepaidDisc');
  if (maxPrepaidDiscEl) {
    maxPrepaidDiscEl.textContent = `${cur}${Math.round(maxSafePrepaidDisc).toLocaleString('en-IN')}`;
    maxPrepaidDiscEl.style.color = maxSafePrepaidDisc > 0 ? 'var(--brand)' : 'var(--muted)';
  }

  const targetNetProfit = sell * 0.15;
  const maxSafeCpa = Math.max(0, (net - targetNetProfit) * (1 - rtoFrac));
  const maxCpaEl = document.getElementById('mmMaxCpa');
  if (maxCpaEl) {
    maxCpaEl.textContent = `${cur}${maxSafeCpa.toFixed(2)}`;
    maxCpaEl.style.color = maxSafeCpa > 0 ? 'var(--brand)' : 'var(--danger)';
  }

  const cpa = Math.max(0, Number(document.getElementById('mmCpa')?.value) || 0);
  const cpaPerDelivered = cpa / (1 - rtoFrac);
  const fixedDeliveredCost = cogs + ship + pack + rtoLossPerDelivered + cpaPerDelivered;
  const targetMrpDenom = (1 / (1 + gstPct / 100)) - (feePct / 100) - (mktFeePct / 100) - 0.20;
  const targetMrp = targetMrpDenom > 0 ? fixedDeliveredCost / targetMrpDenom : 0;
  const targetMrpEl = document.getElementById('mmTargetMrp');
  if (targetMrpEl) {
    targetMrpEl.textContent = targetMrp > 0
      ? `${cur}${Math.ceil(targetMrp).toLocaleString('en-IN')}`
      : 'N/A';
    targetMrpEl.style.color = targetMrp > 0 ? 'var(--brand)' : 'var(--danger)';
  }

  const monthlyOrdersRaw = Number(document.getElementById('mmMonthlyOrders')?.value);
  const monthlyOrders = Number.isFinite(monthlyOrdersRaw) && monthlyOrdersRaw > 0 ? Math.round(monthlyOrdersRaw) : 300;
  const fixedOverheadRaw = Number(document.getElementById('mmFixedOverhead')?.value);
  const fixedOverhead = Number.isFinite(fixedOverheadRaw) && fixedOverheadRaw >= 0 ? fixedOverheadRaw : 25000;
  const targetProfitRaw = Number(document.getElementById('mmTargetProfit')?.value);
  const targetProfit = Number.isFinite(targetProfitRaw) && targetProfitRaw >= 0 ? targetProfitRaw : 150000;
  const blendedUnitProfit = (blended100 / 100) - cpa;
  const monthlyNetProfit = (blendedUnitProfit * monthlyOrders) - fixedOverhead;
  const breakEvenOrders = fixedOverhead === 0
    ? 0
    : (blendedUnitProfit > 0 ? Math.ceil(fixedOverhead / blendedUnitProfit) : null);
  const ordersForGoal = blendedUnitProfit > 0
    ? Math.ceil((fixedOverhead + targetProfit) / blendedUnitProfit)
    : null;
  const monthlyRtoBurn = monthlyOrders * ((100 - prepaidShare) / 100) * rtoFrac * rtoCostPerReturn;

  const monthlyProfitEl = document.getElementById('mmMonthlyProfit');
  if (monthlyProfitEl) {
    const sign = monthlyNetProfit < 0 ? '-' : '';
    monthlyProfitEl.textContent = `${sign}${cur}${Math.round(Math.abs(monthlyNetProfit)).toLocaleString('en-IN')}`;
    monthlyProfitEl.style.color = monthlyNetProfit >= 0 ? 'var(--brand)' : 'var(--danger)';
  }
  const breakEvenEl = document.getElementById('mmBreakEvenOrders');
  if (breakEvenEl) {
    if (breakEvenOrders === null) {
      breakEvenEl.textContent = 'Unreachable (negative unit profit)';
      breakEvenEl.style.color = 'var(--danger)';
    } else {
      breakEvenEl.textContent = `${breakEvenOrders.toLocaleString('en-IN')} orders`;
      breakEvenEl.style.color = monthlyOrders >= breakEvenOrders ? 'var(--brand)' : 'var(--danger)';
    }
  }
  const ordersGoalEl = document.getElementById('mmOrdersForGoal');
  if (ordersGoalEl) {
    if (ordersForGoal === null) {
      ordersGoalEl.textContent = 'N/A';
      ordersGoalEl.style.color = 'var(--danger)';
    } else {
      ordersGoalEl.textContent = `${ordersForGoal.toLocaleString('en-IN')} orders (${Math.ceil(ordersForGoal / 30).toLocaleString('en-IN')}/day)`;
      ordersGoalEl.style.color = monthlyOrders >= ordersForGoal ? 'var(--brand)' : 'var(--ink-secondary, #475569)';
    }
  }
  const monthlyRtoEl = document.getElementById('mmMonthlyRtoBurn');
  if (monthlyRtoEl) {
    monthlyRtoEl.textContent = `${cur}${Math.round(monthlyRtoBurn).toLocaleString('en-IN')}`;
    monthlyRtoEl.style.color = monthlyRtoBurn > 0 ? 'var(--danger)' : 'var(--brand)';
  }

  const offerPrepaid100 = blended100;
  const offerFreeShip100 = (30 * prepaidProfitAtZeroDisc) + (70 * codNetPerPlaced);
  const offerDelta = offerPrepaid100 - offerFreeShip100;
  const offerPrepaidEl = document.getElementById('mmOfferPrepaid100');
  if (offerPrepaidEl) {
    offerPrepaidEl.textContent = `${cur}${Math.round(offerPrepaid100).toLocaleString('en-IN')}`;
    offerPrepaidEl.style.color = offerPrepaid100 >= 0 ? 'var(--brand)' : 'var(--danger)';
  }
  const offerFreeShipEl = document.getElementById('mmOfferFreeShip100');
  if (offerFreeShipEl) {
    offerFreeShipEl.textContent = `${cur}${Math.round(offerFreeShip100).toLocaleString('en-IN')}`;
    offerFreeShipEl.style.color = offerFreeShip100 >= 0 ? 'var(--brand)' : 'var(--danger)';
  }
  const offerVerdictEl = document.getElementById('mmOfferVerdict');
  if (offerVerdictEl) {
    if (Math.abs(offerDelta) < 1) {
      offerVerdictEl.textContent = 'Tie (Equal Net Margin)';
      offerVerdictEl.style.color = 'var(--ink-secondary, #475569)';
    } else if (offerDelta > 0) {
      offerVerdictEl.textContent = `Prepaid Discount wins (+${cur}${Math.round(offerDelta).toLocaleString('en-IN')})`;
      offerVerdictEl.style.color = 'var(--brand)';
    } else {
      offerVerdictEl.textContent = `Free Shipping wins (+${cur}${Math.round(Math.abs(offerDelta)).toLocaleString('en-IN')})`;
      offerVerdictEl.style.color = 'var(--brand)';
    }
  }

  const shiftPrepaidShare = Math.min(100, prepaidShare + 20);
  const shiftApplied = shiftPrepaidShare - prepaidShare;
  const shiftBlended100 = (shiftPrepaidShare * prepaidNetPerOrder) + ((100 - shiftPrepaidShare) * codNetPerPlaced);
  const shiftGain100 = shiftBlended100 - blended100;
  const shiftUnitProfit = (shiftBlended100 / 100) - cpa;
  const shiftBreakEvenOrders = fixedOverhead === 0
    ? 0
    : (shiftUnitProfit > 0 ? Math.ceil(fixedOverhead / shiftUnitProfit) : null);

  const guardEl = document.getElementById('mmBreakEvenGuard');
  if (guardEl) {
    let burnLine = '';
    if (breakEvenOrders === null) {
      burnLine = `Fixed-Burn Guard (${cur}${Math.round(fixedOverhead).toLocaleString('en-IN')}/mo): Unreachable at current unit profit — raise MRP or cut RTO/CPA.`;
    } else {
      const gap = monthlyOrders - breakEvenOrders;
      const gapText = gap >= 0
        ? `+${gap.toLocaleString('en-IN')} orders buffer above break-even`
        : `Need +${Math.abs(gap).toLocaleString('en-IN')} more orders/mo to break even`;
      burnLine = `Fixed-Burn Guard (${cur}${Math.round(fixedOverhead).toLocaleString('en-IN')}/mo): ${breakEvenOrders.toLocaleString('en-IN')} delivered orders/mo needed (${gapText}).`;
    }
    let shiftLine = '';
    if (shiftApplied <= 0) {
      shiftLine = `Prepaid vs COD Gap: Already at 100% UPI/Prepaid (${cur}${Math.round(blended100).toLocaleString('en-IN')}/100 orders).`;
    } else {
      const sign = shiftGain100 >= 0 ? '+' : '-';
      const beShiftText = shiftBreakEvenOrders !== null && breakEvenOrders !== null && shiftBreakEvenOrders < breakEvenOrders
        ? ` & cuts break-even to ${shiftBreakEvenOrders.toLocaleString('en-IN')} orders/mo`
        : '';
      shiftLine = `+${Math.round(shiftApplied)}% COD→UPI Shift (${Math.round(prepaidShare)}% → ${Math.round(shiftPrepaidShare)}%): ${sign}${cur}${Math.round(Math.abs(shiftGain100)).toLocaleString('en-IN')} extra profit per 100 orders${beShiftText}.`;
    }
    guardEl.innerHTML = `<strong>Break-Even &amp; UPI Shift Guard:</strong> ${escapeHtml(burnLine)}<br><span class="muted">${escapeHtml(shiftLine)}</span>`;
  }

  if (sell > 0) {
    const pCogs = Math.min(100, Math.max(0, (cogs / sell) * 100));
    const pOps = Math.min(100, Math.max(0, (opsTotal / sell) * 100));
    const pTax = Math.min(100, Math.max(0, (gstAmt / sell) * 100));
    const pProf = Math.max(0, 100 - pCogs - pOps - pTax);
    document.getElementById('barCogs').style.width = `${pCogs}%`;
    document.getElementById('barOps').style.width = `${pOps}%`;
    document.getElementById('barTax').style.width = `${pTax}%`;
    document.getElementById('barProfit').style.width = `${pProf}%`;
  }
  // Own-Site (2% UPI gateway, 0% marketplace comm) vs Marketplace (22% comm + 18% GST on comm = 25.96% + RTO drag)
  const ownSiteUpiNet = sell - cogs - ship - pack - (sell * 0.02) - gstAmt;
  const mktCommWithGst = sell * 0.22 * 1.18;
  const mktNetPerOrder = sell - cogs - ship - pack - mktCommWithGst - gstAmt - rtoLossPerDelivered;
  const channelDeltaPerOrder = ownSiteUpiNet - mktNetPerOrder;
  const channelMonthlySave = Math.round(channelDeltaPerOrder * monthlyOrders);

  const ownCm2El = document.getElementById('mmOwnSiteCm2');
  if (ownCm2El) {
    ownCm2El.textContent = `${cur}${contribBeforeAds.toFixed(2)}`;
    ownCm2El.style.color = contribBeforeAds >= 0 ? 'var(--brand)' : 'var(--danger)';
  }
  const mktNetEl = document.getElementById('mmMktNetOrder');
  if (mktNetEl) {
    const mktSign = mktNetPerOrder < 0 ? '-' : '';
    mktNetEl.textContent = `${mktSign}${cur}${Math.abs(mktNetPerOrder).toFixed(2)}`;
    mktNetEl.style.color = mktNetPerOrder >= 0 ? 'var(--ink-primary, #0f172a)' : 'var(--danger)';
  }
  const chSaveEl = document.getElementById('mmChannelMonthlySave');
  if (chSaveEl) {
    const saveSign = channelMonthlySave >= 0 ? '+' : '-';
    chSaveEl.textContent = `${saveSign}${cur}${Math.abs(channelMonthlySave).toLocaleString('en-IN')}/mo saved on Own-Site UPI`;
    chSaveEl.style.color = channelMonthlySave >= 0 ? '#059669' : 'var(--danger)';
  }

  // Quick-Commerce (Blinkit / Zepto / Instamart) Take-Rate & Minimum Safe MRP Guard
  const qcomCommRaw = Number(document.getElementById('mmQcomComm')?.value);
  const qcomCommPct = Number.isFinite(qcomCommRaw) ? Math.min(60, Math.max(0, qcomCommRaw)) : 22;
  const qcomInwardRaw = Number(document.getElementById('mmQcomInward')?.value);
  const qcomInward = Number.isFinite(qcomInwardRaw) && qcomInwardRaw >= 0 ? qcomInwardRaw : 38;
  const qcomEffTakePct = qcomCommPct * 1.18;
  const qcomTakeAmt = sell * (qcomEffTakePct / 100);
  const qcomNetUnit = sell - cogs - pack - qcomInward - qcomTakeAmt - gstAmt;
  const qcomMonthlyGap = Math.round((qcomNetUnit - ownSiteUpiNet) * monthlyOrders);
  const qcomMrpDenom = (1 / (1 + gstPct / 100)) - (qcomEffTakePct / 100) - 0.15;
  const minSafeQcomMrp = qcomMrpDenom > 0 ? Math.ceil((cogs + pack + qcomInward) / qcomMrpDenom) : 0;

  const qcomTakeEl = document.getElementById('mmQcomTakeRate');
  if (qcomTakeEl) qcomTakeEl.textContent = `${qcomEffTakePct.toFixed(2)}%`;

  const qcomNetEl = document.getElementById('mmQcomNetUnit');
  if (qcomNetEl) {
    const qSign = qcomNetUnit < 0 ? '-' : '';
    qcomNetEl.textContent = `${qSign}${cur}${Math.abs(qcomNetUnit).toFixed(2)}`;
    qcomNetEl.style.color = qcomNetUnit >= 0 ? '#0f172a' : 'var(--danger)';
  }

  const qcomOwnEl = document.getElementById('mmQcomOwnUnit');
  if (qcomOwnEl) {
    const oSign = ownSiteUpiNet < 0 ? '-' : '';
    qcomOwnEl.textContent = `${oSign}${cur}${Math.abs(ownSiteUpiNet).toFixed(2)}`;
    qcomOwnEl.style.color = ownSiteUpiNet >= 0 ? '#059669' : 'var(--danger)';
  }

  const qcomSafeMrpEl = document.getElementById('mmQcomSafeMrp');
  if (qcomSafeMrpEl) {
    qcomSafeMrpEl.textContent = minSafeQcomMrp > 0 ? `${cur}${minSafeQcomMrp.toLocaleString('en-IN')}` : 'N/A';
    qcomSafeMrpEl.style.color = (minSafeQcomMrp > 0 && sell >= minSafeQcomMrp) ? '#059669' : 'var(--danger)';
  }

  const qcomGapEl = document.getElementById('mmQcomMonthlyGap');
  if (qcomGapEl) {
    if (qcomMonthlyGap >= 0) {
      qcomGapEl.textContent = `+${cur}${qcomMonthlyGap.toLocaleString('en-IN')}/mo on Q-Com`;
      qcomGapEl.style.color = '#059669';
    } else {
      qcomGapEl.textContent = `-${cur}${Math.abs(qcomMonthlyGap).toLocaleString('en-IN')}/mo vs Own-Site`;
      qcomGapEl.style.color = '#c2410c';
    }
  }

  const qcomVerdictEl = document.getElementById('mmQcomVerdict');
  if (qcomVerdictEl) {
    if (qcomMrpDenom <= 0) {
      qcomVerdictEl.textContent = `At ${qcomEffTakePct.toFixed(1)}% effective take-rate + ${gstPct}% GST, a 15% net margin is mathematically unreachable — cut Q-Com commission or create a higher-MRP bundle.`;
      qcomVerdictEl.style.color = 'var(--danger)';
    } else if (qcomNetUnit <= 0) {
      const mrpShortfall = Math.max(0, minSafeQcomMrp - sell);
      qcomVerdictEl.textContent = `LOSS ON Q-COM: You lose ${cur}${Math.abs(qcomNetUnit).toFixed(2)}/unit. Raise Q-Com pack MRP by ${cur}${mrpShortfall.toLocaleString('en-IN')} (to ${cur}${minSafeQcomMrp.toLocaleString('en-IN')}) for a 15% net floor.`;
      qcomVerdictEl.style.color = 'var(--danger)';
    } else if (sell < minSafeQcomMrp) {
      const mrpShortfall = minSafeQcomMrp - sell;
      qcomVerdictEl.textContent = `THIN MARGIN: Q-Com clears ${cur}${qcomNetUnit.toFixed(2)}/unit (${sell > 0 ? ((qcomNetUnit / sell) * 100).toFixed(1) : '0.0'}%), below 15% floor. Raise Q-Com MRP by ${cur}${mrpShortfall.toLocaleString('en-IN')} to ${cur}${minSafeQcomMrp.toLocaleString('en-IN')}.`;
      qcomVerdictEl.style.color = '#b45309';
    } else {
      qcomVerdictEl.textContent = `SAFE Q-COM MRP: Clears ${cur}${qcomNetUnit.toFixed(2)}/unit (${sell > 0 ? ((qcomNetUnit / sell) * 100).toFixed(1) : '0.0'}% net) above ${cur}${minSafeQcomMrp.toLocaleString('en-IN')} minimum safe MRP.`;
      qcomVerdictEl.style.color = '#065f46';
    }
  }

  // Promo-Stacking & Prepaid-Discount Margin Erosion Guard
  const promoCouponRaw = Number(document.getElementById('mmPromoCouponPct')?.value);
  const promoCouponPct = Number.isFinite(promoCouponRaw) ? Math.min(80, Math.max(0, promoCouponRaw)) : 15;
  const promoPrepaidRaw = Number(document.getElementById('mmPromoPrepaidPct')?.value);
  const promoPrepaidPct = Number.isFinite(promoPrepaidRaw) ? Math.min(30, Math.max(0, promoPrepaidRaw)) : 5;
  const stackedSell = sell * (1 - promoCouponPct / 100) * (1 - promoPrepaidPct / 100);
  const combinedDiscPct = sell > 0 ? ((sell - stackedSell) / sell) * 100 : 0;
  const promoFee = stackedSell * (feePct / 100);
  const promoMktFee = stackedSell * (mktFeePct / 100);
  const promoGst = stackedSell - (stackedSell / (1 + gstPct / 100));
  const promoNetUnit = stackedSell - cogs - ship - pack - promoFee - promoMktFee - promoGst;
  const promoMarginPct = stackedSell > 0 ? (promoNetUnit / stackedSell) * 100 : 0;
  const promoLossPerUnit = prepaidProfitAtZeroDisc - promoNetUnit;
  const monthlyPromoLost = Math.round(promoLossPerUnit * monthlyOrders);

  const promoEffEl = document.getElementById('mmPromoEffPrice');
  if (promoEffEl) promoEffEl.textContent = `${cur}${stackedSell.toFixed(2)}`;

  const promoCombEl = document.getElementById('mmPromoCombinedPct');
  if (promoCombEl) promoCombEl.textContent = `${combinedDiscPct.toFixed(1)}%`;

  const promoNetEl = document.getElementById('mmPromoNetUnit');
  if (promoNetEl) {
    const pSign = promoNetUnit < 0 ? '-' : '';
    promoNetEl.textContent = `${pSign}${cur}${Math.abs(promoNetUnit).toFixed(2)}`;
    promoNetEl.style.color = promoNetUnit >= 0 ? '#0f172a' : 'var(--danger)';
  }

  const promoMarginEl = document.getElementById('mmPromoNetMargin');
  if (promoMarginEl) {
    promoMarginEl.textContent = `${promoMarginPct.toFixed(1)}%`;
    promoMarginEl.style.color = promoMarginPct >= 10 ? '#059669' : (promoMarginPct >= 0 ? '#b45309' : 'var(--danger)');
  }

  const promoLostEl = document.getElementById('mmPromoMonthlyLost');
  if (promoLostEl) {
    if (monthlyPromoLost >= 0) {
      promoLostEl.textContent = `-${cur}${monthlyPromoLost.toLocaleString('en-IN')}/mo lost vs Clean MRP`;
      promoLostEl.style.color = monthlyPromoLost > 0 ? '#b91c1c' : '#059669';
    } else {
      promoLostEl.textContent = `+${cur}${Math.abs(monthlyPromoLost).toLocaleString('en-IN')}/mo vs Clean MRP`;
      promoLostEl.style.color = '#059669';
    }
  }

  const promoVerdictEl = document.getElementById('mmPromoVerdict');
  if (promoVerdictEl) {
    const denom10 = (1 / (1 + gstPct / 100)) - (feePct / 100) - (mktFeePct / 100) - 0.10;
    const minSafeStackedSell = denom10 > 0 ? (cogs + ship + pack) / denom10 : 0;
    const upiFactor = 1 - (promoPrepaidPct / 100);
    const maxSafeCoupon = (sell > 0 && upiFactor > 0 && denom10 > 0)
      ? Math.max(0, Math.floor((1 - (minSafeStackedSell / (sell * upiFactor))) * 100))
      : 0;
    if (promoNetUnit <= 0) {
      promoVerdictEl.textContent = `MARGIN WIPEOUT: Stacking ${promoCouponPct}% coupon + ${promoPrepaidPct}% UPI off drops net profit to -${cur}${Math.abs(promoNetUnit).toFixed(2)}/unit. Cap coupon at ${maxSafeCoupon}% when prepaid UPI off is active.`;
      promoVerdictEl.style.color = 'var(--danger)';
    } else if (promoMarginPct < 10) {
      promoVerdictEl.textContent = `THIN POST-PROMO MARGIN: Erodes ${cur}${promoLossPerUnit.toFixed(2)}/unit (${promoMarginPct.toFixed(1)}% net left). Cap stackable coupon at ${maxSafeCoupon}% to hold a 10% net floor.`;
      promoVerdictEl.style.color = '#b45309';
    } else {
      promoVerdictEl.textContent = `SURVIVABLE STACK: Leaves ${cur}${promoNetUnit.toFixed(2)}/unit (${promoMarginPct.toFixed(1)}% net) after ${combinedDiscPct.toFixed(1)}% combined discount (erodes ${cur}${promoLossPerUnit.toFixed(2)}/unit vs Clean MRP; max safe coupon ${maxSafeCoupon}%).`;
      promoVerdictEl.style.color = '#065f46';
    }
  }


  const giftCogsRaw = Number(document.getElementById('mmGiftCogs')?.value);
  const giftCogs = Number.isFinite(giftCogsRaw) ? Math.max(0, giftCogsRaw) : 0;
  const giftGstRaw = Number(document.getElementById('mmGiftGstPct')?.value);
  const giftGstPct = Number.isFinite(giftGstRaw) ? Math.min(28, Math.max(0, giftGstRaw)) : 18;
  const giftItcBlocked = giftCogs * (giftGstPct / 100);
  const giftTotalCost = giftCogs + giftItcBlocked;
  const gwpNetProfit = promoNetUnit - giftTotalCost;
  const gwpMonthlyItcLoss = Math.round(giftItcBlocked * monthlyOrders);
  const gwpEl = document.getElementById('mmGwpItcGuard');
  if (gwpEl) {
    if (giftCogs <= 0) {
      gwpEl.style.color = '#475569';
      gwpEl.innerHTML = '<strong>Sec 17(5)(h) Free-Gift ITC Guard:</strong> &#8377;0 freebie COGS. Giving a &#8377;120 free gift blocks &#8377;21.60 ITC/order; billing it as a &#8377;19+ BOGO combo preserves full ITC.';
    } else {
      const gSign = gwpNetProfit < 0 ? '-' : '';
      gwpEl.style.color = gwpNetProfit >= 0 ? '#92400e' : '#b91c1c';
      gwpEl.innerHTML = '<strong>Sec 17(5)(h) Free-Gift ITC Guard:</strong> ' +
        escapeHtml(cur + giftCogs.toFixed(0)) + ' freebie blocks <strong>' + escapeHtml(cur + giftItcBlocked.toFixed(2)) + '/order</strong> ITC (' +
        escapeHtml(cur + gwpMonthlyItcLoss.toLocaleString('en-IN')) + '/mo) &rarr; Post-GWP net: <strong>' +
        escapeHtml(gSign + cur + Math.abs(gwpNetProfit).toFixed(2)) + '/order</strong>. Price as a &#8377;19+ BOGO combo to keep ITC.';
    }
  }
  // UPI (0%) vs Card TDR (2.36% incl. GST) vs COD Collection-Fee & +25% UPI-Shift Guard
  const codFeeRaw = Number(document.getElementById('mmCodFee')?.value);
  const codFee = Number.isFinite(codFeeRaw) && codFeeRaw >= 0 ? codFeeRaw : 40;
  const codShareRaw = Number(document.getElementById('mmCodSharePct')?.value);
  const codSharePct = Number.isFinite(codShareRaw) ? Math.min(100, Math.max(0, codShareRaw)) : 65;
  const prepaidMixPct = 100 - codSharePct;
  const upiMixPct = prepaidMixPct * 0.75;
  const cardMixPct = prepaidMixPct * 0.25;
  const cardTdrUnit = sell * 0.0236;
  const codTotalWithRto = codFee + rtoLossPerDelivered;
  const blendedPayCodFee = ((cardMixPct / 100) * cardTdrUnit) + ((codSharePct / 100) * codFee);
  const monthlyCodFeeBurn = Math.round(monthlyOrders * (codSharePct / 100) * codFee);
  const upiShiftApplied = Math.min(25, codSharePct);
  const savedPerShiftedOrder = codFee + (rtoFrac * rtoCostPerReturn);
  const monthlyShiftSaved = Math.round(monthlyOrders * (upiShiftApplied / 100) * savedPerShiftedOrder);

  const tdrCardEl = document.getElementById('mmTdrCardAmt');
  if (tdrCardEl) tdrCardEl.textContent = `${cur}0.00 vs ${cur}${cardTdrUnit.toFixed(2)}`;

  const codTotEl = document.getElementById('mmCodTotalAmt');
  if (codTotEl) codTotEl.textContent = `${cur}${codFee.toFixed(2)} + ${cur}${rtoLossPerDelivered.toFixed(2)} = ${cur}${codTotalWithRto.toFixed(2)}`;

  const tdrBlendedEl = document.getElementById('mmTdrBlendedFee');
  if (tdrBlendedEl) tdrBlendedEl.textContent = `${cur}${blendedPayCodFee.toFixed(2)}/order`;

  const codBurnEl = document.getElementById('mmCodMonthlyFeeBurn');
  if (codBurnEl) {
    codBurnEl.textContent = `${cur}${monthlyCodFeeBurn.toLocaleString('en-IN')}/mo`;
    codBurnEl.style.color = monthlyCodFeeBurn > 0 ? '#b45309' : '#059669';
  }

  const tdrSavedEl = document.getElementById('mmTdrShiftSaved');
  if (tdrSavedEl) {
    tdrSavedEl.textContent = `+${cur}${monthlyShiftSaved.toLocaleString('en-IN')}/mo saved (+${upiShiftApplied.toFixed(0)}% UPI shift)`;
    tdrSavedEl.style.color = monthlyShiftSaved > 0 ? '#15803d' : '#059669';
  }

  const tdrVerdictEl = document.getElementById('mmTdrCodVerdict');
  if (tdrVerdictEl) {
    if (upiShiftApplied <= 0) {
      tdrVerdictEl.textContent = `100% Prepaid mix (${upiMixPct.toFixed(0)}% UPI @ 0% TDR + ${cardMixPct.toFixed(0)}% Card @ 2.36% TDR). Blended payment fee is just ${cur}${blendedPayCodFee.toFixed(2)}/order with zero COD fee drag.`;
      tdrVerdictEl.style.color = '#065f46';
    } else {
      tdrVerdictEl.textContent = `Shifting ${upiShiftApplied.toFixed(0)}% of orders from COD (${cur}${codTotalWithRto.toFixed(2)} fee+RTO) to 0% UPI saves ${cur}${savedPerShiftedOrder.toFixed(2)}/order (+${cur}${monthlyShiftSaved.toLocaleString('en-IN')}/mo across ${monthlyOrders} orders) vs paying ${cur}${cardTdrUnit.toFixed(2)} card TDR.`;
      tdrVerdictEl.style.color = '#166534';
    }
  }

}
calcMargin();

function copyMarginSummary(btn) {
  const sell = Number(document.getElementById('mmSell')?.value) || 0;
  const cogs = Number(document.getElementById('mmCogs')?.value) || 0;
  const ship = Number(document.getElementById('mmShip')?.value) || 0;
  const pack = Number(document.getElementById('mmPack')?.value) || 0;
  const feePct = Number(document.getElementById('mmFee')?.value) || 0;
  const gstPct = Number(document.getElementById('mmGst')?.value) || 0;
  const rtoPct = Math.min(90, Math.max(0, Number(document.getElementById('mmRto')?.value) || 0));
  const revShipRaw = Number(document.getElementById('mmRevShip')?.value);
  const revShip = Number.isFinite(revShipRaw) && revShipRaw >= 0 ? revShipRaw : 75;
  const cur = document.getElementById('mmCur')?.value || '₹';

  const exGstRev = sell / (1 + gstPct / 100);
  const gstAmt = sell - exGstRev;
  const feeAmt = sell * (feePct / 100);
  const rtoDrag = rtoPct > 0 && rtoPct < 100
    ? ((rtoPct / 100) / (1 - rtoPct / 100)) * (ship + revShip + pack)
    : 0;
  const net = sell - (cogs + ship + pack + feeAmt + rtoDrag + gstAmt);
  const contribBeforeAds = exGstRev - cogs - pack - ship - feeAmt - rtoDrag;
  const contribPct = exGstRev > 0 ? (contribBeforeAds / exGstRev) * 100 : 0;
  const marginPct = sell > 0 ? (net / sell) * 100 : 0;
  const roasText = net > 0 ? `${(sell / net).toFixed(2)}x` : 'N/A';
  const rtoFrac = Math.min(0.99, Math.max(0, rtoPct / 100));
  const maxSafeCpa = Math.max(0, (net - sell * 0.15) * (1 - rtoFrac));
  const cpa = Math.max(0, Number(document.getElementById('mmCpa')?.value) || 0);
  const cpaPerDelivered = cpa / (1 - rtoFrac);
  const targetMrpDenom = (1 / (1 + gstPct / 100)) - (feePct / 100) - 0.20;
  const targetMrp = targetMrpDenom > 0 ? (cogs + ship + pack + rtoDrag + cpaPerDelivered) / targetMrpDenom : 0;
  const targetMrpText = targetMrp > 0 ? `${cur}${Math.ceil(targetMrp).toLocaleString('en-IN')}` : 'N/A';
  const blendedText = document.getElementById('mmBlended100')?.textContent || `${cur}0`;
  const prepaidProfitAtZeroDisc = sell - cogs - ship - pack - feeAmt - gstAmt;
  const maxSafePrepaidDisc = Math.max(0, prepaidProfitAtZeroDisc - (net * (1 - rtoFrac)));

  const lines = [
    'MarginMint Unit Economics Breakdown',
    `Selling Price: ${cur}${sell.toFixed(2)}`,
    `Ex-GST Revenue (${gstPct}% GST): ${cur}${exGstRev.toFixed(2)}`,
    `COGS: ${cur}${cogs.toFixed(2)}`,
    `Shipping: ${cur}${ship.toFixed(2)}`,
    `COD RTO Drag (${rtoPct}% RTO): ${cur}${rtoDrag.toFixed(2)}`,
    `CM2 Contribution Before Ads: ${cur}${contribBeforeAds.toFixed(2)} (${contribPct.toFixed(1)}% Ex-GST)`,
    `Net Profit/Unit: ${cur}${net.toFixed(2)} (${marginPct.toFixed(1)}%)`,
    `Break-Even ROAS: ${roasText}`,
    `Max Safe Ad CPA (15% Net Margin): ${cur}${maxSafeCpa.toFixed(2)}`,
    `Suggested MRP (20% Net Margin): ${targetMrpText}`,
    `100-Order Blended Profit: ${blendedText}`,
    `Max Safe UPI Discount (Beats COD): ${cur}${Math.round(maxSafePrepaidDisc).toLocaleString('en-IN')}`,
    `Fixed Monthly Overhead: ${cur}${(Number(document.getElementById('mmFixedOverhead')?.value) || 0).toLocaleString('en-IN')}`,
    `Projected Monthly Net Profit (${document.getElementById('mmMonthlyOrders')?.value || 300} orders, after overhead): ${document.getElementById('mmMonthlyProfit')?.textContent || `${cur}0`}`,
    `Break-Even Orders / Month: ${document.getElementById('mmBreakEvenOrders')?.textContent || '0 orders'}`,
    `Target Monthly Profit: ${cur}${(Number(document.getElementById('mmTargetProfit')?.value) || 0).toLocaleString('en-IN')}`,
    `Orders Needed for Goal: ${document.getElementById('mmOrdersForGoal')?.textContent || 'N/A'}`,
    `Monthly RTO Cash Burn: ${document.getElementById('mmMonthlyRtoBurn')?.textContent || `${cur}0`}`
  ];
  const summaryText = lines.join('\n');

  const finish = () => {
    const statusEl = document.getElementById('mmCopyStatus');
    if (btn) {
      if (!btn.dataset.origText) btn.dataset.origText = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = btn.dataset.origText; }, 1800);
    }
    if (statusEl) {
      statusEl.textContent = 'Margin breakdown copied.';
      setTimeout(() => { statusEl.textContent = ''; }, 2400);
    }
  };

  const fallbackCopy = () => {
    const ta = document.createElement('textarea');
    ta.value = summaryText;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    finish();
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(summaryText).then(finish).catch(fallbackCopy);
  } else {
    fallbackCopy();
  }
}


let mmSimBaseline = null;

function resetMarginSimState() {
  mmSimBaseline = null;
  const resetBtn = document.getElementById('mmResetSimBtn');
  const statusEl = document.getElementById('mmSimStatus');
  if (resetBtn) resetBtn.style.display = 'none';
  if (statusEl) statusEl.textContent = '';
}
window.resetMarginSimState = resetMarginSimState;

function stressTestMarginDiscount(pct = 10) {
  const sellEl = document.getElementById('mmSell');
  if (!sellEl) return;
  const stepPct = Number.isFinite(pct) && pct > 0 && pct < 90 ? pct : 10;
  calcMargin();
  if (!mmSimBaseline) {
    mmSimBaseline = {
      sell: Number(sellEl.value) || 0,
      blended100Text: document.getElementById('mmBlended100')?.textContent?.trim() || '₹0',
      roasText: document.getElementById('mmBreakEvenRoas')?.textContent?.trim() || 'N/A'
    };
  }
  const discountedSell = Math.max(1, Math.round(mmSimBaseline.sell * (1 - stepPct / 100)));
  sellEl.value = String(discountedSell);
  calcMargin();
  const afterBlended = document.getElementById('mmBlended100')?.textContent?.trim() || '₹0';
  const afterRoas = document.getElementById('mmBreakEvenRoas')?.textContent?.trim() || 'N/A';
  const resetBtn = document.getElementById('mmResetSimBtn');
  const statusEl = document.getElementById('mmSimStatus');
  if (resetBtn) resetBtn.style.display = 'inline-flex';
  if (statusEl) {
    statusEl.textContent = `-${stepPct}% promo active (MRP ${discountedSell}): 100-order blended ${mmSimBaseline.blended100Text} → ${afterBlended} | Break-even ROAS ${mmSimBaseline.roasText} → ${afterRoas}`;
  }
}
window.stressTestMarginDiscount = stressTestMarginDiscount;

function resetMarginSim() {
  if (!mmSimBaseline) return;
  const sellEl = document.getElementById('mmSell');
  if (sellEl) sellEl.value = String(mmSimBaseline.sell);
  resetMarginSimState();
  calcMargin();
}
window.resetMarginSim = resetMarginSim;

function buildMarginMintBriefText() {
  calcMargin();
  const cur = document.getElementById('mmCur')?.value || '₹';
  const sell = Number(document.getElementById('mmSell')?.value) || 0;
  const rawSku = (document.getElementById('mmSaveLabel')?.value || '').trim();
  const activePreset = document.querySelector('.mm-preset-btn.active')?.textContent?.trim() || '';
  const skuName = rawSku || activePreset || 'Custom D2C SKU';
  const cm2Text = document.getElementById('mmContribProfit')?.textContent?.trim() || `${cur}0.00`;
  const net100Text = document.getElementById('mmNet100AfterRto')?.textContent?.trim() || `${cur}0`;
  const blended100Text = document.getElementById('mmBlended100')?.textContent?.trim() || `${cur}0`;
  const roasText = document.getElementById('mmBreakEvenRoas')?.textContent?.trim() || 'N/A';
  const maxCpaText = document.getElementById('mmMaxCpa')?.textContent?.trim() || `${cur}0.00`;
  const winnerText = document.getElementById('mmOfferVerdict')?.textContent?.trim() || 'N/A';
  const guardText = document.getElementById('mmBreakEvenGuard')?.textContent?.replace(/\s+/g, ' ').trim() || '';
  const ownCm2Text = document.getElementById('mmOwnSiteCm2')?.textContent?.trim() || `${cur}0.00`;
  const mktNetText = document.getElementById('mmMktNetOrder')?.textContent?.trim() || `${cur}0.00`;
  const chSaveText = document.getElementById('mmChannelMonthlySave')?.textContent?.trim() || '';
  const qcomTakeText = document.getElementById('mmQcomTakeRate')?.textContent?.trim() || '';
  const qcomNetText = document.getElementById('mmQcomNetUnit')?.textContent?.trim() || '';
  const qcomSafeMrpText = document.getElementById('mmQcomSafeMrp')?.textContent?.trim() || '';
  const qcomGapText = document.getElementById('mmQcomMonthlyGap')?.textContent?.trim() || '';
  const promoEffText = document.getElementById('mmPromoEffPrice')?.textContent?.trim() || '';
  const promoNetText = document.getElementById('mmPromoNetUnit')?.textContent?.trim() || '';
  const promoMarginText = document.getElementById('mmPromoNetMargin')?.textContent?.trim() || '';
  const promoLostText = document.getElementById('mmPromoMonthlyLost')?.textContent?.trim() || '';
  const tdrBlendedText = document.getElementById('mmTdrBlendedFee')?.textContent?.trim() || '';
  const tdrShiftSavedText = document.getElementById('mmTdrShiftSaved')?.textContent?.trim() || '';

  return [
    `MarginMint — SKU Margin & ROAS Brief (${skuName})`,
    `• Selling Price (incl. GST): ${cur}${sell.toLocaleString('en-IN')}`,
    `• CM2 / Order (Before Ads): ${cm2Text}`,
    `• 100-Order Net Profit After RTO: ${net100Text}`,
    `• 100-Order Blended Profit (UPI + COD): ${blended100Text}`,
    `• Break-Even ROAS (CM2): ${roasText} | Max Safe Ad CPA: ${maxCpaText}`,
    `• Prepaid vs Free Shipping Winner: ${winnerText}`,
    ...(guardText ? [`• ${guardText}`] : []),
    ...(chSaveText ? [`• Own-Site CM2 (${ownCm2Text}) vs Marketplace 22%+GST (${mktNetText}): ${chSaveText}`] : []),
    ...(qcomTakeText ? [`• Q-Com (${qcomTakeText} eff. take): ${qcomNetText}/unit (${qcomGapText}) | Min Safe Q-Com MRP: ${qcomSafeMrpText}`] : []),
    ...(promoEffText ? [`• Stacked Promo (${promoEffText} eff. price): ${promoNetText}/unit (${promoMarginText} net, ${promoLostText})`] : []),
    ...(tdrBlendedText ? [`• Payment & COD Fee Mix: ${tdrBlendedText} | ${tdrShiftSavedText}`] : []),
    `Built with KiteDesk MarginMint: https://srivastavt37-sys.github.io/kitedesk-web/marginmint.html`
  ].join('\n');
}

function copyMarginMintBrief(btn) {
  const briefText = buildMarginMintBriefText();
  const finish = () => {
    const statusEl = document.getElementById('mmCopyStatus');
    if (btn) {
      if (!btn.dataset.origText) btn.dataset.origText = btn.textContent;
      btn.textContent = 'Brief Copied!';
      setTimeout(() => { btn.textContent = btn.dataset.origText; }, 1800);
    }
    if (statusEl) {
      statusEl.textContent = 'Margin & ROAS Brief copied to clipboard.';
      setTimeout(() => { statusEl.textContent = ''; }, 2400);
    }
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(briefText).then(finish).catch(() => finish());
  } else {
    finish();
  }
  return briefText;
}

function openMarginMintWhatsAppBrief() {
  const briefText = buildMarginMintBriefText();
  const url = 'https://wa.me/?text=' + encodeURIComponent(briefText);
  window.open(url, '_blank', 'noopener,noreferrer');
  const statusEl = document.getElementById('mmCopyStatus');
  if (statusEl) {
    statusEl.textContent = 'WhatsApp SKU Margin Brief opened.';
    setTimeout(() => { statusEl.textContent = ''; }, 2400);
  }
  return url;
}
window.openMarginMintWhatsAppBrief = openMarginMintWhatsAppBrief;

function copySerpMetaTags(btn) {
  const titleText = (document.getElementById('serpTitleInput')?.value || '').trim() || 'Your Brand — Official Store & Custom Orders';
  const descRaw = (document.getElementById('fmtInput')?.value || '').replace(/\s+/g, ' ').trim();
  const descText = descRaw || 'Shop quality products with fast pan-India dispatch and UPI support.';
  const ogTitleText = (document.getElementById('ogTitleInput')?.value || '').trim() || titleText;
  const ogDescText = (document.getElementById('ogDescInput')?.value || '').replace(/\s+/g, ' ').trim() || descText;
  const metaHtml = `<title>${escapeHtml(titleText)}</title>\n<meta name="description" content="${escapeHtml(descText)}" />\n<meta property="og:title" content="${escapeHtml(ogTitleText)}" />\n<meta property="og:description" content="${escapeHtml(ogDescText)}" />`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(metaHtml);
  } else {
    const tmp = document.createElement('textarea');
    tmp.value = metaHtml;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand('copy');
    document.body.removeChild(tmp);
  }
  if (btn) {
    const orig = btn.textContent;
    btn.textContent = 'Copied <meta> Tags ✓';
    setTimeout(() => btn.textContent = orig, 1600);
  }
}

function copySerpJsonLd(btn) {
  const titleText = (document.getElementById('serpTitleInput')?.value || '').trim() || 'Your Brand — Official Store & Custom Orders';
  const descRaw = (document.getElementById('fmtInput')?.value || '').replace(/\s+/g, ' ').trim();
  const descText = descRaw || 'Shop quality products with fast pan-India dispatch and UPI support.';
  const urlText = (document.getElementById('serpUrlInput')?.value || '').trim() || 'https://kitedesk.in/shop/festive-jootis';
  const schemaTypeRaw = (document.getElementById('schemaTypeSelect')?.value || 'WebPage').trim();
  const allowedTypes = ['WebPage', 'Product', 'LocalBusiness'];
  const schemaType = allowedTypes.includes(schemaTypeRaw) ? schemaTypeRaw : 'WebPage';
  const labelBrand = (document.getElementById('ccSaveLabel')?.value || '').trim();
  let hostBrand = '';
  try {
    hostBrand = new URL(urlText).hostname.replace(/^www\./i, '');
  } catch (_) {
    hostBrand = '';
  }
  const brandName = labelBrand || (titleText.includes('|') ? titleText.split('|')[0].trim() : '') || hostBrand || 'KiteDesk Seller';

  const schemaObj = {
    '@context': 'https://schema.org',
    '@type': schemaType,
    name: titleText,
    description: descText,
    url: urlText
  };

  if (schemaType === 'Product') {
    schemaObj.brand = { '@type': 'Brand', name: brandName };
  } else if (schemaType === 'LocalBusiness') {
    const cityVal = (document.getElementById('gbpCityInput')?.value || '').trim();
    const serviceVal = (document.getElementById('gbpServiceInput')?.value || '').trim();
    schemaObj.address = cityVal
      ? { '@type': 'PostalAddress', addressLocality: cityVal, addressCountry: 'IN' }
      : { '@type': 'PostalAddress', addressCountry: 'IN' };
    if (serviceVal) schemaObj.makesOffer = serviceVal;
  } else {
    schemaObj.publisher = { '@type': 'Organization', name: brandName };
  }

  const safeJson = JSON.stringify(schemaObj, null, 2).replace(/</g, '\\u003c');
  const scriptBlock = `<script type="application/ld+json">\n${safeJson}\n<\/script>`;
  copyWithFallback(scriptBlock, btn);
  if (btn) {
    if (!btn.dataset.origLabel) btn.dataset.origLabel = btn.textContent;
    btn.textContent = 'Copied JSON-LD ✓';
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => { btn.textContent = btn.dataset.origLabel; }, 1600);
  }
}

function buildCopyCraftBriefText() {
  const titleText = (document.getElementById('serpTitleInput')?.value || '').trim() || 'Your Brand — Official Store & Custom Orders';
  const descText = (document.getElementById('fmtInput')?.value || '').replace(/\s+/g, ' ').trim() || 'Shop quality products with fast pan-India dispatch and UPI support.';
  const urlText = (document.getElementById('serpUrlInput')?.value || '').trim() || 'https://kitedesk.in/shop/festive-jootis';
  const kwText = (document.getElementById('serpKeyword')?.value || '').trim();
  const ogTitle = (document.getElementById('ogTitleInput')?.value || '').trim() || titleText;
  const ogDesc = (document.getElementById('ogDescInput')?.value || '').replace(/\s+/g, ' ').trim() || descText;
  const schemaType = (document.getElementById('schemaTypeSelect')?.value || 'WebPage').trim();
  const titlePx = measureSerpTitlePx(titleText);
  const descPx = measureSerpDescPx(descText);
  const slugStatus = (document.getElementById('serpSlugStatus')?.textContent || '').trim();
  const mobileHookStatus = (document.getElementById('serpMobileHookStatus')?.textContent || '').trim();
  const slopGuardStatus = (document.getElementById('ccSlopGuard')?.textContent || '').trim();
  const ctrScore = (document.getElementById('ccCtrScore')?.textContent || '').trim();
  const ctrLift = (document.getElementById('ccCtrLift')?.textContent || '').trim();
  const ctrRev = (document.getElementById('ccCtrRevenueDelta')?.textContent || '').trim();
  const pdpScore = (document.getElementById('ccPdpScore')?.textContent || '').trim();
  const pdpFaqStatus = (document.getElementById('ccPdpFaqCountStatus')?.textContent || '').trim();

  return [
    '*CopyCraft SEO Brief (KiteDesk Studio)*',
    `URL: ${urlText}`,
    slugStatus ? `Slug Check: ${slugStatus}` : '',
    mobileHookStatus ? `Mobile 50-Char Hook: ${mobileHookStatus}` : '',
    slopGuardStatus ? `Anti-Slop & Local SEO: ${slopGuardStatus}` : '',
    ctrScore ? `SERP CTR Guard: ${ctrScore} (${ctrLift} | ${ctrRev})` : '',
    pdpScore ? `PDP Proof & FAQ Guard: ${pdpScore} (${pdpFaqStatus || '0 FAQs'})` : '',
    kwText ? `Target Keyword: ${kwText}` : '',
    `Title (${titleText.length}ch / ${titlePx}px): ${titleText}`,
    `Meta Desc (${descText.length}ch / ${descPx}px): ${descText}`,
    `OG Title (${ogTitle.length}/60): ${ogTitle}`,
    `OG Desc (${ogDesc.length}/110): ${ogDesc}`,
    `Schema: ${schemaType}`,
    'Built with KiteDesk CopyCraft: https://srivastavt37-sys.github.io/kitedesk-web/copycraft.html'
  ].filter(Boolean).join('\n');
}

function openCopyCraftWhatsAppBrief() {
  const lines = buildCopyCraftBriefText();
  const waUrl = `https://wa.me/?text=${encodeURIComponent(lines)}`;
  const win = typeof window !== 'undefined' && typeof window.open === 'function'
    ? window.open(waUrl, '_blank', 'noopener,noreferrer')
    : null;
  if (!win) {
    copyWithFallback(lines, document.getElementById('ccWaBriefBtn'));
  }
  return lines;
}

function copyFullSeoHeadPack(btn) {
  const titleText = (document.getElementById('serpTitleInput')?.value || '').trim() || 'Your Brand — Official Store & Custom Orders';
  const descRaw = (document.getElementById('fmtInput')?.value || '').replace(/\s+/g, ' ').trim();
  const descText = descRaw || 'Shop quality products with fast pan-India dispatch and UPI support.';
  const urlText = (document.getElementById('serpUrlInput')?.value || '').trim() || 'https://kitedesk.in/shop/festive-jootis';
  const schemaTypeRaw = (document.getElementById('schemaTypeSelect')?.value || 'WebPage').trim();
  const allowedTypes = ['WebPage', 'Product', 'LocalBusiness'];
  const schemaType = allowedTypes.includes(schemaTypeRaw) ? schemaTypeRaw : 'WebPage';
  const labelBrand = (document.getElementById('ccSaveLabel')?.value || '').trim();
  let hostBrand = '';
  try {
    hostBrand = new URL(urlText).hostname.replace(/^www\./i, '');
  } catch (_) {
    hostBrand = '';
  }
  const brandName = labelBrand || (titleText.includes('|') ? titleText.split('|')[0].trim() : '') || hostBrand || 'KiteDesk Seller';

  const schemaObj = {
    '@context': 'https://schema.org',
    '@type': schemaType,
    name: titleText,
    description: descText,
    url: urlText
  };

  if (schemaType === 'Product') {
    schemaObj.brand = { '@type': 'Brand', name: brandName };
  } else if (schemaType === 'LocalBusiness') {
    const cityVal = (document.getElementById('gbpCityInput')?.value || '').trim();
    const serviceVal = (document.getElementById('gbpServiceInput')?.value || '').trim();
    schemaObj.address = cityVal
      ? { '@type': 'PostalAddress', addressLocality: cityVal, addressCountry: 'IN' }
      : { '@type': 'PostalAddress', addressCountry: 'IN' };
    if (serviceVal) schemaObj.makesOffer = serviceVal;
  } else {
    schemaObj.publisher = { '@type': 'Organization', name: brandName };
  }

  const ogTitleText = (document.getElementById('ogTitleInput')?.value || '').trim() || titleText;
  const ogDescText = (document.getElementById('ogDescInput')?.value || '').replace(/\s+/g, ' ').trim() || descText;
  const safeJson = JSON.stringify(schemaObj, null, 2).replace(/</g, '\\u003c');
  const faqObj = typeof buildCopyCraftFaqSchemaObj === 'function' ? buildCopyCraftFaqSchemaObj() : null;
  const faqScript = faqObj && faqObj.mainEntity && faqObj.mainEntity.length
    ? `<script type="application/ld+json">\n${JSON.stringify(faqObj, null, 2).replace(/</g, '\\u003c')}\n<\/script>`
    : '';
  const headPack = [
    `<title>${escapeHtml(titleText)}</title>`,
    `<meta name="description" content="${escapeHtml(descText)}" />`,
    `<link rel="canonical" href="${escapeHtml(urlText)}" />`,
    `<meta property="og:title" content="${escapeHtml(ogTitleText)}" />`,
    `<meta property="og:description" content="${escapeHtml(ogDescText)}" />`,
    `<meta property="og:url" content="${escapeHtml(urlText)}" />`,
    `<script type="application/ld+json">\n${safeJson}\n<\/script>`,
    faqScript
  ].filter(Boolean).join('\n');

  copyWithFallback(headPack, btn);
  if (btn) {
    if (!btn.dataset.origLabel) btn.dataset.origLabel = btn.textContent;
    btn.textContent = 'Copied SEO Head Pack ✓';
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => { btn.textContent = btn.dataset.origLabel; }, 1600);
  }
}

function copyWithFallback(text, btn) {
  const showDone = () => {
    if (!btn) return;
    if (!btn.dataset.origLabel) btn.dataset.origLabel = btn.textContent;
    const orig = btn.dataset.origLabel;
    btn.textContent = 'Copied ✓';
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => { btn.textContent = orig; }, 1400);
  };
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard.writeText(text).then(showDone).catch(() => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      showDone();
    });
    return;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
  showDone();
}

function copyText(id, btn) {
  const el = document.getElementById(id);
  if (!el) return;
  copyWithFallback(el.value, btn);
}

function copyWaMarkdown(btn) {
  const outEl = document.getElementById('waOutput');
  const url = outEl && outEl.value ? outEl.value.trim() : '';
  if (!url) return;
  copyWithFallback(`[Order on WhatsApp](${url})`, btn);
}

function copyWaFloatingWidget(btn) {
  const outEl = document.getElementById('waOutput');
  const url = outEl && outEl.value ? outEl.value.trim() : '';
  if (!url) return;
  const widgetHtml = `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" style="position:fixed;right:18px;bottom:18px;z-index:9999;display:inline-flex;align-items:center;gap:8px;background:#059669;color:#ffffff;padding:12px 18px;border-radius:999px;font-family:system-ui,-apple-system,sans-serif;font-size:14px;font-weight:700;text-decoration:none;box-shadow:0 8px 24px rgba(5,150,105,0.32);">Chat on WhatsApp</a>`;
  copyWithFallback(widgetHtml, btn);
}

function copyWaInvite(btn) {
  const outEl = document.getElementById('waOutput');
  const url = outEl && outEl.value ? outEl.value.trim() : '';
  if (!url) return;
  copyWithFallback(`Tap to chat or order on WhatsApp: ${url}`, btn);
}

function handleContact(e) {
  e.preventDefault();
  const st = document.getElementById('contactStatus');
  if (st) st.textContent = 'Message recorded locally. Connect Netlify Forms or Formspree to route to your email.';
}


/* === CashPulse — Indian D2C Cashflow, COD Remittance Lag & 90-Day Runway === */
const CP_SAVED_KEY = 'kitedesk_cashpulse_snapshots_v1';
const CP_FIELD_IDS = [
  'cpOpeningBank', 'cpMonthlyRev', 'cpCodShare', 'cpCodLag',
  'cpAdSpend', 'cpCogsPack', 'cpFixedOverheads', 'cpGstOutflow', 'cpTaxReserve',
  'cpMktShare', 'cpMktReservePct', 'cpMktLagDays',
  'cpTredsMonthlyInv', 'cpTredsRatePct', 'cpTredsTenorDays', 'cpSupplierEarlyPct',
  'cpGstDue20th', 'cpPoAdvanceInr'
];

function cpNum(id) {
  const el = document.getElementById(id);
  if (!el) return 0;
  const v = parseFloat(el.value);
  return Number.isFinite(v) && v >= 0 ? v : 0;
}

function cpFmtInr(val) {
  const n = Number.isFinite(val) ? val : 0;
  const sign = n < 0 ? '-' : '';
  return sign + '₹' + Math.round(Math.abs(n)).toLocaleString('en-IN');
}

function computeCashPulseMetrics() {
  const openingBank = cpNum('cpOpeningBank');
  const monthlyRev = cpNum('cpMonthlyRev');
  const codShare = Math.min(100, cpNum('cpCodShare'));
  const codLag = Math.min(45, cpNum('cpCodLag'));
  const adSpend = cpNum('cpAdSpend');
  const cogsPack = cpNum('cpCogsPack');
  const fixedOverheads = cpNum('cpFixedOverheads');
  const gstOutflow = cpNum('cpGstOutflow');
  const taxReserve = cpNum('cpTaxReserve');

  const dailyRev = monthlyRev / 30;
  const dailyCodSales = dailyRev * (codShare / 100);
  const monthlyOutflow = adSpend + cogsPack + fixedOverheads + gstOutflow + taxReserve;
  const dailyOutflow = monthlyOutflow / 30;
  const dailyNet = dailyRev - dailyOutflow;

  const codTrapped = dailyCodSales * codLag;
  const balance30 = openingBank + (dailyNet * 30) - codTrapped;
  const balance60 = openingBank + (dailyNet * 60) - codTrapped;
  const balance90 = openingBank + (dailyNet * 90) - codTrapped;
  const bufferAfterFloat = openingBank - codTrapped;

  const shiftPts = Math.min(codShare, 15);
  const prepaidUnlock = dailyRev * (shiftPts / 100) * codLag;
  const codOdMonthlyInterest = (codTrapped * 0.16) / 12;
  const codOdAnnualInterest = codTrapped * 0.16;
  const upiShiftOdMonthlySavings = (prepaidUnlock * 0.16) / 12;
  const safeBuffer15d = (dailyOutflow * 15) + codTrapped;
  const safeBufferGap = openingBank - safeBuffer15d;
  const belowSafeBuffer = openingBank < safeBuffer15d;

  let runwayStatus = 'Cashflow Positive';
  if (dailyNet < 0) {
    const absBurn = Math.abs(dailyNet);
    const runwayDays = absBurn > 0 ? Math.max(0, Math.floor(Math.max(0, bufferAfterFloat) / absBurn)) : 0;
    if (runwayDays <= 30) {
      runwayStatus = 'Critical (' + runwayDays + 'd)';
    } else if (runwayDays <= 90) {
      runwayStatus = 'Watch (' + runwayDays + 'd)';
    } else {
      runwayStatus = runwayDays + ' Days Runway';
    }
  } else if (bufferAfterFloat < 0) {
    runwayStatus = 'COD Float Crunch';
  } else if (balance90 < openingBank * 0.5) {
    runwayStatus = 'Thin Buffer';
  }

  const obligations30d = fixedOverheads + cogsPack + gstOutflow + taxReserve;
  const available30d = bufferAfterFloat + monthlyRev - adSpend;
  const buffer30dGap = available30d - obligations30d;
  const covers30dOutflows = buffer30dGap >= 0;
  let cashZeroDateStr = 'Cash-Flow Positive';
  let cashZeroAlertText = 'Cash-Flow Positive · 30d Overhead, Restock & GST Covered (+' + cpFmtInr(buffer30dGap) + ')';
  if (dailyNet < 0) {
    const absBurn = Math.abs(dailyNet);
    const rDays = absBurn > 0 ? Math.max(0, Math.floor(Math.max(0, bufferAfterFloat) / absBurn)) : 0;
    const zDate = new Date(Date.now() + rDays * 86400000);
    cashZeroDateStr = zDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    cashZeroAlertText = 'Cash-Zero: ' + cashZeroDateStr + ' (' + rDays + 'd) · '
      + (covers30dOutflows ? '30d Obligations Covered' : '30d Buffer Shortfall (-' + cpFmtInr(Math.abs(buffer30dGap)) + ')');
  } else if (bufferAfterFloat < 0) {
    cashZeroAlertText = 'Cash-Flow Positive · COD Float Crunch (-' + cpFmtInr(Math.abs(bufferAfterFloat)) + ' gap)';
  } else if (!covers30dOutflows) {
    cashZeroAlertText = 'Cash-Flow Positive · 30d Buffer Shortfall (-' + cpFmtInr(Math.abs(buffer30dGap)) + ')';
  }

  const mktShare = Math.min(100, cpNum('cpMktShare'));
  const mktReservePct = Math.min(50, cpNum('cpMktReservePct'));
  const mktLagDays = Math.min(45, cpNum('cpMktLagDays'));
  const dailyMktSales = dailyRev * (mktShare / 100);
  const mktIncrementalLag = Math.max(0, mktLagDays - 1);
  const mktLagLocked = dailyMktSales * mktIncrementalLag;
  const mktReserveLocked = (monthlyRev * (mktShare / 100)) * (mktReservePct / 100);
  const mktTotalLocked = mktLagLocked + mktReserveLocked;
  const mktOdAnnualCost = mktTotalLocked * 0.16;
  const mktOdMonthlyCost = mktOdAnnualCost / 12;
  let mktRunwayImpactDays = dailyOutflow > 0 ? Math.round((mktTotalLocked / dailyOutflow) * 10) / 10 : 0;
  if (dailyNet < 0) {
    const absBurn = Math.abs(dailyNet);
    const baseRunway = absBurn > 0 ? Math.max(0, Math.floor(Math.max(0, bufferAfterFloat) / absBurn)) : 0;
    const mktAdjRunway = absBurn > 0 ? Math.max(0, Math.floor(Math.max(0, bufferAfterFloat - mktTotalLocked) / absBurn)) : 0;
    mktRunwayImpactDays = Math.max(0, baseRunway - mktAdjRunway);
  }

  const tredsMonthlyInv = cpNum('cpTredsMonthlyInv');
  const tredsRatePct = Math.min(36, cpNum('cpTredsRatePct'));
  const tredsTenorDays = Math.max(1, Math.min(180, cpNum('cpTredsTenorDays') || 30));
  const supplierEarlyPct = Math.min(15, cpNum('cpSupplierEarlyPct'));
  const tredsOdMonthlyCost = tredsMonthlyInv * 0.16 * (tredsTenorDays / 365);
  const tredsFeeMonthlyCost = tredsMonthlyInv * (tredsRatePct / 100) * (tredsTenorDays / 365);
  const tredsMonthlySpreadSaved = tredsOdMonthlyCost - tredsFeeMonthlyCost;
  const tredsAnnualSpreadSaved = tredsMonthlySpreadSaved * 12;
  const earlyPayDaysSaved = tredsTenorDays > 10 ? (tredsTenorDays - 10) : tredsTenorDays;
  const impliedEarlyPayApr = supplierEarlyPct > 0 ? (supplierEarlyPct / (100 - supplierEarlyPct)) * (365 / earlyPayDaysSaved) * 100 : 0;
  const earlyPayGrossMonthly = tredsMonthlyInv * (supplierEarlyPct / 100);
  let tredsVerdict = 'DISCOUNT VIA TREDS';
  if (tredsMonthlyInv <= 0) {
    tredsVerdict = 'NO B2B INVOICES';
  } else if (supplierEarlyPct > 0 && impliedEarlyPayApr > Math.max(tredsRatePct, 16)) {
    const pctLbl = supplierEarlyPct % 1 === 0 ? supplierEarlyPct.toFixed(0) : supplierEarlyPct.toFixed(1);
    tredsVerdict = 'TAKE ' + pctLbl + '% EARLY-PAY';
  } else if (tredsRatePct >= 16) {
    tredsVerdict = 'HOLD / USE OWN CASH';
  }

  const gstDue20thEl = document.getElementById('cpGstDue20th');
  const gstDue20th = gstDue20thEl ? cpNum('cpGstDue20th') : gstOutflow;
  const poAdvanceInr = cpNum('cpPoAdvanceInr');
  const dailyPrepaid = dailyRev * (1 - codShare / 100);
  const contMonthlyOutflow = adSpend + fixedOverheads + taxReserve + Math.max(0, cogsPack - poAdvanceInr);
  const dailyContOutflow = contMonthlyOutflow / 30;
  const day10Trough = openingBank + (dailyPrepaid * 10) + (dailyCodSales * Math.max(0, 10 - codLag)) - (dailyContOutflow * 10) - poAdvanceInr;
  const day20Trough = openingBank + (dailyPrepaid * 20) + (dailyCodSales * Math.max(0, 20 - codLag)) - (dailyContOutflow * 20) - poAdvanceInr - gstDue20th;
  const lowestTroughInr = Math.min(day10Trough, day20Trough);
  const troughCoverageDays = dailyOutflow > 0 ? Math.max(0, Math.round((lowestTroughInr / dailyOutflow) * 10) / 10) : (lowestTroughInr > 0 ? 99 : 0);
  const troughShortfall = Math.max(0, -lowestTroughInr);
  const minSafeOpeningBank = Math.max(0, openingBank - lowestTroughInr);
  let troughVerdict = 'SAFE TROUGH';
  if (lowestTroughInr < 0) {
    troughVerdict = 'OD OVERDRAFT RISK';
  } else if (troughCoverageDays < 7) {
    troughVerdict = 'TIGHT TROUGH';
  }

  return {
    openingBank, monthlyRev, codShare, codLag,
    adSpend, cogsPack, fixedOverheads, gstOutflow, taxReserve,
    mktShare, mktReservePct, mktLagDays, mktLagLocked, mktReserveLocked, mktTotalLocked,
    mktOdAnnualCost, mktOdMonthlyCost, mktRunwayImpactDays,
    tredsMonthlyInv, tredsRatePct, tredsTenorDays, supplierEarlyPct,
    tredsOdMonthlyCost, tredsFeeMonthlyCost, tredsMonthlySpreadSaved, tredsAnnualSpreadSaved,
    earlyPayDaysSaved, impliedEarlyPayApr, earlyPayGrossMonthly, tredsVerdict,
    dailyRev, dailyCodSales, monthlyOutflow, dailyOutflow, dailyNet,
    codTrapped, balance30, balance60, balance90, bufferAfterFloat,
    prepaidUnlock, codOdMonthlyInterest, codOdAnnualInterest, upiShiftOdMonthlySavings,
    safeBuffer15d, safeBufferGap, belowSafeBuffer, runwayStatus,
    obligations30d, available30d, buffer30dGap, covers30dOutflows, cashZeroDateStr, cashZeroAlertText,
    gstDue20th, poAdvanceInr, day10Trough, day20Trough, lowestTroughInr, troughCoverageDays, troughShortfall, minSafeOpeningBank, troughVerdict
  };
}

function calcCashPulse() {
  if (!document.getElementById('cpOpeningBank')) return;
  const m = computeCashPulseMetrics();

  const dailyEl = document.getElementById('cpDailyNet');
  if (dailyEl) {
    dailyEl.textContent = (m.dailyNet >= 0 ? '+' : '') + cpFmtInr(m.dailyNet) + '/day';
    dailyEl.style.color = m.dailyNet >= 0 ? 'var(--success, #059669)' : 'var(--danger, #dc2626)';
  }
  const trappedEl = document.getElementById('cpCodTrapped');
  if (trappedEl) trappedEl.textContent = cpFmtInr(m.codTrapped);

  const bal90El = document.getElementById('cpBalance90');
  if (bal90El) {
    bal90El.textContent = cpFmtInr(m.balance90);
    bal90El.style.color = m.balance90 >= 0 ? 'var(--ink, #0f172a)' : 'var(--danger, #dc2626)';
  }

  const statusEl = document.getElementById('cpRunwayStatus');
  if (statusEl) {
    statusEl.textContent = m.runwayStatus;
    statusEl.style.color = m.runwayStatus.indexOf('Critical') === 0 || m.runwayStatus.indexOf('Crunch') !== -1
      ? 'var(--danger, #dc2626)'
      : (m.runwayStatus === 'Cashflow Positive' ? 'var(--success, #059669)' : 'var(--brand, #0369a1)');
  }

  const unlockEl = document.getElementById('cpPrepaidUnlock');
  if (unlockEl) unlockEl.textContent = cpFmtInr(m.prepaidUnlock);

  const bridgeEl = document.getElementById('cpCreditBridgeGuard');
  if (bridgeEl) {
    if (m.codTrapped > 0) {
      bridgeEl.textContent = cpFmtInr(m.codOdMonthlyInterest) + '/mo (' + cpFmtInr(m.codOdAnnualInterest) + '/yr) · +15% UPI Shift Unlocks ' + cpFmtInr(m.prepaidUnlock) + ' & Saves ' + cpFmtInr(m.upiShiftOdMonthlySavings) + '/mo';
      bridgeEl.style.color = m.codOdMonthlyInterest >= 2500 ? 'var(--warning, #d97706)' : 'var(--ink, #0f172a)';
    } else {
      bridgeEl.textContent = '₹0/mo (Zero COD Float Trapped)';
      bridgeEl.style.color = 'var(--success, #059669)';
    }
  }

  const mktGuardEl = document.getElementById('cpMarketplaceHoldGuard');
  if (mktGuardEl) {
    if (m.mktTotalLocked > 0) {
      mktGuardEl.textContent = cpFmtInr(m.mktTotalLocked) + ' locked (' + cpFmtInr(m.mktReserveLocked) + ' reserve + ' + cpFmtInr(m.mktLagLocked) + ' T+' + m.mktLagDays + 'd lag) · ' + cpFmtInr(m.mktOdAnnualCost) + '/yr @ 16% OD · -' + m.mktRunwayImpactDays + 'd runway buffer';
      mktGuardEl.style.color = m.mktTotalLocked >= m.openingBank * 0.35 ? 'var(--danger, #dc2626)' : 'var(--warning, #d97706)';
    } else {
      mktGuardEl.textContent = '₹0 locked (0% Marketplace Share / Reserve)';
      mktGuardEl.style.color = 'var(--success, #059669)';
    }
  }

  const tredsEl = document.getElementById('cpTredsDiscountGuard');
  if (tredsEl) {
    if (m.tredsMonthlyInv <= 0) {
      tredsEl.textContent = '₹0/mo (Enter B2B/Wholesale Invoices)';
      tredsEl.style.color = 'var(--muted, #64748b)';
    } else {
      const spreadSign = m.tredsMonthlySpreadSaved >= 0 ? 'Saves ' : 'Costs ';
      tredsEl.textContent = m.tredsVerdict + ' · ' + spreadSign + cpFmtInr(Math.abs(m.tredsMonthlySpreadSaved)) + '/mo ('
        + cpFmtInr(Math.abs(m.tredsAnnualSpreadSaved)) + '/yr vs 16% OD) · Early-Pay APR: '
        + m.impliedEarlyPayApr.toFixed(1) + '% p.a.';
      tredsEl.style.color = (m.tredsVerdict.indexOf('TAKE') === 0 || m.tredsMonthlySpreadSaved > 0)
        ? 'var(--success, #059669)'
        : 'var(--warning, #d97706)';
    }
  }

  const gstPoEl = document.getElementById('cpGstPoCrunchGuard');
  if (gstPoEl) {
    if (m.lowestTroughInr < 0) {
      gstPoEl.textContent = m.troughVerdict + ' · Lowest Trough ' + cpFmtInr(m.lowestTroughInr)
        + ' (0.0d cover) · Min Safe Opening: ' + cpFmtInr(m.minSafeOpeningBank);
      gstPoEl.style.color = 'var(--danger, #dc2626)';
    } else if (m.troughCoverageDays < 7) {
      gstPoEl.textContent = m.troughVerdict + ' · Lowest Trough ' + cpFmtInr(m.lowestTroughInr)
        + ' (' + m.troughCoverageDays.toFixed(1) + 'd cover) · Min Safe Opening: ' + cpFmtInr(m.minSafeOpeningBank);
      gstPoEl.style.color = 'var(--warning, #d97706)';
    } else {
      gstPoEl.textContent = m.troughVerdict + ' · Lowest Trough ' + cpFmtInr(m.lowestTroughInr)
        + ' (' + m.troughCoverageDays.toFixed(1) + 'd cover) · Min Safe Opening: ' + cpFmtInr(m.minSafeOpeningBank);
      gstPoEl.style.color = 'var(--success, #059669)';
    }
  }

  const msme43El = document.getElementById('cp43bhGuard');
  if (msme43El) {
    const msmeSpend = Math.max(0, parseFloat(document.getElementById('cpMsmeSpend')?.value) || 0);
    const msmeTaxRisk = Math.round(msmeSpend * 0.25);
    if (msmeSpend <= 0) {
      msme43El.textContent = 'No MSME payables entered';
      msme43El.style.color = 'var(--muted, #64748b)';
    } else if (m.balance30 < msmeSpend) {
      msme43El.textContent = 'Shortfall Risk: Day-30 (' + cpFmtInr(m.balance30) + ') < ' + cpFmtInr(msmeSpend) + ' MSME bills (>' + '45d adds ' + cpFmtInr(msmeTaxRisk) + ' Sec 43B(h) tax!)';
      msme43El.style.color = 'var(--danger, #dc2626)';
    } else {
      msme43El.textContent = 'Covered (' + cpFmtInr(msmeTaxRisk) + ' 25% tax risk avoided if paid <=45d)';
      msme43El.style.color = 'var(--success, #059669)';
    }
  }

  const b30El = document.getElementById('cpBalance30');
  if (b30El) b30El.textContent = cpFmtInr(m.balance30);
  const b60El = document.getElementById('cpBalance60');
  if (b60El) b60El.textContent = cpFmtInr(m.balance60);
  const outEl = document.getElementById('cpMonthlyOutflow');
  if (outEl) outEl.textContent = cpFmtInr(m.monthlyOutflow);
  const breakEvenEl = document.getElementById('cpBreakEvenDaily');
  if (breakEvenEl) breakEvenEl.textContent = cpFmtInr(m.dailyOutflow) + '/day';
  const bufEl = document.getElementById('cpBufferAfterFloat');
  if (bufEl) {
    bufEl.textContent = cpFmtInr(m.bufferAfterFloat);
    bufEl.style.color = m.bufferAfterFloat >= 0 ? 'var(--ink, #0f172a)' : 'var(--danger, #dc2626)';
  }
  const safeBufEl = document.getElementById('cpSafeBuffer15d');
  if (safeBufEl) safeBufEl.textContent = cpFmtInr(m.safeBuffer15d);
  const safeStatusEl = document.getElementById('cpSafeBufferStatus');
  if (safeStatusEl) {
    if (m.belowSafeBuffer) {
      safeStatusEl.textContent = 'Below Safe Buffer (-' + cpFmtInr(Math.abs(m.safeBufferGap)) + ')';
      safeStatusEl.style.color = 'var(--danger, #dc2626)';
    } else {
      safeStatusEl.textContent = 'Safe (+' + cpFmtInr(m.safeBufferGap) + ' cushion)';
      safeStatusEl.style.color = 'var(--success, #059669)';
    }
  }

  const cashZeroEl = document.getElementById('cpCashZeroAlert');
  if (cashZeroEl) {
    cashZeroEl.textContent = m.cashZeroAlertText;
    cashZeroEl.style.color = (!m.covers30dOutflows || m.dailyNet < 0 || m.bufferAfterFloat < 0)
      ? 'var(--danger, #dc2626)'
      : 'var(--success, #059669)';
  }

  const adRatioEl = document.getElementById('cpAdRatio');
  if (adRatioEl) {
    if (m.monthlyRev > 0) {
      const adRatio = (m.adSpend / m.monthlyRev) * 100;
      const isSafe = adRatio <= 25;
      adRatioEl.textContent = adRatio.toFixed(1) + '% \u00b7 ' + (isSafe ? 'Safe (<= 25%)' : 'High (> 25% cap)');
      adRatioEl.style.color = isSafe ? 'var(--success, #059669)' : 'var(--warning, #d97706)';
    } else {
      adRatioEl.textContent = m.adSpend > 0 ? 'No Revenue \u00b7 High (> 25% cap)' : '0.0% \u00b7 Safe (<= 25%)';
      adRatioEl.style.color = m.adSpend > 0 ? 'var(--danger, #dc2626)' : 'var(--success, #059669)';
    }
  }

  const base = Math.max(m.monthlyRev, m.monthlyOutflow, 1);
  const cogsPct = Math.min(100, (m.cogsPack / base) * 100);
  const adsPct = Math.min(100 - cogsPct, (m.adSpend / base) * 100);
  const fixedGstPct = Math.min(100 - cogsPct - adsPct, ((m.fixedOverheads + m.gstOutflow + m.taxReserve) / base) * 100);
  const netPct = Math.max(0, 100 - cogsPct - adsPct - fixedGstPct);

  const bCogs = document.getElementById('cpBarCogs');
  const bAds = document.getElementById('cpBarAds');
  const bFix = document.getElementById('cpBarFixedGst');
  const bNet = document.getElementById('cpBarNet');
  if (bCogs) bCogs.style.width = cogsPct.toFixed(1) + '%';
  if (bAds) bAds.style.width = adsPct.toFixed(1) + '%';
  if (bFix) bFix.style.width = fixedGstPct.toFixed(1) + '%';
  if (bNet) bNet.style.width = netPct.toFixed(1) + '%';

  const noteEl = document.getElementById('cpActionNote');
  if (noteEl) {
    if (m.bufferAfterFloat < 0) {
      noteEl.textContent = 'Alert: COD transit float exceeds your opening bank balance. Shift 15% of COD orders to UPI to unlock ' + cpFmtInr(m.prepaidUnlock) + ' immediately.';
    } else if (m.dailyNet < 0) {
      noteEl.textContent = 'Burning ' + cpFmtInr(Math.abs(m.dailyNet)) + '/day. Trim ad spend or raise prepaid share to extend runway.';
    } else {
      noteEl.textContent = 'Healthy surplus: shifting 15% of COD to UPI frees ' + cpFmtInr(m.prepaidUnlock) + ' in working capital.';
    }
  }
}

function shiftCashPulseUpi(deltaPct) {
  const codEl = document.getElementById('cpCodShare');
  if (!codEl) return null;
  const before = computeCashPulseMetrics();
  const shift = Number.isFinite(Number(deltaPct)) ? Math.max(0, Number(deltaPct)) : 20;
  const nextCod = Math.max(0, Math.round((before.codShare - shift) * 10) / 10);
  codEl.value = String(nextCod);
  calcCashPulse();
  const after = computeCashPulseMetrics();
  const actualShift = Math.max(0, Math.round((before.codShare - after.codShare) * 10) / 10);
  const floatUnlocked = Math.max(0, before.codTrapped - after.codTrapped);
  const noteEl = document.getElementById('cpActionNote');
  if (noteEl) {
    noteEl.textContent = 'Simulated +' + actualShift + '% UPI shift (COD ' + before.codShare + '% -> ' + after.codShare + '%): unlocked '
      + cpFmtInr(floatUnlocked) + ' in COD float; 90-day bank balance is now ' + cpFmtInr(after.balance90) + ' (' + after.runwayStatus + ').';
  }
  return { before, after, actualShift, floatUnlocked };
}

function shiftCashPulseCodLag(deltaDays) {
  const lagEl = document.getElementById('cpCodLag');
  if (!lagEl) return null;
  const before = computeCashPulseMetrics();
  const shift = Number.isFinite(Number(deltaDays)) ? Number(deltaDays) : -3;
  const nextLag = Math.max(0, Math.min(45, Math.round((before.codLag + shift) * 10) / 10));
  lagEl.value = String(nextLag);
  calcCashPulse();
  const after = computeCashPulseMetrics();
  const daysSaved = Math.max(0, Math.round((before.codLag - after.codLag) * 10) / 10);
  const floatFreed = Math.max(0, before.codTrapped - after.codTrapped);
  const day90Gain = after.balance90 - before.balance90;
  const noteEl = document.getElementById('cpActionNote');
  if (noteEl) {
    noteEl.textContent = 'Simulated -' + daysSaved + 'd COD remittance lag (' + before.codLag + 'd -> ' + after.codLag + 'd): freed '
      + cpFmtInr(floatFreed) + ' in COD float; Day-90 cash ' + (day90Gain >= 0 ? '+' : '') + cpFmtInr(day90Gain)
      + ' to ' + cpFmtInr(after.balance90) + ' (' + after.runwayStatus + ').';
  }
  return { before, after, daysSaved, floatFreed, day90Gain };
}

function resetCashPulseSim() {
  const activeBtn = document.querySelector('.cp-preset-btn.active');
  let key = 'd2c_apparel';
  if (activeBtn) {
    const oc = activeBtn.getAttribute('onclick') || '';
    const m = oc.match(/applyCashPulsePreset\('([^']+)'/);
    if (m && m[1]) key = m[1];
  }
  if (typeof applyCashPulsePreset === 'function') {
    const targetBtn = activeBtn || document.querySelector('.cp-preset-btn');
    applyCashPulsePreset(key, targetBtn);
  } else {
    const defaults = {
      cpOpeningBank: 450000, cpMonthlyRev: 1800000, cpCodShare: 62, cpCodLag: 6,
      cpAdSpend: 360000, cpCogsPack: 680000, cpFixedOverheads: 240000, cpGstOutflow: 145000, cpTaxReserve: 0,
      cpMktShare: 35, cpMktReservePct: 15, cpMktLagDays: 14,
      cpTredsMonthlyInv: 600000, cpTredsRatePct: 8.5, cpTredsTenorDays: 30, cpSupplierEarlyPct: 2.0,
      cpGstDue20th: 145000, cpPoAdvanceInr: 340000
    };
    Object.keys(defaults).forEach(function(id) {
      const el = document.getElementById(id);
      if (el) el.value = String(defaults[id]);
    });
    calcCashPulse();
  }
  const after = computeCashPulseMetrics();
  const noteEl = document.getElementById('cpActionNote');
  if (noteEl) {
    noteEl.textContent = 'Reset CashPulse simulator to baseline (' + after.codShare + '% COD, ' + after.codLag + 'd lag, Day-90 balance ' + cpFmtInr(after.balance90) + ').';
  }
  return after;
}

function getSavedCashPulseSnapshots() {
  try {
    const raw = localStorage.getItem(CP_SAVED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.slice(0, 6);
    }
  } catch (e) {}
  return [];
}

function renderSavedCashPulseBar() {
  const container = document.getElementById('cpSavedList');
  if (!container) return;
  const list = getSavedCashPulseSnapshots();
  if (!list.length) {
    container.innerHTML = '<span class="muted" style="font-size:0.76rem;">No saved snapshots yet. Click "+ Save Snapshot" to store up to 6 cashflow scenarios locally.</span>';
    return;
  }
  container.innerHTML = list.map((item, idx) => {
    const label = escapeHtml(item.label || ('Snapshot #' + (idx + 1)));
    const bal = escapeHtml(item.bal90 || '');
    return '<span class="bf-saved-chip" onclick="loadSavedCashPulseSnapshot(' + idx + ')" title="Load snapshot">'
      + '<span>' + label + (bal ? ' (' + bal + ')' : '') + '</span>'
      + '<button type="button" class="bf-chip-del" aria-label="Delete snapshot" onclick="deleteSavedCashPulseSnapshot(' + idx + ', event)">&times;</button>'
      + '</span>';
  }).join('');
}

function saveCashPulseSnapshot() {
  const labelEl = document.getElementById('cpSaveLabel');
  const m = computeCashPulseMetrics();
  const defaultLabel = 'Rev ' + cpFmtInr(m.monthlyRev) + ' (' + m.codShare + '% COD)';
  const label = (labelEl && labelEl.value.trim()) ? labelEl.value.trim().slice(0, 32) : defaultLabel;

  const data = {};
  CP_FIELD_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) data[id] = el.value;
  });

  const list = getSavedCashPulseSnapshots();
  list.unshift({ label, bal90: cpFmtInr(m.balance90), savedAt: new Date().toISOString(), data });
  try {
    localStorage.setItem(CP_SAVED_KEY, JSON.stringify(list.slice(0, 6)));
  } catch (e) {}
  if (labelEl) labelEl.value = '';
  renderSavedCashPulseBar();
}

function loadSavedCashPulseSnapshot(idx) {
  const list = getSavedCashPulseSnapshots();
  const item = list[idx];
  if (!item || !item.data) return;
  CP_FIELD_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el && item.data[id] !== undefined) el.value = item.data[id];
  });
  calcCashPulse();
}

function deleteSavedCashPulseSnapshot(idx, ev) {
  if (ev && ev.stopPropagation) ev.stopPropagation();
  const list = getSavedCashPulseSnapshots();
  list.splice(idx, 1);
  try {
    localStorage.setItem(CP_SAVED_KEY, JSON.stringify(list));
  } catch (e) {}
  renderSavedCashPulseBar();
}

function clearSavedCashPulseSnapshots() {
  try {
    localStorage.removeItem(CP_SAVED_KEY);
  } catch (e) {}
  renderSavedCashPulseBar();
  const noteEl = document.getElementById('cpActionNote');
  if (noteEl) noteEl.textContent = 'Cleared all saved CashPulse snapshots from this browser.';
}

function exportCashPulseCsv() {
  const m = computeCashPulseMetrics();
  const headers = ['Day', 'Opening_Balance_INR', 'Prepaid_Inflow_INR', 'COD_Settled_INR', 'Daily_Outflow_INR', 'Daily_Tax_Reserve_INR', 'Closing_Balance_INR', 'COD_Trapped_Float_INR', 'Mkt_Locked_Cash_INR', 'Mkt_OD_Monthly_Cost_INR', 'TReDS_Spread_Saved_Monthly_INR', 'EarlyPay_APR_Pct', 'TReDS_Verdict', 'Lowest_Trough_INR', 'Trough_Coverage_Days', 'Min_Safe_Opening_INR'];
  const rows = [headers.map(escapeCsvCell).join(',')];

  const dailyPrepaid = m.dailyRev * (1 - m.codShare / 100);
  const dailyTaxRes = m.taxReserve / 30;
  let bal = m.openingBank;
  for (let day = 1; day <= 90; day++) {
    const codSettled = day > m.codLag ? m.dailyCodSales : 0;
    const closing = bal + dailyPrepaid + codSettled - m.dailyOutflow;
    rows.push([
      day,
      bal.toFixed(2),
      dailyPrepaid.toFixed(2),
      codSettled.toFixed(2),
      m.dailyOutflow.toFixed(2),
      dailyTaxRes.toFixed(2),
      closing.toFixed(2),
      m.codTrapped.toFixed(2),
      m.mktTotalLocked.toFixed(2),
      m.mktOdMonthlyCost.toFixed(2),
      m.tredsMonthlySpreadSaved.toFixed(2),
      m.impliedEarlyPayApr.toFixed(1),
      m.tredsVerdict,
      m.lowestTroughInr.toFixed(2),
      m.troughCoverageDays.toFixed(1),
      m.minSafeOpeningBank.toFixed(2)
    ].map(escapeCsvCell).join(','));
    bal = closing;
  }

  const csvContent = '\uFEFF' + rows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kitedesk-cashpulse-90day-cashflow.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function buildCashPulseBriefText(m) {
  const adRatio = m.monthlyRev > 0 ? ((m.adSpend / m.monthlyRev) * 100).toFixed(1) + '%' : (m.adSpend > 0 ? 'No Revenue' : '0.0%');
  const adStatus = (m.monthlyRev > 0 && (m.adSpend / m.monthlyRev) * 100 <= 25) ? 'Safe <= 25%' : 'High > 25% cap';
  const bufStatus = m.belowSafeBuffer
    ? 'Below 15d Safe Buffer (-' + cpFmtInr(Math.abs(m.safeBufferGap)) + ')'
    : 'Safe (+' + cpFmtInr(m.safeBufferGap) + ' cushion)';
  return [
    'CashPulse CFO Cashflow & Runway Brief (KiteDesk Studio)',
    'Opening Bank Balance: ' + cpFmtInr(m.openingBank) + ' | Buffer After COD Float: ' + cpFmtInr(m.bufferAfterFloat),
    '15-Day Safe Opening Cash: ' + cpFmtInr(m.safeBuffer15d) + ' (' + bufStatus + ')',
    'Monthly Revenue: ' + cpFmtInr(m.monthlyRev) + ' (' + m.codShare + '% COD @ T+' + m.codLag + 'd lag)',
    'Monthly Outflow: ' + cpFmtInr(m.monthlyOutflow) + ' (incl. Tax Reserve ' + cpFmtInr(m.taxReserve) + ') | Break-Even Daily Rev: ' + cpFmtInr(m.dailyOutflow) + '/day',
    'Ad Spend % of Revenue: ' + adRatio + ' (' + adStatus + ')',
    'Daily Cash Surplus/Burn: ' + (m.dailyNet >= 0 ? '+' : '') + cpFmtInr(m.dailyNet) + '/day',
    'Cash Trapped in COD Transit: ' + cpFmtInr(m.codTrapped),
    'Projected Bank Balance: 30d ' + cpFmtInr(m.balance30) + ' | 60d ' + cpFmtInr(m.balance60) + ' | 90d ' + cpFmtInr(m.balance90),
    'Runway Status: ' + m.runwayStatus,
    'Cash-Zero & 30d Buffer: ' + m.cashZeroAlertText,
    'Prepaid-Switch Unlock (15% COD -> UPI): ' + cpFmtInr(m.prepaidUnlock),
    'COD Bridge Cost (16% p.a. OD): ' + cpFmtInr(m.codOdMonthlyInterest) + '/mo (' + cpFmtInr(m.codOdAnnualInterest) + '/yr) | +15% UPI Shift Saves ' + cpFmtInr(m.upiShiftOdMonthlySavings) + '/mo',
    'Marketplace Hold Guard (' + m.mktShare + '% share, ' + m.mktReservePct + '% reserve @ T+' + m.mktLagDays + 'd): ' + cpFmtInr(m.mktTotalLocked) + ' locked (' + cpFmtInr(m.mktOdAnnualCost) + '/yr @ 16% OD, -' + m.mktRunwayImpactDays + 'd runway buffer)',
    'TReDS & 2%/10 Early-Pay Guard (' + cpFmtInr(m.tredsMonthlyInv) + '/mo @ ' + m.tredsRatePct + '% vs 16% OD): ' + m.tredsVerdict + ' | Spread Saved: ' + cpFmtInr(m.tredsMonthlySpreadSaved) + '/mo (' + cpFmtInr(m.tredsAnnualSpreadSaved) + '/yr) | Early-Pay APR: ' + m.impliedEarlyPayApr.toFixed(1) + '% p.a.',
    '20th GSTR-3B & PO Trough Guard (GSTR-3B ' + cpFmtInr(m.gstDue20th) + ' + PO Adv ' + cpFmtInr(m.poAdvanceInr) + '): ' + m.troughVerdict + ' | Lowest Trough: ' + cpFmtInr(m.lowestTroughInr) + ' (' + m.troughCoverageDays.toFixed(1) + 'd cover) | Min Safe Opening: ' + cpFmtInr(m.minSafeOpeningBank)
  ].join('\n');
}

function copyCashPulseSummary(btn) {
  const m = computeCashPulseMetrics();
  copyWithFallback(buildCashPulseBriefText(m), btn);
}

function openCashPulseWhatsAppBrief() {
  const m = computeCashPulseMetrics();
  const url = 'https://wa.me/?text=' + encodeURIComponent(buildCashPulseBriefText(m));
  window.open(url, '_blank', 'noopener,noreferrer');
}


/* === StockPulse — Inventory Reorder Point, Safety Stock & PO Cash Planner === */
const SP_SAVED_KEY = 'sp_saved_watchlist';

function spSafeNum(id, fallback = 0) {
  const el = document.getElementById(id);
  if (!el) return fallback;
  const n = Number(el.value);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

function spFmtInr(n) {
  const val = Math.round(Number.isFinite(n) ? n : 0);
  const absStr = Math.abs(val).toLocaleString('en-IN');
  return (val < 0 ? '-₹' : '₹') + absStr;
}

function computeStockPulseMetrics() {
  const skuNameEl = document.getElementById('spSkuName');
  const skuName = ((skuNameEl && skuNameEl.value) || 'Hero SKU').trim() || 'Hero SKU';
  const dailySales = spSafeNum('spDailySales', 0);
  const leadDays = spSafeNum('spLeadDays', 0);
  const safetyDays = spSafeNum('spSafetyDays', 0);
  const delayBufferDays = spSafeNum('spDelayBufferDays', 5);
  const currentStock = spSafeNum('spCurrentStock', 0);
  const unitCost = spSafeNum('spUnitCost', 0);

  const leadDemand = Math.ceil(dailySales * leadDays);
  const safetyUnits = Math.ceil(dailySales * safetyDays);
  const reorderPoint = leadDemand + safetyUnits;
  const daysLeft = dailySales > 0 ? currentStock / dailySales : (currentStock > 0 ? 999 : 0);

  let stockStatus = 'Healthy Stock';
  if (dailySales > 0) {
    if (currentStock <= reorderPoint) {
      stockStatus = 'Order Today';
    } else if (daysLeft <= leadDays + safetyDays + 7) {
      stockStatus = 'Order Within 7 Days';
    }
  } else if (currentStock === 0) {
    stockStatus = 'Order Today';
  }

  const reorderQty = dailySales > 0
    ? Math.max(0, Math.ceil((30 * dailySales) + (reorderPoint - currentStock)))
    : 0;
  const poCash = reorderQty * unitCost;
  const capitalTied = currentStock * unitCost;
  const excessUnits = daysLeft > 45
    ? Math.max(0, Math.round(currentStock - (45 * dailySales)))
    : 0;
  const excessCashUnlock = Math.round(excessUnits * unitCost);
  const daysUntilReorder = Math.floor(daysLeft - (leadDays + safetyDays));
  let orderByDateLabel = 'Order Today (Past Trigger)';
  if (Number.isFinite(daysUntilReorder) && daysUntilReorder > 0) {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + daysUntilReorder);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const dd = String(targetDate.getDate()).padStart(2, '0');
    const mmm = months[targetDate.getMonth()];
    const yyyy = targetDate.getFullYear();
    orderByDateLabel = dd + ' ' + mmm + ' ' + yyyy;
  }

  const annualTurns = currentStock > 0 ? (dailySales * 365) / currentStock : 0;
  let turnsBand = 'Stockout';
  if (currentStock > 0) {
    if (annualTurns < 4) {
      turnsBand = 'Slow Capital';
    } else if (annualTurns <= 12) {
      turnsBand = 'Healthy Turns';
    } else {
      turnsBand = 'Fast-Mover';
    }
  }
  const turnsLabel = currentStock > 0
    ? annualTurns.toFixed(1) + '× · ' + turnsBand
    : '0.0× · Stockout';

  const moqUnits = spSafeNum('spMoqUnits', 0);
  const moqDiscountPct = Math.min(60, spSafeNum('spMoqDiscountPct', 0));
  const moqDiscountedCost = unitCost * (1 - moqDiscountPct / 100);
  const moqTotalCash = Math.round(moqUnits * moqDiscountedCost);
  const moqExtraCash = Math.max(0, moqTotalCash - poCash);
  const moqExtraUnits = Math.max(0, moqUnits - reorderQty);
  const moqExtraDays = dailySales > 0 ? moqExtraUnits / dailySales : (moqExtraUnits > 0 ? 365 : 0);
  const moqGrossSavings = Math.round(moqUnits * unitCost * (moqDiscountPct / 100));
  const moqCapitalCost = Math.round(moqExtraCash * (0.18 / 365) * moqExtraDays);
  const moqNetBenefit = moqGrossSavings - moqCapitalCost;

  let moqVerdict = 'No MOQ Discount Set';
  let moqTone = 'neutral';
  if (moqUnits > 0 && moqDiscountPct > 0) {
    if (reorderQty >= moqUnits) {
      const baseSave = Math.round(reorderQty * unitCost * (moqDiscountPct / 100));
      moqVerdict = 'Reorder ≥ MOQ (Save ' + spFmtInr(baseSave) + ')';
      moqTone = 'good';
    } else if (moqNetBenefit > 0 && moqExtraDays <= 60) {
      moqVerdict = 'Take MOQ (+' + spFmtInr(moqNetBenefit) + ' net · +' + Math.round(moqExtraDays) + 'd)';
      moqTone = 'good';
    } else {
      moqVerdict = 'Skip MOQ (Locks ' + spFmtInr(moqExtraCash) + ' for +' + Math.round(moqExtraDays) + 'd)';
      moqTone = 'warn';
    }
  }

  const deadStockUnits = excessUnits;
  const deadStockTrappedCash = excessCashUnlock;
  const clearanceCashUnlocked = Math.round(deadStockTrappedCash * 0.75);
  const carryingCapitalCost90d = Math.round(deadStockTrappedCash * (0.18 * (90 / 365)));
  const carryingWarehouseBurn90d = Math.round(deadStockTrappedCash * 0.045);
  const carryingTotal90d = carryingCapitalCost90d + carryingWarehouseBurn90d;
  const deadStockSummary = deadStockUnits > 0
    ? `Trapped ${spFmtInr(deadStockTrappedCash)} (${deadStockUnits.toLocaleString('en-IN')}u >45d) · 25% Promo Unlocks ${spFmtInr(clearanceCashUnlocked)} vs ${spFmtInr(carryingTotal90d)} 90d burn`
    : `Lean (${spFmtInr(capitalTied)} turns in ${dailySales > 0 ? daysLeft.toFixed(1) + 'd' : '0.0d'})`;

  const splitTranche1Units = Math.ceil(reorderQty * 0.60);
  const splitTranche2Units = Math.max(0, reorderQty - splitTranche1Units);
  const splitTranche1Cash = Math.round(splitTranche1Units * unitCost);
  const splitTranche2Cash = Math.round(splitTranche2Units * unitCost);
  const splitPeakCashFreed = splitTranche2Cash;
  const splitOdSaved15d = Math.round(splitPeakCashFreed * 0.18 * (15 / 365));
  const splitGapDemand15d = Math.ceil(dailySales * 15);
  const splitCoversLead = reorderQty === 0
    ? true
    : (splitTranche1Units >= leadDemand && (currentStock + splitTranche1Units) >= (leadDemand + splitGapDemand15d));
  const splitSummary = reorderQty > 0
    ? `60/40 Split: T1 ${splitTranche1Units.toLocaleString('en-IN')}u (${spFmtInr(splitTranche1Cash)} now) + T2 ${splitTranche2Units.toLocaleString('en-IN')}u (${spFmtInr(splitTranche2Cash)} in 15d) · Frees ${spFmtInr(splitPeakCashFreed)} peak cash · ${splitCoversLead ? 'Covers lead-time demand' : 'Stockout risk on 15d split'}`
    : 'No PO needed (0 units)';

  const unitMargin = spSafeNum('spUnitMargin', 320);
  const airFreightExtra = spSafeNum('spAirFreightExtra', 55);
  const surgeDailySales = dailySales > 0 ? Math.ceil(dailySales * 1.45) : 0;
  const surgeDaysLeft = surgeDailySales > 0 ? currentStock / surgeDailySales : (currentStock > 0 ? 999 : 0);
  const surfaceGapDays = surgeDailySales > 0 ? Math.max(0, leadDays - surgeDaysLeft) : 0;
  const bridgeUnits = surfaceGapDays > 0 ? Math.ceil(surfaceGapDays * surgeDailySales) : 0;
  const lostGrossMargin = Math.round(bridgeUnits * unitMargin);
  const airRushExtraCost = Math.round(bridgeUnits * airFreightExtra);
  const airRushNetSaved = lostGrossMargin - airRushExtraCost;

  let airRushVerdict = 'SURFACE OK';
  let airRushSummary = '';
  if (dailySales <= 0) {
    airRushVerdict = 'SURFACE OK';
    airRushSummary = 'Idle SKU (0 daily sales) — no festive surge bridge needed.';
  } else if (bridgeUnits <= 0) {
    airRushVerdict = 'SURFACE OK';
    airRushSummary = `+45% surge (${surgeDailySales.toLocaleString('en-IN')}u/day) leaves ${surgeDaysLeft.toFixed(1)}d cover vs ${leadDays}d surface lead — zero stockout gap.`;
  } else if (airRushNetSaved > 0) {
    airRushVerdict = 'AIR-RUSH BRIDGE';
    airRushSummary = `+45% surge (${surgeDailySales.toLocaleString('en-IN')}u/day) compresses cover to ${surgeDaysLeft.toFixed(1)}d (${surfaceGapDays.toFixed(1)}d gap, ${bridgeUnits.toLocaleString('en-IN')}u). Air-rush extra ${spFmtInr(airRushExtraCost)} saves ${spFmtInr(airRushNetSaved)} net vs ${spFmtInr(lostGrossMargin)} lost margin.`;
  } else {
    airRushVerdict = 'SURFACE OK';
    airRushSummary = `+45% surge leaves ${surfaceGapDays.toFixed(1)}d gap (${bridgeUnits.toLocaleString('en-IN')}u), but air-rush extra (${spFmtInr(airRushExtraCost)}) exceeds lost margin (${spFmtInr(lostGrossMargin)}) — hold surface PO.`;
  }

  const worstCaseLeadDays = leadDays + delayBufferDays;
  const extraBufferUnits = dailySales > 0 ? Math.ceil(dailySales * delayBufferDays) : 0;
  const bufferCashLocked = Math.round(extraBufferUnits * unitCost);
  const unhedgedStockoutLoss = Math.round(extraBufferUnits * unitMargin);
  const bufferCarryingCost30d = Math.round(bufferCashLocked * (0.18 / 365) * 30);
  const netMarginProtected = unhedgedStockoutLoss - bufferCarryingCost30d;
  const uncoveredSlipDays = Math.max(0, delayBufferDays - safetyDays);
  let leadTimeRiskVerdict = 'IDLE SKU';
  if (dailySales > 0 && delayBufferDays === 0) {
    leadTimeRiskVerdict = 'NO VARIANCE SET';
  } else if (dailySales > 0) {
    leadTimeRiskVerdict = uncoveredSlipDays > 0 ? 'EXPOSED' : 'COVERED';
  }

  const shelfLifeDays = spSafeNum('spShelfLifeDays', 0);
  const receivingCutoffDays = shelfLifeDays > 0
    ? (shelfLifeDays >= 60 ? 30 : Math.floor(shelfLifeDays * 0.25))
    : 0;
  const sellableDays = shelfLifeDays > 0 ? Math.max(0, shelfLifeDays - receivingCutoffDays) : 0;
  const maxSellableUnits = shelfLifeDays > 0 ? Math.floor(dailySales * sellableDays) : 0;
  const projectedBatchUnits = currentStock + reorderQty;
  const expiryAtRiskUnits = shelfLifeDays > 0 ? Math.max(0, projectedBatchUnits - maxSellableUnits) : 0;
  const expiryWriteOffInr = Math.round(expiryAtRiskUnits * unitCost);
  const maxSafePoUnits = shelfLifeDays > 0 ? Math.max(0, maxSellableUnits - currentStock) : reorderQty;
  const moqExpiryRiskUnits = (shelfLifeDays > 0 && moqUnits > 0)
    ? Math.max(0, (currentStock + moqUnits) - maxSellableUnits)
    : 0;
  const moqExpiryWriteOffInr = Math.round(moqExpiryRiskUnits * unitCost);
  let expiryVerdict = 'NON-PERISHABLE';
  if (shelfLifeDays > 0) {
    if (expiryAtRiskUnits > 0) expiryVerdict = 'EXPIRY WRITE-OFF RISK';
    else if (moqExpiryRiskUnits > 0) expiryVerdict = 'PO SAFE · MOQ OVER-EXPOSED';
    else expiryVerdict = 'SHELF-LIFE SAFE';
  }

  return {
    skuName,
    shelfLifeDays,
    receivingCutoffDays,
    sellableDays,
    maxSellableUnits,
    projectedBatchUnits,
    expiryAtRiskUnits,
    expiryWriteOffInr,
    maxSafePoUnits,
    moqExpiryRiskUnits,
    moqExpiryWriteOffInr,
    expiryVerdict,
    delayBufferDays,
    worstCaseLeadDays,
    extraBufferUnits,
    bufferCashLocked,
    unhedgedStockoutLoss,
    bufferCarryingCost30d,
    netMarginProtected,
    uncoveredSlipDays,
    leadTimeRiskVerdict,
    dailySales,
    leadDays,
    safetyDays,
    currentStock,
    unitCost,
    unitMargin,
    airFreightExtra,
    surgeDailySales,
    surgeDaysLeft,
    surfaceGapDays,
    bridgeUnits,
    lostGrossMargin,
    airRushExtraCost,
    airRushNetSaved,
    airRushVerdict,
    airRushSummary,
    moqUnits,
    moqDiscountPct,
    moqTotalCash,
    moqExtraCash,
    moqNetBenefit,
    moqVerdict,
    moqTone,
    leadDemand,
    safetyUnits,
    reorderPoint,
    daysLeft,
    daysUntilReorder,
    orderByDateLabel,
    stockStatus,
    reorderQty,
    poCash,
    capitalTied,
    excessUnits,
    excessCashUnlock,
    deadStockUnits,
    deadStockTrappedCash,
    clearanceCashUnlocked,
    carryingCapitalCost90d,
    carryingWarehouseBurn90d,
    carryingTotal90d,
    deadStockSummary,
    annualTurns,
    turnsBand,
    turnsLabel,
    splitTranche1Units,
    splitTranche2Units,
    splitTranche1Cash,
    splitTranche2Cash,
    splitPeakCashFreed,
    splitOdSaved15d,
    splitCoversLead,
    splitSummary
  };
}

function calcStockPulse() {
  if (!document.getElementById('spDailySales')) return;
  const m = computeStockPulseMetrics();

  const ropEl = document.getElementById('spReorderPoint');
  const daysEl = document.getElementById('spDaysLeft');
  const statusEl = document.getElementById('spStockStatus');
  const qtyEl = document.getElementById('spReorderQty');
  const poEl = document.getElementById('spPoCash');
  const capEl = document.getElementById('spCapitalTied');
  const excessEl = document.getElementById('spExcessCashUnlock');
  const leadDemEl = document.getElementById('spLeadDemand');
  const safeUnitsEl = document.getElementById('spSafetyUnits');
  const orderByEl = document.getElementById('spOrderByDate');
  const turnsEl = document.getElementById('spTurns');
  const moqEl = document.getElementById('spMoqVerdict');
  const noteEl = document.getElementById('spActionNote');

  if (ropEl) ropEl.textContent = m.reorderPoint.toLocaleString('en-IN') + ' units';
  if (daysEl) daysEl.textContent = m.dailySales > 0 ? m.daysLeft.toFixed(1) + ' days' : (m.currentStock > 0 ? '999+ days' : '0.0 days');
  if (statusEl) {
    statusEl.textContent = m.stockStatus;
    statusEl.style.color = m.stockStatus === 'Order Today'
      ? '#b91c1c'
      : (m.stockStatus === 'Order Within 7 Days' ? '#b45309' : '#059669');
  }
  if (qtyEl) qtyEl.textContent = m.reorderQty.toLocaleString('en-IN') + ' units';
  if (poEl) poEl.textContent = spFmtInr(m.poCash);
  if (capEl) capEl.textContent = spFmtInr(m.capitalTied);
  if (excessEl) {
    if (m.daysLeft > 45 && m.excessCashUnlock > 0) {
      excessEl.textContent = spFmtInr(m.excessCashUnlock) + ' (' + m.excessUnits.toLocaleString('en-IN') + ' excess units)';
      excessEl.style.color = '#b45309';
    } else {
      excessEl.textContent = '₹0 (Lean Stock)';
      excessEl.style.color = '#059669';
    }
  }
  if (leadDemEl) leadDemEl.textContent = m.leadDemand.toLocaleString('en-IN') + ' units';
  if (safeUnitsEl) safeUnitsEl.textContent = m.safetyUnits.toLocaleString('en-IN') + ' units';
  if (orderByEl) {
    orderByEl.textContent = m.orderByDateLabel;
    orderByEl.style.color = m.daysUntilReorder <= 0 ? '#b91c1c' : '#0f4c5c';
  }
  if (turnsEl) {
    turnsEl.textContent = m.turnsLabel;
    turnsEl.style.color = m.currentStock <= 0 || m.annualTurns < 4
      ? '#b91c1c'
      : (m.annualTurns <= 12 ? '#059669' : '#0f4c5c');
  }
  if (moqEl) {
    moqEl.textContent = m.moqVerdict;
    moqEl.style.color = m.moqTone === 'good'
      ? '#059669'
      : (m.moqTone === 'warn' ? '#b45309' : '#475569');
  }

  const expiryGuardEl = document.getElementById('spExpiryWriteOffGuard');
  if (expiryGuardEl) {
    if (m.shelfLifeDays <= 0) {
      expiryGuardEl.style.borderColor = '#cbd5e1';
      expiryGuardEl.style.background = '#f8fafc';
      expiryGuardEl.innerHTML = `<strong>Batch Shelf-Life &amp; Expiry Write-Off Guard (NON-PERISHABLE):</strong> Enter remaining shelf life or seasonal window days to check Blinkit/Amazon 30d receiving cutoff &amp; expiry write-off risk.`;
    } else if (m.expiryAtRiskUnits > 0) {
      expiryGuardEl.style.borderColor = '#dc2626';
      expiryGuardEl.style.background = '#fef2f2';
      expiryGuardEl.innerHTML = `<strong>Batch Shelf-Life &amp; Expiry Write-Off Guard (EXPIRY WRITE-OFF RISK):</strong> After a ${escapeHtml(String(m.receivingCutoffDays))}d marketplace receiving cutoff, you have <strong>${escapeHtml(String(m.sellableDays))} sellable days</strong> (max <strong>${escapeHtml(m.maxSellableUnits.toLocaleString('en-IN'))}u</strong>). On-hand + PO (<strong>${escapeHtml(m.projectedBatchUnits.toLocaleString('en-IN'))}u</strong>) leaves <strong>${escapeHtml(m.expiryAtRiskUnits.toLocaleString('en-IN'))}u (${escapeHtml(spFmtInr(m.expiryWriteOffInr))}) at write-off risk</strong> &mdash; cap next PO at <strong>${escapeHtml(m.maxSafePoUnits.toLocaleString('en-IN'))}u</strong>.`;
    } else if (m.moqExpiryRiskUnits > 0) {
      expiryGuardEl.style.borderColor = '#f59e0b';
      expiryGuardEl.style.background = '#fffbeb';
      expiryGuardEl.innerHTML = `<strong>Batch Shelf-Life &amp; Expiry Write-Off Guard (PO SAFE &bull; MOQ OVER-EXPOSED):</strong> Your ${escapeHtml(m.reorderQty.toLocaleString('en-IN'))}u PO clears inside the <strong>${escapeHtml(String(m.sellableDays))}d</strong> sellable window, but ordering the <strong>${escapeHtml(m.moqUnits.toLocaleString('en-IN'))}u MOQ</strong> would expose <strong>${escapeHtml(m.moqExpiryRiskUnits.toLocaleString('en-IN'))}u (${escapeHtml(spFmtInr(m.moqExpiryWriteOffInr))})</strong> past cutoff &mdash; cap PO at <strong>${escapeHtml(m.maxSafePoUnits.toLocaleString('en-IN'))}u</strong>.`;
    } else {
      const clearDays = m.dailySales > 0 ? (m.projectedBatchUnits / m.dailySales).toFixed(1) : '0.0';
      expiryGuardEl.style.borderColor = '#059669';
      expiryGuardEl.style.background = '#ecfdf5';
      expiryGuardEl.innerHTML = `<strong>Batch Shelf-Life &amp; Expiry Write-Off Guard (SHELF-LIFE SAFE):</strong> On-hand + PO (<strong>${escapeHtml(m.projectedBatchUnits.toLocaleString('en-IN'))}u</strong>) clears in <strong>${escapeHtml(clearDays)}d</strong>, safely inside your <strong>${escapeHtml(String(m.sellableDays))}d</strong> sellable window (${escapeHtml(String(m.shelfLifeDays))}d shelf life minus ${escapeHtml(String(m.receivingCutoffDays))}d marketplace cutoff).`;
    }
  }

  const deadGuardEl = document.getElementById('spDeadStockGuard');
  if (deadGuardEl) {
    if (m.deadStockUnits > 0) {
      deadGuardEl.style.borderColor = '#f59e0b';
      deadGuardEl.style.background = '#fffbeb';
      deadGuardEl.innerHTML = `<strong>Dead-Stock Cash Unlock (90d Simulator):</strong> ${escapeHtml(spFmtInr(m.deadStockTrappedCash))} trapped in ${escapeHtml(m.deadStockUnits.toLocaleString('en-IN'))} slow-moving units (&gt;45d cover). A <strong>25% clearance promo unlocks ${escapeHtml(spFmtInr(m.clearanceCashUnlocked))}</strong> immediately vs. <strong>${escapeHtml(spFmtInr(m.carryingTotal90d))}</strong> in 90-day carrying burn (${escapeHtml(spFmtInr(m.carryingCapitalCost90d))} @ 18% p.a. capital + ${escapeHtml(spFmtInr(m.carryingWarehouseBurn90d))} warehouse/shrinkage).`;
    } else {
      deadGuardEl.style.borderColor = '#cbd5e1';
      deadGuardEl.style.background = '#f8fafc';
      deadGuardEl.innerHTML = `<strong>Dead-Stock Cash Unlock (90d Simulator):</strong> Lean stock &mdash; &#8377;0 trapped beyond 45-day cover (${escapeHtml(spFmtInr(m.capitalTied))} on-hand turns in ${escapeHtml(m.dailySales > 0 ? m.daysLeft.toFixed(1) + ' days' : '0.0 days')}). No clearance promo needed.`;
    }
  }

  const splitGuardEl = document.getElementById('spSplitPoGuard');
  if (splitGuardEl) {
    if (m.reorderQty <= 0) {
      splitGuardEl.style.borderColor = '#cbd5e1';
      splitGuardEl.style.background = '#f8fafc';
      splitGuardEl.innerHTML = `<span><strong>Staggered 60/40 PO Cash-Split Guard:</strong> No reorder PO needed right now (&euro;0/&#8377;0 cash outlay).</span>`.replace('&euro;0/', '');
    } else if (m.splitCoversLead) {
      splitGuardEl.style.borderColor = '#059669';
      splitGuardEl.style.background = '#ecfdf5';
      splitGuardEl.innerHTML = `<span><strong>Staggered 60/40 PO Cash-Split Guard (Safe):</strong> Tranche 1 (60% now): <strong>${escapeHtml(m.splitTranche1Units.toLocaleString('en-IN'))}u (${escapeHtml(spFmtInr(m.splitTranche1Cash))})</strong> &bull; Tranche 2 (40% in 15d): <strong>${escapeHtml(m.splitTranche2Units.toLocaleString('en-IN'))}u (${escapeHtml(spFmtInr(m.splitTranche2Cash))})</strong>. Frees <strong>${escapeHtml(spFmtInr(m.splitPeakCashFreed))}</strong> peak working capital (saves ~${escapeHtml(spFmtInr(m.splitOdSaved15d))} OD interest) and <strong>covers lead-time demand (${escapeHtml(m.leadDemand.toLocaleString('en-IN'))}u)</strong> without stockout.</span>`;
    } else {
      splitGuardEl.style.borderColor = '#f59e0b';
      splitGuardEl.style.background = '#fffbeb';
      splitGuardEl.innerHTML = `<span><strong>Staggered 60/40 PO Cash-Split Guard (Stockout Risk):</strong> Tranche 1 (60% now): <strong>${escapeHtml(m.splitTranche1Units.toLocaleString('en-IN'))}u (${escapeHtml(spFmtInr(m.splitTranche1Cash))})</strong> &bull; Tranche 2 (40% in 15d): <strong>${escapeHtml(m.splitTranche2Units.toLocaleString('en-IN'))}u (${escapeHtml(spFmtInr(m.splitTranche2Cash))})</strong>. Frees <strong>${escapeHtml(spFmtInr(m.splitPeakCashFreed))}</strong> peak cash, but T1 + on-hand does <strong>not</strong> safely cover ${escapeHtml(m.leadDays)}d lead + 15d split gap &mdash; fund 100% PO or pull T2 to Day 7.</span>`;
    }
  }

  const airGuardEl = document.getElementById('spStockoutAirGuard');
  if (airGuardEl) {
    if (m.dailySales <= 0) {
      airGuardEl.style.borderColor = '#cbd5e1';
      airGuardEl.style.background = '#f8fafc';
      airGuardEl.innerHTML = `<strong>Festive Surge (+45%) &amp; Air-Freight Rush Guard (${escapeHtml(m.airRushVerdict)}):</strong> ${escapeHtml(m.airRushSummary)}`;
    } else if (m.bridgeUnits <= 0) {
      airGuardEl.style.borderColor = '#059669';
      airGuardEl.style.background = '#ecfdf5';
      airGuardEl.innerHTML = `<strong>Festive Surge (+45%) &amp; Air-Freight Rush Guard (${escapeHtml(m.airRushVerdict)}):</strong> At <strong>${escapeHtml(m.surgeDailySales.toLocaleString('en-IN'))}u/day</strong> (+45% surge), cover drops from ${escapeHtml(m.daysLeft.toFixed(1))}d to <strong>${escapeHtml(m.surgeDaysLeft.toFixed(1))}d</strong> &mdash; still covers your ${escapeHtml(String(m.leadDays))}d surface lead time with <strong>&#8377;0</strong> air-rush needed.`;
    } else if (m.airRushNetSaved > 0) {
      airGuardEl.style.borderColor = '#dc2626';
      airGuardEl.style.background = '#fef2f2';
      airGuardEl.innerHTML = `<strong>Festive Surge (+45%) &amp; Air-Freight Rush Guard (${escapeHtml(m.airRushVerdict)}):</strong> At <strong>${escapeHtml(m.surgeDailySales.toLocaleString('en-IN'))}u/day</strong>, cover compresses to <strong>${escapeHtml(m.surgeDaysLeft.toFixed(1))}d</strong> leaving a <strong>${escapeHtml(m.surfaceGapDays.toFixed(1))}d gap (${escapeHtml(m.bridgeUnits.toLocaleString('en-IN'))}u)</strong> before ${escapeHtml(String(m.leadDays))}d surface arrival. Unhedged stockout loses <strong>${escapeHtml(spFmtInr(m.lostGrossMargin))}</strong> margin vs <strong>${escapeHtml(spFmtInr(m.airRushExtraCost))}</strong> air-rush extra &mdash; air-shipping bridge batch saves <strong>${escapeHtml(spFmtInr(m.airRushNetSaved))}</strong> net.`;
    } else {
      airGuardEl.style.borderColor = '#f59e0b';
      airGuardEl.style.background = '#fffbeb';
      airGuardEl.innerHTML = `<strong>Festive Surge (+45%) &amp; Air-Freight Rush Guard (${escapeHtml(m.airRushVerdict)}):</strong> +45% surge leaves a <strong>${escapeHtml(m.surfaceGapDays.toFixed(1))}d gap (${escapeHtml(m.bridgeUnits.toLocaleString('en-IN'))}u)</strong>, but air-rush extra (<strong>${escapeHtml(spFmtInr(m.airRushExtraCost))}</strong>) exceeds lost margin (<strong>${escapeHtml(spFmtInr(m.lostGrossMargin))}</strong>) &mdash; stick to surface PO.`;
    }
  }

  const leadRiskEl = document.getElementById('spLeadTimeRiskGuard');
  if (leadRiskEl) {
    if (m.dailySales <= 0 || m.delayBufferDays <= 0) {
      leadRiskEl.style.borderColor = '#cbd5e1';
      leadRiskEl.style.background = '#f8fafc';
      leadRiskEl.innerHTML = `<strong>Supplier Lead-Time Variance &amp; Safety-Stock Cash Buffer Guard (${escapeHtml(m.leadTimeRiskVerdict)}):</strong> Enter daily sales and supplier delay buffer days to model worst-case lead-time slip and protected margin.`;
    } else if (m.uncoveredSlipDays > 0) {
      leadRiskEl.style.borderColor = '#f59e0b';
      leadRiskEl.style.background = '#fffbeb';
      leadRiskEl.innerHTML = `<strong>Supplier Lead-Time Variance &amp; Safety-Stock Cash Buffer Guard (EXPOSED &bull; +${escapeHtml(String(m.uncoveredSlipDays))}d Uncovered):</strong> Worst-case <strong>${escapeHtml(String(m.worstCaseLeadDays))}d</strong> lead (${escapeHtml(String(m.leadDays))}d + ${escapeHtml(String(m.delayBufferDays))}d slip) requires <strong>${escapeHtml(m.extraBufferUnits.toLocaleString('en-IN'))} extra buffer units</strong> (<strong>${escapeHtml(spFmtInr(m.bufferCashLocked))}</strong> cash locked, ${escapeHtml(spFmtInr(m.bufferCarryingCost30d))}/30d @ 18% p.a.), protecting <strong>${escapeHtml(spFmtInr(m.netMarginProtected))}</strong> net margin vs an unhedged stockout (${escapeHtml(spFmtInr(m.unhedgedStockoutLoss))} gross margin at risk).`;
    } else {
      leadRiskEl.style.borderColor = '#059669';
      leadRiskEl.style.background = '#ecfdf5';
      leadRiskEl.innerHTML = `<strong>Supplier Lead-Time Variance &amp; Safety-Stock Cash Buffer Guard (COVERED):</strong> Worst-case <strong>${escapeHtml(String(m.worstCaseLeadDays))}d</strong> lead (${escapeHtml(String(m.leadDays))}d + ${escapeHtml(String(m.delayBufferDays))}d slip) is absorbed by your ${escapeHtml(String(m.safetyDays))}d safety stock. Holding <strong>${escapeHtml(m.extraBufferUnits.toLocaleString('en-IN'))} buffer units</strong> (<strong>${escapeHtml(spFmtInr(m.bufferCashLocked))}</strong> cash locked) protects <strong>${escapeHtml(spFmtInr(m.netMarginProtected))}</strong> net margin vs an unhedged stockout.`;
    }
  }

  if (noteEl) {
    if (m.stockStatus === 'Order Today') {
      noteEl.textContent = 'Alert: On-hand stock (' + m.currentStock.toLocaleString('en-IN') + ') is at or below your ' + m.reorderPoint.toLocaleString('en-IN') + '-unit reorder point. Issue a PO for ' + m.reorderQty.toLocaleString('en-IN') + ' units (' + spFmtInr(m.poCash) + ') today.';
    } else if (m.stockStatus === 'Order Within 7 Days') {
      noteEl.textContent = 'Heads up: Stock hits your reorder point within 7 days. Schedule supplier production and reserve ' + spFmtInr(m.poCash) + ' for the next PO.';
    } else {
      noteEl.textContent = 'Healthy buffer: ' + m.daysLeft.toFixed(1) + ' days of cover on hand (' + spFmtInr(m.capitalTied) + ' tied in stock).';
    }
  }
}

function getSavedStockPulseWatchlist() {
  try {
    const raw = localStorage.getItem(SP_SAVED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.slice(0, 8);
    }
  } catch (e) {}
  return [];
}

function renderSavedStockPulseBar() {
  const container = document.getElementById('spSavedList');
  const summaryEl = document.getElementById('spWatchlistSummary');
  if (!container) return;
  const list = getSavedStockPulseWatchlist();
  if (!list.length) {
    container.innerHTML = '<span class="muted" style="font-size:0.76rem;">No SKUs in watchlist yet. Click "+ Save SKU to Watchlist" to track multiple SKUs locally.</span>';
    if (summaryEl) summaryEl.textContent = '';
    return;
  }
  let totalPoCash = 0;
  let urgentCount = 0;
  list.forEach(item => {
    const dSales = Number(item.dailySales) || 0;
    const lDays = Number(item.leadDays) || 0;
    const sDays = Number(item.safetyDays) || 0;
    const cStock = Number(item.currentStock) || 0;
    const uCost = Number(item.unitCost) || 0;
    const rop = Math.ceil(dSales * lDays) + Math.ceil(dSales * sDays);
    const rQty = dSales > 0 ? Math.max(0, Math.ceil((30 * dSales) + (rop - cStock))) : 0;
    totalPoCash += rQty * uCost;
    if ((dSales > 0 && cStock / dSales <= lDays + sDays + 7) || (dSales === 0 && cStock === 0)) {
      urgentCount += 1;
    }
  });
  if (summaryEl) {
    summaryEl.textContent = `Watchlist PO: ${spFmtInr(totalPoCash)} (${list.length} SKU${list.length === 1 ? '' : 's'}, ${urgentCount} urgent)`;
  }
  container.innerHTML = list.map((item, idx) => {
    const safeSku = escapeHtml((item.skuName || 'Saved SKU').slice(0, 32));
    const safeMeta = escapeHtml((item.stockStatus || 'Healthy Stock') + ' • ' + (item.reorderPoint || 0) + 'u ROP');
    return `
      <span class="bf-saved-chip" onclick="loadStockPulseWatchlistItem(${idx})" title="Click to load ${safeSku}">
        <span>${safeSku} &bull; <span class="muted" style="font-weight:400;">${safeMeta}</span></span>
        <button type="button" class="bf-saved-del" onclick="deleteStockPulseWatchlistItem(${idx}, event)" aria-label="Remove ${safeSku}" title="Remove SKU">&times;</button>
      </span>
    `;
  }).join('');
}

function clearStockPulseWatchlist() {
  try {
    localStorage.removeItem(SP_SAVED_KEY);
  } catch (e) {}
  renderSavedStockPulseBar();
  const noteEl = document.getElementById('spActionNote');
  if (noteEl) noteEl.textContent = 'Cleared saved SKU watchlist.';
}

let spDelayStressActive = false;
let spDemandSpikeActive = false;
let spBaseLeadDays = null;
let spBaseDailySales = null;

function stressTestStockPulseDelay(days) {
  const leadEl = document.getElementById('spLeadDays');
  const btn = document.getElementById('spDelayStressBtn');
  const noteEl = document.getElementById('spActionNote');
  if (!leadEl) return;
  const cur = Math.max(0, parseFloat(leadEl.value) || 0);
  const delta = Number(days) || 7;
  if (!spDelayStressActive) {
    spBaseLeadDays = cur;
    leadEl.value = String(Math.min(120, cur + delta));
    spDelayStressActive = true;
    if (btn) btn.textContent = `Reset +${delta}d Delay`;
    calcStockPulse();
    if (noteEl) noteEl.textContent = `Stress-test active: simulated +${delta}-day supplier delay (${spBaseLeadDays}d → ${leadEl.value}d).`;
  } else {
    leadEl.value = String(spBaseLeadDays !== null ? spBaseLeadDays : Math.max(0, cur - delta));
    spBaseLeadDays = null;
    spDelayStressActive = false;
    if (btn) btn.textContent = `+${delta}d Supplier Delay Stress-Test`;
    calcStockPulse();
    if (noteEl) noteEl.textContent = 'Supplier delay stress-test cleared.';
  }
}

function stressTestStockPulseDemand(pct) {
  const salesEl = document.getElementById('spDailySales');
  const btn = document.getElementById('spDemandSpikeBtn');
  const noteEl = document.getElementById('spActionNote');
  if (!salesEl) return;
  const cur = Math.max(0, parseFloat(salesEl.value) || 0);
  const spikePct = Number(pct) || 40;
  if (!spDemandSpikeActive) {
    spBaseDailySales = cur;
    const spiked = cur > 0 ? Math.max(1, Math.round(cur * (1 + spikePct / 100))) : 0;
    salesEl.value = String(spiked);
    spDemandSpikeActive = true;
    if (btn) btn.textContent = `Reset +${spikePct}% Spike`;
    calcStockPulse();
    if (noteEl) noteEl.textContent = `Festive spike active: +${spikePct}% daily demand (${spBaseDailySales} → ${spiked} units/day).`;
  } else {
    salesEl.value = String(spBaseDailySales !== null ? spBaseDailySales : Math.max(0, Math.round(cur / (1 + spikePct / 100))));
    spBaseDailySales = null;
    spDemandSpikeActive = false;
    if (btn) btn.textContent = `+${spikePct}% Festive Demand Spike`;
    calcStockPulse();
    if (noteEl) noteEl.textContent = 'Festive demand spike cleared.';
  }
}

function resetStockPulseSim() {
  const leadEl = document.getElementById('spLeadDays');
  const salesEl = document.getElementById('spDailySales');
  const delayBtn = document.getElementById('spDelayStressBtn');
  const demandBtn = document.getElementById('spDemandSpikeBtn');
  const noteEl = document.getElementById('spActionNote');
  if (spDelayStressActive && leadEl) {
    const curLead = Math.max(0, parseFloat(leadEl.value) || 0);
    leadEl.value = String(spBaseLeadDays !== null ? spBaseLeadDays : Math.max(0, curLead - 7));
  }
  if (spDemandSpikeActive && salesEl) {
    const curSales = Math.max(0, parseFloat(salesEl.value) || 0);
    salesEl.value = String(spBaseDailySales !== null ? spBaseDailySales : Math.max(0, Math.round(curSales / 1.4)));
  }
  spDelayStressActive = false;
  spDemandSpikeActive = false;
  spBaseLeadDays = null;
  spBaseDailySales = null;
  if (delayBtn) delayBtn.textContent = '+7d Supplier Delay Stress-Test';
  if (demandBtn) demandBtn.textContent = '+40% Festive Demand Spike';
  calcStockPulse();
  if (noteEl) noteEl.textContent = 'All simulations reset to baseline.';
}
window.stressTestStockPulseDemand = stressTestStockPulseDemand;
window.resetStockPulseSim = resetStockPulseSim;

function saveStockPulseWatchlist() {
  if (!document.getElementById('spDailySales')) return;
  const m = computeStockPulseMetrics();
  const entry = {
    skuName: m.skuName.slice(0, 48),
    dailySales: m.dailySales,
    leadDays: m.leadDays,
    safetyDays: m.safetyDays,
    delayBufferDays: m.delayBufferDays,
    currentStock: m.currentStock,
    unitCost: m.unitCost,
    moqUnits: m.moqUnits,
    moqDiscountPct: m.moqDiscountPct,
    unitMargin: m.unitMargin,
    airFreightExtra: m.airFreightExtra,
    shelfLifeDays: m.shelfLifeDays,
    reorderPoint: m.reorderPoint,
    stockStatus: m.stockStatus,
    savedAt: Date.now()
  };
  const existing = getSavedStockPulseWatchlist().filter(
    item => (item.skuName || '').toLowerCase() !== entry.skuName.toLowerCase()
  );
  const trimmed = [entry, ...existing].slice(0, 8);
  try {
    localStorage.setItem(SP_SAVED_KEY, JSON.stringify(trimmed));
  } catch (e) {}
  renderSavedStockPulseBar();
}

function loadStockPulseWatchlistItem(idx) {
  const list = getSavedStockPulseWatchlist();
  const item = list[idx];
  if (!item) return;
  document.getElementById('spSkuName').value = item.skuName || '';
  document.getElementById('spDailySales').value = item.dailySales ?? 0;
  document.getElementById('spLeadDays').value = item.leadDays ?? 0;
  document.getElementById('spSafetyDays').value = item.safetyDays ?? 0;
  if (document.getElementById('spDelayBufferDays')) document.getElementById('spDelayBufferDays').value = item.delayBufferDays ?? 5;
  document.getElementById('spCurrentStock').value = item.currentStock ?? 0;
  document.getElementById('spUnitCost').value = item.unitCost ?? 0;
  if (document.getElementById('spMoqUnits')) document.getElementById('spMoqUnits').value = item.moqUnits ?? 0;
  if (document.getElementById('spMoqDiscountPct')) document.getElementById('spMoqDiscountPct').value = item.moqDiscountPct ?? 0;
  if (document.getElementById('spUnitMargin')) document.getElementById('spUnitMargin').value = item.unitMargin ?? 320;
  if (document.getElementById('spAirFreightExtra')) document.getElementById('spAirFreightExtra').value = item.airFreightExtra ?? 55;
  if (document.getElementById('spShelfLifeDays')) document.getElementById('spShelfLifeDays').value = item.shelfLifeDays ?? 180;
  document.querySelectorAll('.sp-preset-btn').forEach(b => b.classList.remove('active'));
  calcStockPulse();
}

function deleteStockPulseWatchlistItem(idx, ev) {
  if (ev) ev.stopPropagation();
  const list = getSavedStockPulseWatchlist();
  list.splice(idx, 1);
  try {
    localStorage.setItem(SP_SAVED_KEY, JSON.stringify(list));
  } catch (e) {}
  renderSavedStockPulseBar();
}

function exportStockPulseCsv() {
  const m = computeStockPulseMetrics();
  let list = getSavedStockPulseWatchlist();
  const rows = [
    ['SKU Name', 'Daily Sales', 'Lead Time (Days)', 'Safety Buffer (Days)', 'Current Stock', 'Unit Cost (INR)', 'Reorder Point (Units)', 'Days Left', 'Status', '30-Day Reorder Qty', 'PO Cash Required (INR)', 'Capital Tied in Stock (INR)', 'Surge +45% Days Left', 'Air-Rush Bridge Units', 'Lost Margin vs Air Extra (INR)', 'Air-Rush Verdict', 'Delay Buffer (Days)', 'Extra Buffer Units', 'Buffer Cash Locked (INR)', 'Net Margin Protected (INR)', 'Shelf Life (Days)', 'Max Safe PO Cap (Units)', 'Expiry Write-Off Risk (INR)'].map(escapeCsvCell).join(',')
  ];

  const items = list.length ? list : [m];
  items.forEach(item => {
    const dSales = Number(item.dailySales) || 0;
    const lDays = Number(item.leadDays) || 0;
    const sDays = Number(item.safetyDays) || 0;
    const cStock = Number(item.currentStock) || 0;
    const uCost = Number(item.unitCost) || 0;
    const rop = Math.ceil(dSales * lDays) + Math.ceil(dSales * sDays);
    const dLeft = dSales > 0 ? (cStock / dSales).toFixed(1) : (cStock > 0 ? '999+' : '0.0');
    let st = 'Healthy Stock';
    if (dSales > 0) {
      if (cStock <= rop) st = 'Order Today';
      else if (cStock / dSales <= lDays + sDays + 7) st = 'Order Within 7 Days';
    } else if (cStock === 0) {
      st = 'Order Today';
    }
    const rQty = dSales > 0 ? Math.max(0, Math.ceil((30 * dSales) + (rop - cStock))) : 0;
    const poCash = rQty * uCost;
    const capTied = cStock * uCost;
    const uMargin = Number(item.unitMargin ?? 320) || 0;
    const airExtra = Number(item.airFreightExtra ?? 55) || 0;
    const surgeSales = dSales > 0 ? Math.ceil(dSales * 1.45) : 0;
    const surgeDLeft = surgeSales > 0 ? (cStock / surgeSales) : (cStock > 0 ? 999 : 0);
    const gapD = surgeSales > 0 ? Math.max(0, lDays - surgeDLeft) : 0;
    const bUnits = gapD > 0 ? Math.ceil(gapD * surgeSales) : 0;
    const lostM = Math.round(bUnits * uMargin);
    const airCost = Math.round(bUnits * airExtra);
    const netSav = lostM - airCost;
    const airVerdict = (dSales > 0 && bUnits > 0 && netSav > 0) ? 'AIR-RUSH BRIDGE' : 'SURFACE OK';
    const dBufDays = Number(item.delayBufferDays ?? 5) || 0;
    const exBufUnits = dSales > 0 ? Math.ceil(dSales * dBufDays) : 0;
    const bufCash = Math.round(exBufUnits * uCost);
    const netProt = Math.round(exBufUnits * uMargin) - Math.round(bufCash * (0.18 / 365) * 30);
    const sLife = Number(item.shelfLifeDays ?? 180) || 0;
    const rCut = sLife > 0 ? (sLife >= 60 ? 30 : Math.floor(sLife * 0.25)) : 0;
    const sWin = sLife > 0 ? Math.max(0, sLife - rCut) : 0;
    const maxSell = sLife > 0 ? Math.floor(dSales * sWin) : 0;
    const expRiskU = sLife > 0 ? Math.max(0, (cStock + rQty) - maxSell) : 0;
    const expRiskInr = Math.round(expRiskU * uCost);
    const maxSafeU = sLife > 0 ? Math.max(0, maxSell - cStock) : rQty;
    rows.push([
      item.skuName || 'SKU', dSales, lDays, sDays, cStock, uCost, rop, dLeft, st, rQty, poCash, capTied,
      surgeSales > 0 ? surgeDLeft.toFixed(1) : (cStock > 0 ? '999+' : '0.0'), bUnits, netSav, airVerdict,
      dBufDays, exBufUnits, bufCash, netProt, sLife, maxSafeU, expRiskInr
    ].map(escapeCsvCell).join(','));
  });

  const csvContent = '\uFEFF' + rows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kitedesk-stockpulse-reorder-plan.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function buildStockPulsePoBriefText(m) {
  return [
    'Purchase Order Brief — ' + m.skuName + ' (StockPulse by KiteDesk)',
    'Current Stock on Hand: ' + m.currentStock.toLocaleString('en-IN') + ' units (' + (m.dailySales > 0 ? m.daysLeft.toFixed(1) + ' days cover' : '0 daily sales') + ')',
    'Reorder Point (ROP): ' + m.reorderPoint.toLocaleString('en-IN') + ' units (' + m.leadDays + 'd lead + ' + m.safetyDays + 'd safety)',
    'Next PO Order-By Date: ' + m.orderByDateLabel,
    'Status: ' + m.stockStatus,
    'Requested 30-Day Order Quantity: ' + m.reorderQty.toLocaleString('en-IN') + ' units',
    'Estimated PO Value @ ' + spFmtInr(m.unitCost) + '/unit: ' + spFmtInr(m.poCash),
    'MOQ Check (' + m.moqUnits + 'u @ ' + m.moqDiscountPct + '% off): ' + m.moqVerdict,
    'Dead-Stock / 90d Clearance Check: ' + m.deadStockSummary,
    'Staggered 60/40 PO Split: ' + m.splitSummary,
    'Festive +45% Surge & Air-Rush Guard: ' + m.airRushVerdict + ' — ' + m.airRushSummary,
    'Lead-Time Variance Guard (+' + m.delayBufferDays + 'd slip -> ' + m.worstCaseLeadDays + 'd worst-case): ' + m.extraBufferUnits.toLocaleString('en-IN') + ' extra buffer units (' + spFmtInr(m.bufferCashLocked) + ' cash locked) protects ' + spFmtInr(m.netMarginProtected) + ' net margin vs unhedged stockout (' + m.leadTimeRiskVerdict + ')',
    'Shelf-Life & Expiry Guard (' + m.shelfLifeDays + 'd shelf / ' + m.sellableDays + 'd sellable): ' + m.expiryVerdict + ' | Max Safe PO Cap: ' + m.maxSafePoUnits.toLocaleString('en-IN') + 'u | Write-Off Exposure: ' + spFmtInr(m.expiryWriteOffInr),
    'Please confirm production slot and dispatch ETA.'
  ].join('\n');
}

function copyStockPulsePoBrief(btn) {
  const m = computeStockPulseMetrics();
  copyWithFallback(buildStockPulsePoBriefText(m), btn);
}

function openStockPulseWhatsAppPo() {
  const m = computeStockPulseMetrics();
  const url = 'https://wa.me/?text=' + encodeURIComponent(buildStockPulsePoBriefText(m));
  window.open(url, '_blank', 'noopener,noreferrer');
}

/* === AdPulse — Meta & Google Ad Spend, MER & Payback Planner === */
const AP_SAVED_KEY = 'kitedesk_adpulse_saved_v1';

function apFmtInr(n) {
  const num = Number.isFinite(n) ? n : 0;
  const abs = Math.round(Math.abs(num)).toLocaleString('en-IN');
  return (num < 0 ? '-₹' : '₹') + abs;
}

function computeAdPulseMetrics() {
  const num = (id, fallback = 0) => {
    const el = document.getElementById(id);
    if (!el) return fallback;
    const v = parseFloat(el.value);
    return Number.isFinite(v) ? v : fallback;
  };
  const nameEl = document.getElementById('apCampaignName');
  const campaignName = ((nameEl && nameEl.value) || 'D2C Ad Campaign').trim();
  const adSpend = Math.max(0, num('apAdSpend', 0));
  const cpc = Math.max(0, num('apCpc', 0));
  const cvr = Math.max(0, Math.min(100, num('apCvr', 0)));
  const aov = Math.max(0, num('apAov', 0));
  const grossMarginPct = Math.max(0, Math.min(100, num('apGrossMargin', 0)));
  const rtoRatePct = Math.max(0, Math.min(100, num('apRtoRate', 0)));
  const repeatMult = Math.max(1, num('apRepeatMult', 1.35));
  const organicRev = Math.max(0, num('apOrganicRev', 120000));
  const agencyRetainer = Math.max(0, num('apAgencyRetainer', 35000));

  const clicks = cpc > 0 ? Math.floor(adSpend / cpc) : 0;
  const estOrders = Math.round(clicks * (cvr / 100));
  const blendedCpa = estOrders > 0 ? adSpend / estOrders : 0;
  const deliveredOrders = estOrders * (1 - rtoRatePct / 100);
  const deliveredRevenue = deliveredOrders * aov;
  const blendedMer = adSpend > 0 ? deliveredRevenue / adSpend : 0;
  const firstOrderContrib = deliveredRevenue * (grossMarginPct / 100);
  const firstOrderNetProfit = firstOrderContrib - adSpend;
  const ltvNetProfit = (firstOrderContrib * repeatMult) - adSpend;
  const breakEvenMer = grossMarginPct > 0 ? 100 / grossMarginPct : 0;
  const breakEvenRoas = (grossMarginPct > 0 && rtoRatePct < 100) ? breakEvenMer / (1 - rtoRatePct / 100) : 0;
  const maxSafeCpa = (1 - rtoRatePct / 100) * aov * (grossMarginPct / 100);
  const killSwitchBudget48h = maxSafeCpa * 2.5;
  const maxSafeCpc = (cvr / 100) * maxSafeCpa;
  const fatigueSafeCpc = maxSafeCpc * 0.80;
  const breakEvenCtrLow = maxSafeCpc > 0 ? (220 / (10 * maxSafeCpc)) : 0;
  const breakEvenCtrHigh = maxSafeCpc > 0 ? (350 / (10 * maxSafeCpc)) : 0;
  const creativeRefreshBudget = adSpend * 0.10;
  const cpcHeadroomPct = maxSafeCpc > 0 ? ((maxSafeCpc - cpc) / maxSafeCpc) * 100 : 0;
  const perOrderContrib = estOrders > 0 ? firstOrderContrib / estOrders : 0;
  const cacHeadroom = perOrderContrib - blendedCpa;
  const requiredRepeatMult = (firstOrderContrib > 0 && adSpend > 0) ? (adSpend / firstOrderContrib) : 0;

  let paybackStatus = 'Negative Unit Economics';
  if (estOrders > 0 && adSpend > 0) {
    if (firstOrderNetProfit >= 0) {
      paybackStatus = 'Profitable Day 1';
    } else if (ltvNetProfit >= 0) {
      paybackStatus = 'Breaks Even via Repeat';
    }
  } else if (adSpend === 0 && estOrders === 0) {
    paybackStatus = 'Negative Unit Economics';
  }

  const surgeCpc = cpc * 1.35;
  const surgeClicks = surgeCpc > 0 ? Math.floor(adSpend / surgeCpc) : 0;
  const surgeOrders = Math.round(surgeClicks * (cvr / 100));
  const surgeDeliveredOrders = surgeOrders * (1 - rtoRatePct / 100);
  const surgeDeliveredRev = surgeDeliveredOrders * aov;
  const surgeBlendedMer = adSpend > 0 ? surgeDeliveredRev / adSpend : 0;
  const surgeFirstOrderContrib = surgeDeliveredRev * (grossMarginPct / 100);
  const surgeFirstOrderNet = surgeFirstOrderContrib - adSpend;
  const surgeLtvNet = (surgeFirstOrderContrib * repeatMult) - adSpend;
  const plannedDailySpend = adSpend / 30;
  const safeDailySpendCeiling = (adSpend > 0 && estOrders > 0)
    ? (surgeFirstOrderNet >= 0
      ? plannedDailySpend
      : (surgeLtvNet >= 0 && surgeCpc > 0 && maxSafeCpc > 0
        ? plannedDailySpend * Math.min(1, maxSafeCpc / surgeCpc)
        : 0))
    : 0;

  const totalStoreRev = deliveredRevenue + organicRev;
  const totalStoreMer = adSpend > 0 ? totalStoreRev / adSpend : 0;
  const paidDependencyPct = totalStoreRev > 0 ? (deliveredRevenue / totalStoreRev) * 100 : (adSpend > 0 ? 100 : 0);
  const organicDropRev = organicRev * 0.85;
  const stressedTotalStoreRev = deliveredRevenue + organicDropRev;
  const stressedTotalStoreMer = adSpend > 0 ? stressedTotalStoreRev / adSpend : 0;
  const organicContrib85 = organicDropRev * (grossMarginPct / 100);
  const paidDeficitRatio = (adSpend > 0 && firstOrderContrib < adSpend) ? ((adSpend - firstOrderContrib) / adSpend) : 0;
  const safeMonthlyAdSpendCap = (adSpend <= 0 || estOrders <= 0)
    ? 0
    : (paidDeficitRatio === 0
      ? adSpend
      : (organicContrib85 > 0 ? Math.min(adSpend, organicContrib85 / paidDeficitRatio) : 0));

  const allInAdSpend = adSpend + agencyRetainer;
  const allInCpa = estOrders > 0 ? (allInAdSpend / estOrders) : 0;
  const allInMer = allInAdSpend > 0 ? (deliveredRevenue / allInAdSpend) : 0;
  const allInFirstOrderProfit = firstOrderContrib - allInAdSpend;
  const allInLtvProfit = (firstOrderContrib * repeatMult) - allInAdSpend;
  let allInPaybackStatus = 'Negative Unit Economics';
  if (estOrders > 0 && allInAdSpend > 0) {
    if (allInFirstOrderProfit >= 0) {
      allInPaybackStatus = 'Profitable Day 1';
    } else if (allInLtvProfit >= 0) {
      allInPaybackStatus = 'Breaks Even via Repeat';
    }
  }
  const retainerPctOfMedia = adSpend > 0 ? (agencyRetainer / adSpend) * 100 : 0;
  const minScaleSpendFor15PctCap = agencyRetainer > 0 ? Math.round(agencyRetainer / 0.15) : 0;

  return {
    campaignName,
    adSpend,
    cpc,
    cvr,
    aov,
    grossMarginPct,
    rtoRatePct,
    repeatMult,
    clicks,
    estOrders,
    blendedCpa,
    deliveredOrders,
    deliveredRevenue,
    blendedMer,
    firstOrderContrib,
    firstOrderNetProfit,
    ltvNetProfit,
    breakEvenMer,
    breakEvenRoas,
    maxSafeCpa,
    killSwitchBudget48h,
    maxSafeCpc,
    fatigueSafeCpc,
    breakEvenCtrLow,
    breakEvenCtrHigh,
    creativeRefreshBudget,
    cpcHeadroomPct,
    perOrderContrib,
    cacHeadroom,
    requiredRepeatMult,
    paybackStatus,
    surgeCpc,
    surgeOrders,
    surgeDeliveredRev,
    surgeBlendedMer,
    surgeFirstOrderNet,
    surgeLtvNet,
    plannedDailySpend,
    safeDailySpendCeiling,
    organicRev,
    totalStoreRev,
    totalStoreMer,
    paidDependencyPct,
    organicDropRev,
    stressedTotalStoreMer,
    agencyRetainer, allInAdSpend, allInCpa, allInMer, allInFirstOrderProfit, allInLtvProfit, allInPaybackStatus, retainerPctOfMedia, minScaleSpendFor15PctCap,
    safeMonthlyAdSpendCap
  };
}

function calcAdPulse() {
  if (!document.getElementById('apAdSpend')) return;
  const m = computeAdPulseMetrics();

  const ordersEl = document.getElementById('apEstOrders');
  const cpaEl = document.getElementById('apBlendedCpa');
  const merEl = document.getElementById('apBlendedMer');
  const statusEl = document.getElementById('apPaybackStatus');
  const firstEl = document.getElementById('apFirstOrderProfit');
  const ltvEl = document.getElementById('apLtvProfit');
  const delRevEl = document.getElementById('apDeliveredRev');
  const contribEl = document.getElementById('apFirstContrib');
  const beMerEl = document.getElementById('apBreakEvenMer');
  const beRoasEl = document.getElementById('apBreakEvenRoas');
  const maxCpcEl = document.getElementById('apMaxSafeCpc');
  const verdictEl = document.getElementById('apPaybackVerdict');

  if (ordersEl) ordersEl.textContent = m.estOrders.toLocaleString('en-IN') + ' orders';
  if (cpaEl) cpaEl.textContent = m.estOrders > 0 ? apFmtInr(m.allInCpa) : '₹0';
  if (merEl) merEl.textContent = m.allInMer.toFixed(2) + '×';
  if (statusEl) {
    statusEl.textContent = m.allInPaybackStatus;
    statusEl.style.color = m.allInPaybackStatus === 'Profitable Day 1'
      ? '#059669'
      : (m.allInPaybackStatus === 'Breaks Even via Repeat' ? '#b45309' : '#b91c1c');
  }
  if (firstEl) {
    firstEl.textContent = apFmtInr(m.allInFirstOrderProfit);
    firstEl.style.color = m.allInFirstOrderProfit >= 0 ? '#059669' : '#b91c1c';
  }
  if (ltvEl) {
    ltvEl.textContent = apFmtInr(m.allInLtvProfit);
    ltvEl.style.color = m.allInLtvProfit >= 0 ? '#059669' : '#b91c1c';
  }
  if (delRevEl) delRevEl.textContent = apFmtInr(m.deliveredRevenue);
  const totalStoreMerEl = document.getElementById('apTotalStoreMer');
  if (totalStoreMerEl) totalStoreMerEl.textContent = m.totalStoreMer.toFixed(2) + '×';
  if (contribEl) contribEl.textContent = apFmtInr(m.firstOrderContrib);
  if (beMerEl) beMerEl.textContent = m.breakEvenMer > 0 ? m.breakEvenMer.toFixed(2) + '×' : '—';
  if (beRoasEl) beRoasEl.textContent = m.breakEvenRoas > 0 ? m.breakEvenRoas.toFixed(2) + '×' : '—';
  if (maxCpcEl) {
    maxCpcEl.textContent = m.maxSafeCpc > 0 ? '₹' + m.maxSafeCpc.toFixed(2) : '₹0.00';
    maxCpcEl.style.color = (m.cpc > 0 && m.cpc <= m.maxSafeCpc) ? '#059669' : '#b91c1c';
  }

  if (verdictEl) {
    if (m.adSpend <= 0 || m.estOrders <= 0) {
      verdictEl.textContent = 'Enter monthly ad budget, CPC, and CVR to check whether Order 1 covers Blended CAC.';
      verdictEl.style.background = '#f8fafc';
      verdictEl.style.borderColor = 'var(--border)';
      verdictEl.style.color = 'var(--ink-secondary, #334155)';
    } else if (m.paybackStatus === 'Profitable Day 1') {
      verdictEl.textContent = 'Order-1 Payback Guardrail PASS: Net contribution (' + apFmtInr(m.perOrderContrib) + '/order after ' + m.rtoRatePct.toFixed(0) + '% RTO) covers Blended CAC (' + apFmtInr(m.blendedCpa) + ') with +' + apFmtInr(m.cacHeadroom) + '/order headroom. Delivered MER ' + m.blendedMer.toFixed(2) + '× clears ' + m.breakEvenMer.toFixed(2) + '× break-even.';
      verdictEl.style.background = '#f0fdf4';
      verdictEl.style.borderColor = '#bbf7d0';
      verdictEl.style.color = '#166534';
    } else if (m.paybackStatus === 'Breaks Even via Repeat') {
      verdictEl.textContent = 'Order-1 Payback Guardrail WARN (Repeat-Dependent): Order 1 contribution (' + apFmtInr(m.perOrderContrib) + '/order) falls ' + apFmtInr(Math.abs(m.cacHeadroom)) + '/order short of CAC (' + apFmtInr(m.blendedCpa) + '). Needs ' + m.requiredRepeatMult.toFixed(2) + '× 90-day repeat to break even; ' + m.repeatMult.toFixed(2) + '× yields ' + apFmtInr(m.ltvNetProfit) + ' cohort profit.';
      verdictEl.style.background = '#fffbeb';
      verdictEl.style.borderColor = '#fde68a';
      verdictEl.style.color = '#92400e';
    } else {
      verdictEl.textContent = 'Order-1 Payback Guardrail FAIL (Stop-Loss): Order 1 loses ' + apFmtInr(Math.abs(m.cacHeadroom)) + '/order and ' + m.repeatMult.toFixed(2) + '× 90-day repeat still loses ' + apFmtInr(Math.abs(m.ltvNetProfit)) + '/mo. Cut CPC below ₹' + m.maxSafeCpc.toFixed(2) + ' or trim RTO before scaling.';
      verdictEl.style.background = '#fef2f2';
      verdictEl.style.borderColor = '#fecaca';
      verdictEl.style.color = '#991b1b';
    }
  }

  const fatigueEl = document.getElementById('apCreativeFatigueGuard');
  if (fatigueEl) {
    if (m.adSpend <= 0 || m.estOrders <= 0 || m.maxSafeCpc <= 0) {
      fatigueEl.textContent = 'Creative Fatigue & Bid-Cap Guard: Enter ad spend, CPC, and CVR to compute your fatigue-safe CPC bid cap and 10% creative refresh budget.';
      fatigueEl.style.background = '#f8fafc';
      fatigueEl.style.borderColor = 'var(--border)';
      fatigueEl.style.color = 'var(--ink-secondary, #334155)';
    } else if (m.cpc <= m.fatigueSafeCpc) {
      fatigueEl.innerHTML = '<strong>Creative Fatigue &amp; Bid-Cap Guard (HEALTHY):</strong> Set hard ad-set CPC bid cap at <strong>' + escapeHtml('₹' + m.fatigueSafeCpc.toFixed(2)) + '</strong> (20% decay buffer below ' + escapeHtml('₹' + m.maxSafeCpc.toFixed(2)) + ' break-even ceiling; ' + escapeHtml(m.cpcHeadroomPct.toFixed(0) + '%') + ' headroom). Earmark <strong>' + escapeHtml(apFmtInr(m.creativeRefreshBudget)) + '/mo</strong> (10% of spend) for fresh hooks.';
      fatigueEl.style.background = '#f0fdf4';
      fatigueEl.style.borderColor = '#bbf7d0';
      fatigueEl.style.color = '#166534';
    } else if (m.cpc <= m.maxSafeCpc) {
      fatigueEl.innerHTML = '<strong>Creative Fatigue &amp; Bid-Cap Guard (THIN BUFFER):</strong> Current CPC (' + escapeHtml('₹' + m.cpc.toFixed(2)) + ') is within ' + escapeHtml(m.cpcHeadroomPct.toFixed(0) + '%') + ' of break-even ceiling (' + escapeHtml('₹' + m.maxSafeCpc.toFixed(2)) + '). A 20% CTR/CVR decay pushes CAC negative—cap bids at <strong>' + escapeHtml('₹' + m.fatigueSafeCpc.toFixed(2)) + '</strong> and deploy <strong>' + escapeHtml(apFmtInr(m.creativeRefreshBudget)) + '/mo</strong> (10%) into new creatives.';
      fatigueEl.style.background = '#fffbeb';
      fatigueEl.style.borderColor = '#fde68a';
      fatigueEl.style.color = '#92400e';
    } else {
      fatigueEl.innerHTML = '<strong>Creative Fatigue &amp; Bid-Cap Guard (OVER CEILING):</strong> Current CPC (' + escapeHtml('₹' + m.cpc.toFixed(2)) + ') already exceeds Day-1 break-even ceiling (' + escapeHtml('₹' + m.maxSafeCpc.toFixed(2)) + '). Enforce bid cap at <strong>' + escapeHtml('₹' + m.fatigueSafeCpc.toFixed(2)) + '</strong>, pause fatigued ad sets, and rotate <strong>' + escapeHtml(apFmtInr(m.creativeRefreshBudget)) + '/mo</strong> (10%) into fresh creatives.';
      fatigueEl.style.background = '#fef2f2';
      fatigueEl.style.borderColor = '#fecaca';
      fatigueEl.style.color = '#991b1b';
    }
  }

  const surgeEl = document.getElementById('apSaleSurgeGuard');
  if (surgeEl) {
    if (m.adSpend <= 0 || m.estOrders <= 0 || m.cpc <= 0) {
      surgeEl.textContent = 'Sale-Event CPM Surge (+35%) & Net-Cash ROAS Floor Guard: Enter ad budget, CPC, and CVR to model festive/payday CPM spikes and your safe daily spend ceiling.';
      surgeEl.style.background = '#f8fafc';
      surgeEl.style.borderColor = 'var(--border)';
      surgeEl.style.color = 'var(--ink-secondary, #334155)';
    } else if (m.surgeFirstOrderNet >= 0) {
      surgeEl.innerHTML = '<strong>Sale-Event CPM Surge (+35%) Guard (RESILIENT):</strong> At +35% CPM (CPC ' + escapeHtml('₹' + m.surgeCpc.toFixed(2)) + '), Blended MER holds at <strong>' + escapeHtml(m.surgeBlendedMer.toFixed(2) + '×') + '</strong> vs ' + escapeHtml(m.breakEvenMer.toFixed(2) + '×') + ' Net-Cash Floor (Platform ROAS Floor: ' + escapeHtml(m.breakEvenRoas.toFixed(2) + '×') + '), keeping Order-1 cash positive at <strong>' + escapeHtml(apFmtInr(m.surgeFirstOrderNet)) + '/mo</strong>. Safe Daily Spend Ceiling: <strong>' + escapeHtml(apFmtInr(m.safeDailySpendCeiling)) + '/day</strong>.';
      surgeEl.style.background = '#f0fdf4';
      surgeEl.style.borderColor = '#bbf7d0';
      surgeEl.style.color = '#166534';
    } else if (m.surgeLtvNet >= 0) {
      surgeEl.innerHTML = '<strong>Sale-Event CPM Surge (+35%) Guard (THROTTLE):</strong> A +35% CPM spike (CPC ' + escapeHtml('₹' + m.surgeCpc.toFixed(2)) + ') drops MER to <strong>' + escapeHtml(m.surgeBlendedMer.toFixed(2) + '×') + '</strong> (below ' + escapeHtml(m.breakEvenMer.toFixed(2) + '×') + ' Net-Cash Floor), creating a <strong>' + escapeHtml(apFmtInr(Math.abs(m.surgeFirstOrderNet))) + '/mo</strong> Order-1 cash deficit. Cap daily spend at <strong>' + escapeHtml(apFmtInr(m.safeDailySpendCeiling)) + '/day</strong> (down from ' + escapeHtml(apFmtInr(m.plannedDailySpend)) + '/day) until repeat cash clears.';
      surgeEl.style.background = '#fffbeb';
      surgeEl.style.borderColor = '#fde68a';
      surgeEl.style.color = '#92400e';
    } else {
      surgeEl.innerHTML = '<strong>Sale-Event CPM Surge (+35%) Guard (PAUSE / CAP BIDS):</strong> At +35% CPM (CPC ' + escapeHtml('₹' + m.surgeCpc.toFixed(2)) + '), MER collapses to <strong>' + escapeHtml(m.surgeBlendedMer.toFixed(2) + '×') + '</strong> (Platform ROAS Floor: ' + escapeHtml(m.breakEvenRoas.toFixed(2) + '×') + '), burning <strong>' + escapeHtml(apFmtInr(Math.abs(m.surgeFirstOrderNet))) + '/mo</strong> on Order 1 and ' + escapeHtml(apFmtInr(Math.abs(m.surgeLtvNet))) + '/mo on 90-day LTV. Safe Daily Spend Ceiling: <strong>₹0/day</strong> until CPC drops below ₹' + escapeHtml(m.maxSafeCpc.toFixed(2)) + '.';
      surgeEl.style.background = '#fef2f2';
      surgeEl.style.borderColor = '#fecaca';
      surgeEl.style.color = '#991b1b';
    }
  }

  const killEl = document.getElementById('apKillSwitchGuard');
  if (killEl) {
    if (m.adSpend <= 0 || m.cvr <= 0 || m.maxSafeCpc <= 0 || m.maxSafeCpa <= 0) {
      killEl.textContent = 'Creative Testing Kill-Switch & Break-Even CTR Guard: Enter ad budget, CVR, AOV, and gross margin to compute your 48-hour kill-switch budget and break-even CTR at ₹220–₹350 CPM.';
      killEl.style.background = '#f8fafc';
      killEl.style.borderColor = 'var(--border)';
      killEl.style.color = 'var(--ink-secondary, #334155)';
    } else {
      const ctrBand = m.breakEvenCtrLow.toFixed(2) + '%–' + m.breakEvenCtrHigh.toFixed(2) + '%';
      const maxCpcStr = '₹' + m.maxSafeCpc.toFixed(2);
      const maxCpaStr = apFmtInr(m.maxSafeCpa);
      const killStr = apFmtInr(m.killSwitchBudget48h);
      if (m.cpc > 0 && m.cpc > m.maxSafeCpc) {
        killEl.innerHTML = '<strong>Creative Testing Kill-Switch &amp; Break-Even CTR Guard (KILL / PAUSE):</strong> Current CPC (' + escapeHtml('₹' + m.cpc.toFixed(2)) + ') exceeds Max Safe CPC (<strong>' + escapeHtml(maxCpcStr) + '</strong> at ' + escapeHtml(m.cvr.toFixed(1) + '%') + ' CVR). Kill any test creative spending <strong>' + escapeHtml(killStr) + '</strong> over 48h (2.5&times; ' + escapeHtml(maxCpaStr) + ' Max Safe CPA) without hitting CPA target; require <strong>' + escapeHtml(ctrBand) + '</strong> CTR at ₹220–₹350 CPM.';
        killEl.style.background = '#fef2f2';
        killEl.style.borderColor = '#fecaca';
        killEl.style.color = '#991b1b';
      } else if (m.breakEvenCtrHigh > 2.5) {
        killEl.innerHTML = '<strong>Creative Testing Kill-Switch &amp; Break-Even CTR Guard (TIGHT CTR BAR):</strong> Max Safe CPC is <strong>' + escapeHtml(maxCpcStr) + '</strong> (at ' + escapeHtml(m.cvr.toFixed(1) + '%') + ' CVR). Cap 48h creative tests at <strong>' + escapeHtml(killStr) + '</strong> (2.5&times; ' + escapeHtml(maxCpaStr) + ' Max Safe CPA); at ₹220–₹350 CPM you need <strong>' + escapeHtml(ctrBand) + '</strong> CTR to break even on Day 1.';
        killEl.style.background = '#fffbeb';
        killEl.style.borderColor = '#fde68a';
        killEl.style.color = '#92400e';
      } else {
        killEl.innerHTML = '<strong>Creative Testing Kill-Switch &amp; Break-Even CTR Guard (GO — 48h Cap ' + escapeHtml(killStr) + '):</strong> Max Safe CPC is <strong>' + escapeHtml(maxCpcStr) + '</strong> at ' + escapeHtml(m.cvr.toFixed(1) + '%') + ' CVR. Kill any test ad spending <strong>' + escapeHtml(killStr) + '</strong> in 48h (2.5&times; ' + escapeHtml(maxCpaStr) + ' Max Safe CPA) above target CPA; Break-Even CTR is <strong>' + escapeHtml(ctrBand) + '</strong> at ₹220–₹350 Indian D2C CPM.';
        killEl.style.background = '#f0fdf4';
        killEl.style.borderColor = '#bbf7d0';
        killEl.style.color = '#166534';
      }
    }
  }

  const gstCashEl = document.getElementById('apGstCashGuard');
  if (gstCashEl) {
    if (m.adSpend <= 0) {
      gstCashEl.textContent = '18% Ad GST & RCM Cashflow Guard: Enter monthly ad spend to model upfront 18% Meta/Google GST card outflow and missing-GSTIN CPA drag.';
      gstCashEl.style.background = '#f8fafc';
      gstCashEl.style.borderColor = 'var(--border)';
      gstCashEl.style.color = 'var(--ink-secondary, #334155)';
    } else {
      const adGst18 = m.adSpend * 0.18;
      const totalCardCash = m.adSpend + adGst18;
      const unrecoveredCpa = m.estOrders > 0 ? (totalCardCash / m.estOrders) : 0;
      gstCashEl.innerHTML = '<strong>18% Ad GST &amp; RCM Cashflow Guard:</strong> Budget <strong>' + escapeHtml(apFmtInr(totalCardCash)) + '/mo</strong> in card/bank cash (' + escapeHtml(apFmtInr(m.adSpend)) + ' ad spend + <strong>' + escapeHtml(apFmtInr(adGst18)) + '</strong> 18% GST). Add your GSTIN in Meta/Google Billing so ITC is claimed in GSTR-3B (or pay 18% RCM cash on foreign-billed accounts) — missing GSTIN inflates true CPA from ' + escapeHtml(apFmtInr(m.blendedCpa)) + ' to <strong>' + escapeHtml(apFmtInr(unrecoveredCpa)) + '/order</strong>.';
      gstCashEl.style.background = '#eff6ff';
      gstCashEl.style.borderColor = '#bfdbfe';
      gstCashEl.style.color = '#1e3a8a';
    }
  }

  const haloEl = document.getElementById('apOrganicHaloGuard');
  if (haloEl) {
    if (m.adSpend <= 0 || m.estOrders <= 0) {
      haloEl.textContent = 'Organic & Repeat Halo MER Guard: Enter monthly ad budget, CPC, CVR, and Organic / Repeat revenue to separate Paid-Only MER from Total Store MER and compute your safe ad-spend cap if organic drops 15%.';
      haloEl.style.background = '#f8fafc';
      haloEl.style.borderColor = 'var(--border)';
      haloEl.style.color = 'var(--ink-secondary, #334155)';
    } else {
      const paidMerStr = m.blendedMer.toFixed(2) + '×';
      const storeMerStr = m.totalStoreMer.toFixed(2) + '×';
      const stressedMerStr = m.stressedTotalStoreMer.toFixed(2) + '×';
      const depStr = m.paidDependencyPct.toFixed(1) + '%';
      const capStr = apFmtInr(m.safeMonthlyAdSpendCap);
      if (m.firstOrderNetProfit >= 0 && m.paidDependencyPct <= 75) {
        haloEl.innerHTML = '<strong>Organic &amp; Repeat Halo MER Guard (BALANCED):</strong> Paid-Only MER is <strong>' + escapeHtml(paidMerStr) + '</strong> vs Total Store MER <strong>' + escapeHtml(storeMerStr) + '</strong> (Paid-Dependency Risk: <strong>' + escapeHtml(depStr) + '</strong>). Order 1 is self-funding; if organic drops 15% (to ' + escapeHtml(apFmtInr(m.organicDropRev)) + ', Store MER ' + escapeHtml(stressedMerStr) + '), Safe Monthly Ad-Spend Cap holds at <strong>' + escapeHtml(capStr) + '</strong>.';
        haloEl.style.background = '#f0fdf4';
        haloEl.style.borderColor = '#bbf7d0';
        haloEl.style.color = '#166534';
      } else if (m.firstOrderNetProfit >= 0) {
        haloEl.innerHTML = '<strong>Organic &amp; Repeat Halo MER Guard (PAID-HEAVY ' + escapeHtml(depStr) + '):</strong> Paid-Only MER is <strong>' + escapeHtml(paidMerStr) + '</strong> vs Total Store MER <strong>' + escapeHtml(storeMerStr) + '</strong>. Paid ads drive <strong>' + escapeHtml(depStr) + '</strong> of revenue; Order 1 covers CAC, so Safe Monthly Ad-Spend Cap holds at <strong>' + escapeHtml(capStr) + '</strong> even on a 15% organic dip (' + escapeHtml(stressedMerStr) + ' Store MER). Build repeat flows to cut paid reliance.';
        haloEl.style.background = '#fffbeb';
        haloEl.style.borderColor = '#fde68a';
        haloEl.style.color = '#92400e';
      } else if (m.safeMonthlyAdSpendCap >= m.adSpend) {
        haloEl.innerHTML = '<strong>Organic &amp; Repeat Halo MER Guard (HALO-SUBSIDIZED):</strong> Total Store MER looks healthy at <strong>' + escapeHtml(storeMerStr) + '</strong>, but Paid-Only MER is <strong>' + escapeHtml(paidMerStr) + '</strong> (Paid-Dependency: <strong>' + escapeHtml(depStr) + '</strong>). Organic profits currently absorb the Order-1 deficit; if organic drops 15% (Store MER ' + escapeHtml(stressedMerStr) + '), Safe Monthly Ad-Spend Cap is <strong>' + escapeHtml(capStr) + '</strong>.';
        haloEl.style.background = '#fffbeb';
        haloEl.style.borderColor = '#fde68a';
        haloEl.style.color = '#92400e';
      } else {
        haloEl.innerHTML = '<strong>Organic &amp; Repeat Halo MER Guard (CAP SPEND AT ' + escapeHtml(capStr) + '):</strong> Total Store MER (' + escapeHtml(storeMerStr) + ') masks a <strong>' + escapeHtml(paidMerStr) + '</strong> Paid-Only MER (Paid-Dependency: <strong>' + escapeHtml(depStr) + '</strong>). If organic drops 15% (to ' + escapeHtml(apFmtInr(m.organicDropRev)) + '), store cash turns negative above <strong>' + escapeHtml(capStr) + '/mo</strong> ad spend.';
        haloEl.style.background = '#fef2f2';
        haloEl.style.borderColor = '#fecaca';
        haloEl.style.color = '#991b1b';
      }
    }
  }
  const agEl = document.getElementById('apAgencyBlendedGuard');
  if (agEl) {
    if (m.agencyRetainer <= 0 || m.adSpend <= 0) {
      agEl.textContent = 'Agency Retainer & All-In MER Guard: Add your monthly agency or UGC creative retainer (₹/mo) to see true All-In CPA, All-In MER, and the minimum ad scale needed to keep retainer fees under 15%.';
      agEl.style.background = '#f8fafc';
      agEl.style.borderColor = 'var(--border)';
      agEl.style.color = 'var(--ink-secondary, #334155)';
    } else {
      const ok = m.retainerPctOfMedia <= 15 && m.allInFirstOrderProfit >= 0;
      agEl.innerHTML = '<strong>Agency Retainer &amp; All-In MER Guard (' + escapeHtml(m.retainerPctOfMedia.toFixed(1) + '% OVERHEAD') + '):</strong> Adding ' + escapeHtml(apFmtInr(m.agencyRetainer)) + '/mo retainer lifts true CPA from ' + escapeHtml(apFmtInr(m.blendedCpa)) + ' to <strong>' + escapeHtml(apFmtInr(m.allInCpa)) + '</strong> and drops MER from ' + escapeHtml(m.blendedMer.toFixed(2) + '×') + ' to <strong>' + escapeHtml(m.allInMer.toFixed(2) + '×') + '</strong> (All-In Day-1 Net: <strong>' + escapeHtml(apFmtInr(m.allInFirstOrderProfit)) + '/mo</strong>). Scale media spend to <strong>' + escapeHtml(apFmtInr(m.minScaleSpendFor15PctCap)) + '+/mo</strong> to cap retainer overhead at 15%.';
      agEl.style.background = ok ? '#f0fdf4' : (m.allInFirstOrderProfit >= 0 ? '#fffbeb' : '#fef2f2');
      agEl.style.borderColor = ok ? '#bbf7d0' : (m.allInFirstOrderProfit >= 0 ? '#fde68a' : '#fecaca');
      agEl.style.color = ok ? '#166534' : (m.allInFirstOrderProfit >= 0 ? '#92400e' : '#991b1b');
    }
  }
}

function getSavedAdPulseCampaigns() {
  try {
    const raw = localStorage.getItem(AP_SAVED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.slice(0, 8);
    }
  } catch (e) {}
  return [];
}

function renderSavedAdPulseBar() {
  const container = document.getElementById('apSavedList');
  const clearBtn = document.getElementById('apClearSavedBtn');
  if (!container) return;
  const list = getSavedAdPulseCampaigns();
  if (clearBtn) clearBtn.style.display = list.length ? 'inline-flex' : 'none';
  if (!list.length) {
    container.innerHTML = '<span class="muted" style="font-size:0.8rem;">No saved campaigns yet.</span>';
    return;
  }
  container.innerHTML = list.map((item, idx) => {
    const label = escapeHtml((item.campaignName || 'Campaign').slice(0, 26));
    const badge = item.paybackStatus === 'Profitable Day 1' ? 'Day 1 +' : (item.paybackStatus === 'Breaks Even via Repeat' ? 'Repeat BE' : 'Loss');
    return '<span class="bf-saved-chip">' +
      '<button type="button" class="bf-saved-load" onclick="loadAdPulseCampaign(' + idx + ')">' + label + ' (' + escapeHtml(badge) + ')</button>' +
      '<button type="button" class="bf-saved-del" aria-label="Remove saved campaign" onclick="deleteAdPulseCampaign(' + idx + ', event)">&times;</button>' +
      '</span>';
  }).join('');
}

function saveAdPulseCampaign() {
  const m = computeAdPulseMetrics();
  const list = getSavedAdPulseCampaigns();
  const existingIdx = list.findIndex(x => (x.campaignName || '').toLowerCase() === m.campaignName.toLowerCase());
  const entry = {
    campaignName: m.campaignName,
    adSpend: m.adSpend,
    cpc: m.cpc,
    cvr: m.cvr,
    aov: m.aov,
    grossMargin: m.grossMarginPct,
    rtoRate: m.rtoRatePct,
    repeatMult: m.repeatMult,
    organicRev: m.organicRev,
    agencyRetainer: m.agencyRetainer,
    paybackStatus: m.paybackStatus,
    maxSafeCpa: Math.round(m.maxSafeCpa),
    killSwitchBudget48h: Math.round(m.killSwitchBudget48h),
    breakEvenCtrLow: Number(m.breakEvenCtrLow.toFixed(2)),
    breakEvenCtrHigh: Number(m.breakEvenCtrHigh.toFixed(2)),
    surgeBlendedMer: Number(m.surgeBlendedMer.toFixed(2)),
    safeDailySpendCeiling: Math.round(m.safeDailySpendCeiling),
    savedAt: Date.now()
  };
  if (existingIdx >= 0) list.splice(existingIdx, 1);
  list.unshift(entry);
  try {
    localStorage.setItem(AP_SAVED_KEY, JSON.stringify(list.slice(0, 8)));
  } catch (e) {}
  renderSavedAdPulseBar();
}

function loadAdPulseCampaign(idx) {
  const list = getSavedAdPulseCampaigns();
  const item = list[idx];
  if (!item) return;
  clearAdPulseScaleState();
  const setVal = (id, v) => { const el = document.getElementById(id); if (el && v !== undefined) el.value = v; };
  setVal('apCampaignName', item.campaignName);
  setVal('apAdSpend', item.adSpend);
  setVal('apCpc', item.cpc);
  setVal('apCvr', item.cvr);
  setVal('apAov', item.aov);
  setVal('apGrossMargin', item.grossMargin);
  setVal('apRtoRate', item.rtoRate);
  setVal('apRepeatMult', item.repeatMult);
  setVal('apOrganicRev', item.organicRev !== undefined ? item.organicRev : 120000);
  setVal('apAgencyRetainer', item.agencyRetainer !== undefined ? item.agencyRetainer : 35000);
  document.querySelectorAll('.ap-preset-btn').forEach(b => b.classList.remove('active'));
  calcAdPulse();
}

function deleteAdPulseCampaign(idx, ev) {
  if (ev) ev.stopPropagation();
  const list = getSavedAdPulseCampaigns();
  list.splice(idx, 1);
  try {
    localStorage.setItem(AP_SAVED_KEY, JSON.stringify(list));
  } catch (e) {}
  renderSavedAdPulseBar();
}

function clearAdPulseSavedCampaigns() {
  try {
    localStorage.removeItem(AP_SAVED_KEY);
  } catch (e) {}
  renderSavedAdPulseBar();
}

function exportAdPulseCsv() {
  const saved = getSavedAdPulseCampaigns();
  const m = computeAdPulseMetrics();
  const items = saved.length ? saved : [{
    campaignName: m.campaignName,
    adSpend: m.adSpend,
    cpc: m.cpc,
    cvr: m.cvr,
    aov: m.aov,
    grossMargin: m.grossMarginPct,
    rtoRate: m.rtoRatePct,
    repeatMult: m.repeatMult,
    organicRev: m.organicRev
  }];

  const headers = [
    'Campaign Name', 'Monthly Ad Budget (INR)', 'Blended CPC (INR)', 'CVR (%)',
    'AOV (INR)', 'Gross Margin (%)', 'RTO Rate (%)', '90-Day Repeat Multiplier',
    'Estimated Monthly Orders', 'Blended CPA (INR)', 'Blended ROAS / MER',
    'First-Order Net Ad Profit (INR)', '90-Day LTV Profit (INR)', 'Payback Status',
    '+35% CPM Surge MER', 'Surge Order-1 Cash Net (INR)', 'Net-Cash ROAS Floor', 'Safe Daily Spend Ceiling (INR)',
    'Max Safe CPA (INR)', '48h Kill-Switch Budget 2.5x CPA (INR)', 'Break-Even CTR @ 220-350 CPM (%)',
    'Organic / Repeat Rev (INR)', 'Total Store MER', 'Paid-Dependency Risk (%)', 'Safe Monthly Ad-Spend Cap -15% Org (INR)'
  ];
  const rows = [headers.map(escapeCsvCell).join(',')];

  items.forEach(item => {
    const spend = Math.max(0, parseFloat(item.adSpend) || 0);
    const cpc = Math.max(0, parseFloat(item.cpc) || 0);
    const cvr = Math.max(0, Math.min(100, parseFloat(item.cvr) || 0));
    const aov = Math.max(0, parseFloat(item.aov) || 0);
    const gm = Math.max(0, Math.min(100, parseFloat(item.grossMargin) || 0));
    const rto = Math.max(0, Math.min(100, parseFloat(item.rtoRate) || 0));
    const rep = Math.max(1, parseFloat(item.repeatMult) || 1);

    const clicks = cpc > 0 ? Math.floor(spend / cpc) : 0;
    const orders = Math.round(clicks * (cvr / 100));
    const cpa = orders > 0 ? Math.round(spend / orders) : 0;
    const delRev = orders * (1 - rto / 100) * aov;
    const mer = spend > 0 ? (delRev / spend).toFixed(2) : '0.00';
    const contrib = delRev * (gm / 100);
    const firstNet = Math.round(contrib - spend);
    const ltvNet = Math.round((contrib * rep) - spend);
    let status = 'Negative Unit Economics';
    if (orders > 0 && spend > 0) {
      if (firstNet >= 0) status = 'Profitable Day 1';
      else if (ltvNet >= 0) status = 'Breaks Even via Repeat';
    }
    const beMer = gm > 0 ? 100 / gm : 0;
    const beRoas = (gm > 0 && rto < 100) ? beMer / (1 - rto / 100) : 0;
    const maxCpa = (1 - rto / 100) * aov * (gm / 100);
    const kill48h = Math.round(maxCpa * 2.5);
    const maxCpc = (cvr / 100) * maxCpa;
    const ctrLow = maxCpc > 0 ? (220 / (10 * maxCpc)).toFixed(2) : '0.00';
    const ctrHigh = maxCpc > 0 ? (350 / (10 * maxCpc)).toFixed(2) : '0.00';
    const sCpc = cpc * 1.35;
    const sOrders = sCpc > 0 ? Math.round(Math.floor(spend / sCpc) * (cvr / 100)) : 0;
    const sDelRev = sOrders * (1 - rto / 100) * aov;
    const sMer = spend > 0 ? (sDelRev / spend).toFixed(2) : '0.00';
    const sContrib = sDelRev * (gm / 100);
    const sFirstNet = Math.round(sContrib - spend);
    const sLtvNet = Math.round((sContrib * rep) - spend);
    const safeDaily = (spend > 0 && orders > 0) ? (sFirstNet >= 0 ? Math.round(spend / 30) : (sLtvNet >= 0 && sCpc > 0 && maxCpc > 0 ? Math.round((spend / 30) * Math.min(1, maxCpc / sCpc)) : 0)) : 0;
    const orgRev = Math.max(0, parseFloat(item.organicRev !== undefined ? item.organicRev : 120000) || 0);
    const totStoreRev = delRev + orgRev;
    const totStoreMer = spend > 0 ? (totStoreRev / spend).toFixed(2) : '0.00';
    const paidDep = totStoreRev > 0 ? ((delRev / totStoreRev) * 100).toFixed(1) : (spend > 0 ? '100.0' : '0.0');
    const orgContrib85 = orgRev * 0.85 * (gm / 100);
    const defRatio = (spend > 0 && contrib < spend) ? ((spend - contrib) / spend) : 0;
    const safeCap = (spend <= 0 || orders <= 0) ? 0 : (defRatio === 0 ? Math.round(spend) : (orgContrib85 > 0 ? Math.round(Math.min(spend, orgContrib85 / defRatio)) : 0));
    rows.push([
      item.campaignName || 'Campaign', spend, cpc, cvr, aov, gm, rto, rep,
      orders, cpa, mer + 'x', firstNet, ltvNet, status,
      sMer + 'x', sFirstNet, beRoas.toFixed(2) + 'x', safeDaily,
      Math.round(maxCpa), kill48h, ctrLow + '%-' + ctrHigh + '%',
      Math.round(orgRev), totStoreMer + 'x', paidDep + '%', safeCap
    ].map(escapeCsvCell).join(','));
  });

  const csvContent = '\uFEFF' + rows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kitedesk-adpulse-plan.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function buildAdPulseBriefText(m) {
  return [
    'Media Buyer Brief — ' + m.campaignName + ' (AdPulse by KiteDesk)',
    'Monthly Ad Budget: ' + apFmtInr(m.adSpend) + ' | Target CPC: ₹' + m.cpc.toFixed(2) + ' | CVR: ' + m.cvr.toFixed(1) + '%',
    'Estimated Monthly Orders: ' + m.estOrders.toLocaleString('en-IN') + ' | Max Target CPA: ' + apFmtInr(m.blendedCpa),
    'Delivered MER (Net of ' + m.rtoRatePct.toFixed(0) + '% RTO): ' + m.blendedMer.toFixed(2) + 'x (Break-Even MER: ' + m.breakEvenMer.toFixed(2) + 'x | Platform ROAS Guardrail: ' + m.breakEvenRoas.toFixed(2) + 'x)',
    'Max Safe CPC (Day-1 Break-Even): ₹' + m.maxSafeCpc.toFixed(2) + ' | Fatigue-Safe Bid Cap (-20% CVR buffer): ₹' + m.fatigueSafeCpc.toFixed(2),
    'Monthly Creative Refresh Budget (10% of Spend): ' + apFmtInr(m.creativeRefreshBudget),
    'First-Order Net Ad Profit: ' + apFmtInr(m.firstOrderNetProfit),
    '90-Day LTV Profit (' + m.repeatMult.toFixed(2) + 'x Repeat): ' + apFmtInr(m.ltvNetProfit),
    'Payback Status: ' + m.paybackStatus + ' (Order-1 Contrib: ' + apFmtInr(m.perOrderContrib) + '/order vs CAC ' + apFmtInr(m.blendedCpa) + '; Break-Even Repeat: ' + m.requiredRepeatMult.toFixed(2) + 'x)',
    '+35% Sale-Event CPM Surge: Surge MER ' + m.surgeBlendedMer.toFixed(2) + 'x | Order-1 Cash Net ' + apFmtInr(m.surgeFirstOrderNet) + ' | Net-Cash ROAS Floor ' + m.breakEvenRoas.toFixed(2) + 'x | Safe Daily Spend Ceiling ' + apFmtInr(m.safeDailySpendCeiling) + '/day',
    '48h Creative Kill-Switch Guard: Max Safe CPA ' + apFmtInr(m.maxSafeCpa) + ' | 48h Kill-Switch Budget (2.5x CPA) ' + apFmtInr(m.killSwitchBudget48h) + ' | Break-Even CTR @ ₹220-₹350 CPM: ' + m.breakEvenCtrLow.toFixed(2) + '%-' + m.breakEvenCtrHigh.toFixed(2) + '%',
    'Organic Halo Guard: Organic/Repeat ' + apFmtInr(m.organicRev) + '/mo | Total Store MER ' + m.totalStoreMer.toFixed(2) + 'x vs Paid-Only MER ' + m.blendedMer.toFixed(2) + 'x | Paid-Dependency ' + m.paidDependencyPct.toFixed(1) + '% | Safe Spend Cap (-15% Organic): ' + apFmtInr(m.safeMonthlyAdSpendCap) + '/mo'
  ].join('\n');
}

function copyAdPulseBrief(btn) {
  const m = computeAdPulseMetrics();
  copyWithFallback(buildAdPulseBriefText(m), btn);
}

function openAdPulseWhatsAppBrief() {
  const m = computeAdPulseMetrics();
  const url = 'https://wa.me/?text=' + encodeURIComponent(buildAdPulseBriefText(m));
  window.open(url, '_blank', 'noopener,noreferrer');
}

let apScaleBaseline = null;

function clearAdPulseScaleState() {
  apScaleBaseline = null;
  const resetBtn = document.getElementById('apResetScaleBtn');
  const deltaEl = document.getElementById('apScaleDelta');
  if (resetBtn) resetBtn.style.display = 'none';
  if (deltaEl) {
    deltaEl.style.display = 'none';
    deltaEl.textContent = '';
  }
}

function ensureAdPulseBaseline() {
  if (!apScaleBaseline) {
    const base = computeAdPulseMetrics();
    apScaleBaseline = {
      adSpend: base.adSpend,
      cpc: base.cpc,
      estOrders: base.estOrders,
      firstOrderNetProfit: base.firstOrderNetProfit,
      ltvNetProfit: base.ltvNetProfit
    };
  }
}

function scaleAdPulseBudget(pct) {
  const spendEl = document.getElementById('apAdSpend');
  if (!spendEl) return;
  const stepPct = Number.isFinite(pct) ? pct : 25;
  ensureAdPulseBaseline();
  const baseSpend = apScaleBaseline.adSpend;
  const scaledSpend = baseSpend > 0 ? Math.round((baseSpend * (1 + stepPct / 100)) / 100) * 100 : 0;
  spendEl.value = scaledSpend;
  calcAdPulse();
  const after = computeAdPulseMetrics();
  const profitDiff = after.firstOrderNetProfit - apScaleBaseline.firstOrderNetProfit;
  const diffPrefix = profitDiff >= 0 ? '+' : '';
  const resetBtn = document.getElementById('apResetScaleBtn');
  const deltaEl = document.getElementById('apScaleDelta');
  if (resetBtn) resetBtn.style.display = 'inline-flex';
  if (deltaEl) {
    deltaEl.style.display = 'block';
    deltaEl.textContent =
      'Scale Sim (+' + stepPct + '%): Budget ' + apFmtInr(apScaleBaseline.adSpend) + ' -> ' + apFmtInr(after.adSpend) +
      ' | Orders ' + apScaleBaseline.estOrders.toLocaleString('en-IN') + ' -> ' + after.estOrders.toLocaleString('en-IN') +
      ' | Day-1 Net Profit ' + apFmtInr(apScaleBaseline.firstOrderNetProfit) + ' -> ' + apFmtInr(after.firstOrderNetProfit) +
      ' (' + diffPrefix + apFmtInr(profitDiff) + ')';
  }
}

function stressTestAdPulseCpc(pct) {
  const cpcEl = document.getElementById('apCpc');
  if (!cpcEl) return;
  const stepPct = Number.isFinite(pct) ? pct : 20;
  ensureAdPulseBaseline();
  const baseCpc = apScaleBaseline.cpc;
  const stressedCpc = baseCpc > 0 ? Number((baseCpc * (1 + stepPct / 100)).toFixed(2)) : 0;
  cpcEl.value = stressedCpc;
  calcAdPulse();
  const after = computeAdPulseMetrics();
  const profitDiff = after.firstOrderNetProfit - apScaleBaseline.firstOrderNetProfit;
  const diffPrefix = profitDiff >= 0 ? '+' : '';
  const resetBtn = document.getElementById('apResetScaleBtn');
  const deltaEl = document.getElementById('apScaleDelta');
  if (resetBtn) resetBtn.style.display = 'inline-flex';
  if (deltaEl) {
    deltaEl.style.display = 'block';
    deltaEl.textContent =
      'CPC Fatigue (+' + stepPct + '%): CPC ₹' + apScaleBaseline.cpc.toFixed(2) + ' -> ₹' + after.cpc.toFixed(2) +
      ' | Orders ' + apScaleBaseline.estOrders.toLocaleString('en-IN') + ' -> ' + after.estOrders.toLocaleString('en-IN') +
      ' | Day-1 Net Profit ' + apFmtInr(apScaleBaseline.firstOrderNetProfit) + ' -> ' + apFmtInr(after.firstOrderNetProfit) +
      ' (' + diffPrefix + apFmtInr(profitDiff) + ')';
  }
}

function resetAdPulseScale() {
  const spendEl = document.getElementById('apAdSpend');
  const cpcEl = document.getElementById('apCpc');
  if (apScaleBaseline) {
    if (spendEl) spendEl.value = apScaleBaseline.adSpend;
    if (cpcEl) cpcEl.value = apScaleBaseline.cpc;
  }
  clearAdPulseScaleState();
  calcAdPulse();
}

/* === ShipPulse — Volumetric Weight, Shipping Slab & COD RTO Calculator === */
const SHP_SAVED_KEY = 'shp_saved_boxes';

function shpFmtInr(n) {
  const num = Number.isFinite(n) ? n : 0;
  const sign = num < 0 ? '-' : '';
  return sign + '₹' + Math.abs(Math.round(num)).toLocaleString('en-IN');
}

function computeShipPulseMetrics() {
  const gVal = (id, def) => {
    const el = document.getElementById(id);
    if (!el) return def;
    const v = parseFloat(el.value);
    return Number.isFinite(v) ? v : def;
  };
  const nameEl = document.getElementById('shpName');
  const name = (nameEl && nameEl.value ? nameEl.value : 'Custom Box').trim();
  const length = Math.max(0, gVal('shpLength', 32));
  const width = Math.max(0, gVal('shpWidth', 24));
  const height = Math.max(0, gVal('shpHeight', 4));
  const deadWeight = Math.max(0, gVal('shpDeadWeight', 0.38));
  const divisor = Math.max(1, gVal('shpDivisor', 5000));
  const baseRate = Math.max(0, gVal('shpBaseRate', 58));
  const addonRate = Math.max(0, gVal('shpAddonRate', 42));
  const codShare = Math.max(0, Math.min(100, gVal('shpCodShare', 65)));
  const codFee = Math.max(0, gVal('shpCodFee', 35));
  const rtoRate = Math.max(0, Math.min(100, gVal('shpRtoRate', 18)));
  const orders = Math.max(0, Math.round(gVal('shpOrders', 600)));
  const tokenDeposit = Math.max(0, gVal('shpTokenDeposit', 99));
  const tokenRtoDrop = Math.max(0, Math.min(90, gVal('shpTokenRtoDrop', 45)));
  const weightDisputePct = Math.max(0, Math.min(100, gVal('shpWeightDisputePct', 6)));
  const disputeSurcharge = Math.max(0, gVal('shpDisputeSurcharge', 42));
  const ndrRecoveryPct = Math.max(0, Math.min(90, gVal('shpNdrRecoveryPct', 32)));
  const airExtra = Math.max(0, gVal('shpAirExtra', 28));
  const airRtoDropPct = Math.max(0, Math.min(80, gVal('shpAirRtoDropPct', 22)));
  const zoneSharePct = Math.max(0, Math.min(100, gVal('shpZoneSharePct', 55)));
  const zoneDiff = Math.max(0, gVal('shpZoneDiff', 26));
  const splitFixedCost = Math.max(0, gVal('shpSplitFixedCost', 9500));
  const odaSharePct = Math.max(0, Math.min(100, gVal('shpOdaSharePct', 8)));
  const odaFee = Math.max(0, gVal('shpOdaFee', 220));

  const volWeight = (length * width * height) / divisor;
  const chargeableWeight = Math.max(deadWeight, volWeight);
  const chargeableGrams = Math.ceil(chargeableWeight * 1000);
  const slabCount = chargeableWeight > 0 ? Math.max(1, Math.ceil(chargeableGrams / 500)) : 0;
  const slabGrams = slabCount * 500;
  const forwardCost = chargeableWeight > 0 ? baseRate + (slabCount - 1) * addonRate : 0;

  const blendedCodFee = (codShare / 100) * codFee;
  const rtoReverseDrag = (rtoRate / 100) * forwardCost;
  const blendedLogistics = forwardCost + blendedCodFee + rtoReverseDrag;
  const monthlySpend = blendedLogistics * orders;

  const trimmedHeight = height > 1 ? height - 1 : height;
  const trimmedVolWeight = (length * width * trimmedHeight) / divisor;
  const trimmedChargeable = Math.max(deadWeight, trimmedVolWeight);
  const trimmedSlabCount = trimmedChargeable > 0 ? Math.max(1, Math.ceil(Math.ceil(trimmedChargeable * 1000) / 500)) : 0;
  const trimmedForwardCost = trimmedChargeable > 0 ? baseRate + (trimmedSlabCount - 1) * addonRate : 0;
  const trimmedBlended = trimmedForwardCost + blendedCodFee + (rtoRate / 100) * trimmedForwardCost;
  const heightTrimAnnualSavings = Math.max(0, (blendedLogistics - trimmedBlended) * orders * 12);

  const isVolOvercharge = volWeight > deadWeight + 0.001;
  const slabStatus = isVolOvercharge ? 'Volumetric Overcharge' : 'Dead-Weight Optimal';

  const gramsToNextSlab = chargeableGrams > 0 ? Math.max(0, slabGrams - chargeableGrams) : 500;
  const gramsOverPrevSlab = slabCount > 1 ? Math.max(0, chargeableGrams - ((slabCount - 1) * 500)) : 0;
  const monthlySlabStepDelta = addonRate * (1 + rtoRate / 100) * orders;

  const codOrders = Math.round(orders * (codShare / 100));
  const codRtoDragPerCodOrder = (rtoRate / 100) * forwardCost;
  const codRtoPerCodOrder = codFee + codRtoDragPerCodOrder;
  const breakEvenPrepaidDiscount = Math.round(codRtoPerCodOrder);
  const gatedCodOrders = Math.round(codOrders * 0.25);
  const perGatedRecovery = codFee + codRtoDragPerCodOrder * 0.75;
  const monthlyCodGuardSavings = Math.round(gatedCodOrders * perGatedRecovery);

  const partialCodNewRtoRate = rtoRate * (1 - tokenRtoDrop / 100);
  const fullCodRtoOrders = codOrders * (rtoRate / 100);
  const partialCodRtoOrders = codOrders * (partialCodNewRtoRate / 100);
  const partialCodRtoAvoided = Math.max(0, fullCodRtoOrders - partialCodRtoOrders);
  const partialCodReverseSaved = partialCodRtoAvoided * forwardCost;
  const partialCodTokenOffset = partialCodRtoOrders * Math.min(tokenDeposit, forwardCost * 2);
  const monthlyPartialCodRecovery = tokenDeposit > 0 ? Math.round(partialCodReverseSaved + partialCodTokenOffset) : 0;
  const annualPartialCodRecovery = monthlyPartialCodRecovery * 12;

  const disputeOrders = orders * (weightDisputePct / 100);
  const monthlyDisputeLeakage = Math.round(disputeOrders * disputeSurcharge);
  const grossRtoOrders = orders * (rtoRate / 100);
  const ndrOrdersSaved = grossRtoOrders * (ndrRecoveryPct / 100);
  const ndrReverseFreightSaved = ndrOrdersSaved * forwardCost;
  const netDeliveredOrders = Math.max(0, orders - (grossRtoOrders - ndrOrdersSaved));
  const netMonthlyFreight = Math.max(0, monthlySpend + monthlyDisputeLeakage - ndrReverseFreightSaved);
  const netTrueFreightPerDelivered = netDeliveredOrders > 0 ? netMonthlyFreight / netDeliveredOrders : 0;

  const surfaceDeliveredRate = Math.max(0.01, 1 - rtoRate / 100);
  const surfaceDeliveredOrders = orders * surfaceDeliveredRate;
  const surfaceNetPerDelivered = surfaceDeliveredOrders > 0 ? monthlySpend / surfaceDeliveredOrders : 0;

  const airForwardCost = chargeableWeight > 0 ? forwardCost + airExtra : 0;
  const airRtoRate = rtoRate * (1 - airRtoDropPct / 100);
  const airRtoReverseDrag = (airRtoRate / 100) * airForwardCost;
  const airBlendedLogistics = airForwardCost + blendedCodFee + airRtoReverseDrag;
  const airMonthlySpend = airBlendedLogistics * orders;
  const airDeliveredRate = Math.max(0.01, 1 - airRtoRate / 100);
  const airDeliveredOrders = orders * airDeliveredRate;
  const airNetPerDelivered = airDeliveredOrders > 0 ? airMonthlySpend / airDeliveredOrders : 0;
  const airDeltaPerDelivered = surfaceNetPerDelivered - airNetPerDelivered;
  const airMonthlyDelta = airDeltaPerDelivered * airDeliveredOrders;
  const airVerdict = (orders <= 0 || chargeableWeight <= 0)
    ? 'PENDING'
    : (airNetPerDelivered < surfaceNetPerDelivered - 0.5 ? 'UPGRADE TO AIR' : 'KEEP SURFACE');

  const splitEligibleOrders = Math.round(orders * (zoneSharePct / 100));
  const zoneFreightSavings = splitEligibleOrders * zoneDiff;
  const zoneTransitRtoOrders = splitEligibleOrders * (codShare / 100) * 0.04;
  const zoneRtoSavings = zoneTransitRtoOrders * (forwardCost * 2 + codFee);
  const grossSplitSavings = zoneFreightSavings + zoneRtoSavings;
  const netSplitMonthly = grossSplitSavings - splitFixedCost;
  const perOrderSplitBenefit = zoneDiff + (codShare / 100) * 0.04 * (forwardCost * 2 + codFee);
  const breakEvenSplitOrders = perOrderSplitBenefit > 0 ? Math.ceil(splitFixedCost / perOrderSplitBenefit) : 0;
  const breakEvenTotalOrders = (zoneSharePct > 0 && breakEvenSplitOrders > 0) ? Math.ceil(breakEvenSplitOrders / (zoneSharePct / 100)) : 0;
  const odaOrders = Math.round(orders * (odaSharePct / 100));
  const odaMonthlyDrain = Math.round(odaOrders * odaFee * 1.18);
  const odaBlendedPerOrder = orders > 0 ? odaMonthlyDrain / orders : 0;
  const odaSwitchNetSavings = Math.max(0, Math.round(odaMonthlyDrain - (odaOrders * 68 * 1.18)));

  return {
    name, length, width, height, deadWeight, divisor, baseRate, addonRate,
    codShare, codFee, rtoRate, orders, tokenDeposit, tokenRtoDrop,
    weightDisputePct, disputeSurcharge, ndrRecoveryPct,
    volWeight, chargeableWeight, chargeableGrams, slabCount, slabGrams, forwardCost,
    blendedCodFee, rtoReverseDrag, blendedLogistics, monthlySpend,
    heightTrimAnnualSavings, slabStatus, isVolOvercharge,
    gramsToNextSlab, gramsOverPrevSlab, monthlySlabStepDelta,
    codOrders, codRtoDragPerCodOrder, codRtoPerCodOrder,
    breakEvenPrepaidDiscount, gatedCodOrders, monthlyCodGuardSavings,
    partialCodNewRtoRate, partialCodRtoAvoided, monthlyPartialCodRecovery, annualPartialCodRecovery,
    disputeOrders, monthlyDisputeLeakage, ndrOrdersSaved, ndrReverseFreightSaved, netTrueFreightPerDelivered,
    airExtra, airRtoDropPct, airForwardCost, airRtoRate, airBlendedLogistics, airMonthlySpend,
    surfaceNetPerDelivered, airNetPerDelivered, airDeltaPerDelivered, airMonthlyDelta, airVerdict,
    zoneSharePct, zoneDiff, splitFixedCost, odaSharePct, odaFee, odaOrders, odaMonthlyDrain, odaBlendedPerOrder, odaSwitchNetSavings, splitEligibleOrders, zoneFreightSavings,
    zoneRtoSavings, grossSplitSavings, netSplitMonthly, breakEvenTotalOrders
  };
}

function calcShipPulse() {
  if (!document.getElementById('shpLength')) return;
  const m = computeShipPulseMetrics();
  const setText = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };
  setText('shpVolWeight', m.volWeight.toFixed(3) + ' kg');
  setText('shpChargeableSlab', m.chargeableGrams.toLocaleString('en-IN') + 'g (' + m.slabGrams.toLocaleString('en-IN') + 'g slab)');
  setText('shpForwardCost', shpFmtInr(m.forwardCost));
  setText('shpBlendedLogistics', shpFmtInr(m.blendedLogistics));
  setText('shpMonthlySpend', shpFmtInr(m.monthlySpend));
  setText('shpHeightTrimSavings', shpFmtInr(m.heightTrimAnnualSavings));
  setText('shpBlendedCodFee', shpFmtInr(m.blendedCodFee));
  setText('shpRtoReverseDrag', shpFmtInr(m.rtoReverseDrag));

  const statusEl = document.getElementById('shpSlabStatus');
  if (statusEl) {
    statusEl.textContent = m.slabStatus;
    statusEl.style.color = m.isVolOvercharge ? '#dc2626' : '#059669';
  }

  const slabAlertEl = document.getElementById('spSlabAlert');
  if (slabAlertEl) {
    if (m.chargeableGrams <= 0) {
      slabAlertEl.textContent = 'Enter box dimensions or dead weight to check 500g courier slab headroom.';
      slabAlertEl.style.background = '#f8fafc';
      slabAlertEl.style.borderColor = 'var(--border)';
      slabAlertEl.style.color = 'var(--ink-secondary, #334155)';
    } else if (m.slabCount > 1 && m.gramsOverPrevSlab <= 100) {
      const prevSlab = (m.slabCount - 1) * 500;
      slabAlertEl.textContent = 'Slab Jump Alert: ' + m.gramsOverPrevSlab.toLocaleString('en-IN') + 'g over the ' + prevSlab.toLocaleString('en-IN') + 'g slab. Trimming ' + m.gramsOverPrevSlab.toLocaleString('en-IN') + 'g of packaging saves ' + shpFmtInr(m.monthlySlabStepDelta) + '/month (' + shpFmtInr(m.monthlySlabStepDelta * 12) + '/year).';
      slabAlertEl.style.background = '#fef2f2';
      slabAlertEl.style.borderColor = '#fecaca';
      slabAlertEl.style.color = '#991b1b';
    } else if (m.slabCount > 1) {
      const prevSlab = (m.slabCount - 1) * 500;
      slabAlertEl.textContent = 'Slab Margin: ' + m.gramsToNextSlab.toLocaleString('en-IN') + 'g left before the ' + (m.slabGrams + 500).toLocaleString('en-IN') + 'g slab (' + m.gramsOverPrevSlab.toLocaleString('en-IN') + 'g above ' + prevSlab.toLocaleString('en-IN') + 'g; dropping 1 slab saves ' + shpFmtInr(m.monthlySlabStepDelta) + '/month).';
      slabAlertEl.style.background = '#fffbeb';
      slabAlertEl.style.borderColor = '#fde68a';
      slabAlertEl.style.color = '#92400e';
    } else {
      slabAlertEl.textContent = 'Slab Headroom: ' + m.gramsToNextSlab.toLocaleString('en-IN') + 'g remaining before hitting the 1,000g slab (+' + shpFmtInr(m.monthlySlabStepDelta) + '/month if crossed).';
      if (m.gramsToNextSlab < 80) {
        slabAlertEl.style.background = '#fffbeb';
        slabAlertEl.style.borderColor = '#fde68a';
        slabAlertEl.style.color = '#92400e';
      } else {
        slabAlertEl.style.background = '#f0fdf4';
        slabAlertEl.style.borderColor = '#bbf7d0';
        slabAlertEl.style.color = '#166534';
      }
    }
  }

  const codGuardEl = document.getElementById('spCodCutoffGuard');
  if (codGuardEl) {
    if (m.codOrders <= 0 || m.codShare <= 0) {
      codGuardEl.textContent = 'Prepaid-Only Pin-Code Guard: 0% COD share — zero COD fee or COD RTO leakage.';
      codGuardEl.style.background = '#f0fdf4';
      codGuardEl.style.borderColor = '#bbf7d0';
      codGuardEl.style.color = '#166534';
    } else {
      codGuardEl.textContent = 'Prepaid-Only Pin-Code Guard: COD Fee (' + shpFmtInr(m.codFee) + ') + RTO Drag (' + shpFmtInr(m.codRtoDragPerCodOrder) + ') = ' + shpFmtInr(m.codRtoPerCodOrder) + '/COD order gap (Max Prepaid UPI Discount: ' + shpFmtInr(m.breakEvenPrepaidDiscount) + '). Gating top 25% high-RTO COD pin codes (' + m.gatedCodOrders.toLocaleString('en-IN') + ' orders) to Prepaid-Only saves ' + shpFmtInr(m.monthlyCodGuardSavings) + '/month (' + shpFmtInr(m.monthlyCodGuardSavings * 12) + '/year).';
      if (m.rtoRate >= 20) {
        codGuardEl.style.background = '#fef2f2';
        codGuardEl.style.borderColor = '#fecaca';
        codGuardEl.style.color = '#991b1b';
      } else {
        codGuardEl.style.background = '#fffbeb';
        codGuardEl.style.borderColor = '#fde68a';
        codGuardEl.style.color = '#92400e';
      }
    }
  }

  const partialCodEl = document.getElementById('spPartialCodGuard');
  if (partialCodEl) {
    if (m.codOrders <= 0 || m.codShare <= 0) {
      partialCodEl.textContent = 'Partial-COD UPI Token Guard: 0% COD share — no token deposit needed.';
      partialCodEl.style.background = '#f0fdf4';
      partialCodEl.style.borderColor = '#bbf7d0';
      partialCodEl.style.color = '#166534';
    } else if (m.tokenDeposit <= 0) {
      partialCodEl.textContent = 'Partial-COD UPI Token Guard: Enter a ₹99 or ₹149 UPI token deposit to model RTO drop and freight recovery.';
      partialCodEl.style.background = '#f8fafc';
      partialCodEl.style.borderColor = 'var(--border)';
      partialCodEl.style.color = 'var(--ink-secondary, #334155)';
    } else {
      partialCodEl.textContent = 'Partial-COD UPI Token Guard (' + shpFmtInr(m.tokenDeposit) + ' Token): COD RTO drops from ' + m.rtoRate.toFixed(1) + '% to ' + m.partialCodNewRtoRate.toFixed(1) + '% (' + m.partialCodRtoAvoided.toFixed(0) + ' fewer RTOs/mo). Net monthly cash saved (reverse freight + token offset): ' + shpFmtInr(m.monthlyPartialCodRecovery) + '/month (' + shpFmtInr(m.annualPartialCodRecovery) + '/year).';
      partialCodEl.style.background = '#ecfdf5';
      partialCodEl.style.borderColor = '#a7f3d0';
      partialCodEl.style.color = '#065f46';
    }
  }

  const wdGuardEl = document.getElementById('spWeightDisputeGuard');
  if (wdGuardEl) {
    if (m.orders <= 0) {
      wdGuardEl.textContent = 'Weight-Dispute & NDR Recovery Guard: Enter monthly order volume to model courier weight-discrepancy leakage and WhatsApp NDR recovery.';
      wdGuardEl.style.background = '#f8fafc';
      wdGuardEl.style.borderColor = 'var(--border)';
      wdGuardEl.style.color = 'var(--ink-secondary, #334155)';
    } else {
      wdGuardEl.textContent =
        'Weight-Dispute & NDR Recovery Guard: Monthly Dispute Leakage ' + shpFmtInr(m.monthlyDisputeLeakage) +
        ' (' + Math.round(m.disputeOrders).toLocaleString('en-IN') + ' parcels @ ' + shpFmtInr(m.disputeSurcharge) +
        ') | WhatsApp NDR Saved: ' + Math.round(m.ndrOrdersSaved).toLocaleString('en-IN') + ' orders/mo (' +
        shpFmtInr(m.ndrReverseFreightSaved) + ' reverse freight saved) | Net True Freight / Delivered Order: ' +
        shpFmtInr(m.netTrueFreightPerDelivered) + '.';
      if (m.weightDisputePct >= 8) {
        wdGuardEl.style.background = '#fef2f2';
        wdGuardEl.style.borderColor = '#fecaca';
        wdGuardEl.style.color = '#991b1b';
      } else if (m.weightDisputePct >= 4) {
        wdGuardEl.style.background = '#fffbeb';
        wdGuardEl.style.borderColor = '#fde68a';
        wdGuardEl.style.color = '#92400e';
      } else {
        wdGuardEl.style.background = '#ecfdf5';
        wdGuardEl.style.borderColor = '#a7f3d0';
        wdGuardEl.style.color = '#065f46';
      }
    }
  }

  const airGuardEl = document.getElementById('spAirVsSurfaceGuard');
  if (airGuardEl) {
    if (m.orders <= 0 || m.chargeableWeight <= 0) {
      airGuardEl.textContent = 'Air vs Surface Express Guard: Enter monthly orders and box dimensions to compare Air Express surcharge against Tier-2/3 RTO-drop savings.';
      airGuardEl.style.background = '#f8fafc';
      airGuardEl.style.borderColor = 'var(--border)';
      airGuardEl.style.color = 'var(--ink-secondary, #334155)';
    } else if (m.airVerdict === 'UPGRADE TO AIR') {
      airGuardEl.textContent =
        'Air vs Surface Express Guard [UPGRADE TO AIR]: Air (+' + shpFmtInr(m.airExtra) +
        '/order) cuts RTO from ' + m.rtoRate.toFixed(1) + '% to ' + m.airRtoRate.toFixed(1) +
        '% (-' + m.airRtoDropPct.toFixed(0) + '%), dropping Net Cost/Delivered from ' +
        shpFmtInr(m.surfaceNetPerDelivered) + ' to ' + shpFmtInr(m.airNetPerDelivered) +
        ' — saving ' + shpFmtInr(m.airMonthlyDelta) + '/mo (' + shpFmtInr(m.airMonthlyDelta * 12) + '/yr).';
      airGuardEl.style.background = '#ecfdf5';
      airGuardEl.style.borderColor = '#a7f3d0';
      airGuardEl.style.color = '#065f46';
    } else {
      airGuardEl.textContent =
        'Air vs Surface Express Guard [KEEP SURFACE]: Air (+' + shpFmtInr(m.airExtra) +
        '/order) lowers RTO from ' + m.rtoRate.toFixed(1) + '% to ' + m.airRtoRate.toFixed(1) +
        '%, but Net Cost/Delivered rises from ' + shpFmtInr(m.surfaceNetPerDelivered) + ' to ' +
        shpFmtInr(m.airNetPerDelivered) + ' (+' + shpFmtInr(Math.abs(m.airMonthlyDelta)) +
        '/mo extra vs Surface — use Air only on high-RTO Tier-2/3 COD lanes).';
      airGuardEl.style.background = '#fffbeb';
      airGuardEl.style.borderColor = '#fde68a';
      airGuardEl.style.color = '#92400e';
    }
  }

  const zoneGuardEl = document.getElementById('spZoneSplitGuard');
  if (zoneGuardEl) {
    if (m.orders <= 0 || m.zoneSharePct <= 0) {
      zoneGuardEl.innerHTML = '<strong>Regional Metro-Split Hub Guard:</strong> Enter monthly orders and Zone-D/E share to compare single-warehouse national shipping against a 2nd regional 3PL hub.';
      zoneGuardEl.style.background = '#f8fafc';
      zoneGuardEl.style.borderColor = 'var(--border)';
      zoneGuardEl.style.color = 'var(--ink-secondary, #334155)';
    } else if (m.netSplitMonthly > 0) {
      zoneGuardEl.innerHTML =
        '<span><strong>Regional Metro-Split Hub Guard [SPLIT HUBS]:</strong> Shifting ' + escapeHtml(m.splitEligibleOrders.toLocaleString('en-IN')) +
        ' Zone-D/E orders (' + escapeHtml(m.zoneSharePct.toFixed(0)) + '%) to a 2nd metro hub saves <strong>' + escapeHtml(shpFmtInr(m.zoneFreightSavings)) +
        '</strong> in freight + <strong>' + escapeHtml(shpFmtInr(m.zoneRtoSavings)) + '</strong> in 4%-pt transit RTO drop &minus; ' +
        escapeHtml(shpFmtInr(m.splitFixedCost)) + ' fixed fee = <strong>' + escapeHtml(shpFmtInr(m.netSplitMonthly)) +
        '/mo net (' + escapeHtml(shpFmtInr(m.netSplitMonthly * 12)) + '/yr)</strong>. Break-even: ' +
        escapeHtml(m.breakEvenTotalOrders.toLocaleString('en-IN')) + ' total orders/mo.</span>';
      zoneGuardEl.style.background = '#ecfdf5';
      zoneGuardEl.style.borderColor = '#a7f3d0';
      zoneGuardEl.style.color = '#065f46';
    } else {
      zoneGuardEl.innerHTML =
        '<span><strong>Regional Metro-Split Hub Guard [KEEP SINGLE HUB]:</strong> ' + escapeHtml(m.splitEligibleOrders.toLocaleString('en-IN')) +
        ' Zone-D/E orders yield ' + escapeHtml(shpFmtInr(m.grossSplitSavings)) + '/mo in freight + RTO savings vs ' +
        escapeHtml(shpFmtInr(m.splitFixedCost)) + '/mo 2nd-hub fee (&minus;' + escapeHtml(shpFmtInr(Math.abs(m.netSplitMonthly))) +
        '/mo deficit). Wait until <strong>' + escapeHtml(m.breakEvenTotalOrders.toLocaleString('en-IN')) + ' total orders/mo</strong> to split inventory.</span>';
      zoneGuardEl.style.background = '#fffbeb';
      zoneGuardEl.style.borderColor = '#fde68a';
      zoneGuardEl.style.color = '#92400e';
    }
  }

  const noteEl = document.getElementById('shpActionNote');
  if (noteEl) {
    if (m.heightTrimAnnualSavings > 0) {
      noteEl.textContent = 'Trimming box height by 1 cm drops your billing slab and saves ' + shpFmtInr(m.heightTrimAnnualSavings) + '/year across ' + m.orders.toLocaleString('en-IN') + ' monthly orders.';
    } else if (m.isVolOvercharge) {
      noteEl.textContent = 'Volumetric weight (' + m.volWeight.toFixed(3) + ' kg) exceeds dead weight (' + m.deadWeight.toFixed(3) + ' kg). Test a tighter mailer or custom box width.';
    } else {
      noteEl.textContent = 'Box dimensions are dead-weight optimal. Focus on shifting COD (' + m.codShare.toFixed(0) + '%) to prepaid UPI to cut RTO drag.';
    }
  }
  const odaGuardEl = document.getElementById('spOdaSurchargeGuard');
  if (odaGuardEl) {
    if (m.orders <= 0 || m.odaSharePct <= 0 || m.odaFee <= 0) {
      odaGuardEl.innerHTML = '<strong>ODA Pin-Code Surcharge &amp; India Post Switch Guard:</strong> Enter ODA share % and courier ODA fee to track hidden Tier-3/4 pin-code surcharges (incl. 18% GST).';
      odaGuardEl.style.background = '#f8fafc';
      odaGuardEl.style.borderColor = 'var(--border)';
      odaGuardEl.style.color = 'var(--ink-secondary, #334155)';
    } else {
      odaGuardEl.innerHTML =
        '<span><strong>ODA Pin-Code Surcharge Guard [ROUTE VIA INDIA POST]:</strong> ' + escapeHtml(m.odaOrders.toLocaleString('en-IN')) +
        ' ODA orders (' + escapeHtml(m.odaSharePct.toFixed(0)) + '%) @ ' + escapeHtml(shpFmtInr(m.odaFee)) +
        ' + 18% GST drain <strong>' + escapeHtml(shpFmtInr(m.odaMonthlyDrain)) + '/mo (' + escapeHtml(shpFmtInr(m.odaMonthlyDrain * 12)) +
        '/yr)</strong> &mdash; adding <strong>' + escapeHtml(shpFmtInr(m.odaBlendedPerOrder)) +
        '/order</strong> across all shipments. Routing ODA pin codes via Speed Post (&#8377;68 + GST, &#8377;0 ODA) saves <strong>' +
        escapeHtml(shpFmtInr(m.odaSwitchNetSavings)) + '/mo</strong>.</span>';
      odaGuardEl.style.background = '#fffbeb';
      odaGuardEl.style.borderColor = '#fde68a';
      odaGuardEl.style.color = '#92400e';
    }
  }

}

function getSavedShipPulseBoxes() {
  try {
    const raw = localStorage.getItem(SHP_SAVED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.slice(0, 8);
    }
  } catch (e) {}
  return [];
}

function renderSavedShipPulseBar() {
  const container = document.getElementById('shpSavedList');
  const clearBtn = document.getElementById('shpClearSavedBtn');
  if (!container) return;
  const list = getSavedShipPulseBoxes();
  if (clearBtn) clearBtn.style.display = list.length ? 'inline-flex' : 'none';
  if (!list.length) {
    container.innerHTML = '<span class="muted" style="font-size:0.76rem;">No saved box specs yet. Click "+ Save Box Spec" to compare SKUs.</span>';
    return;
  }
  container.innerHTML = list.map((item, idx) => {
    const label = escapeHtml(item.name || 'Box Spec');
    const slab = escapeHtml((item.slabGrams || 500) + 'g');
    const cost = escapeHtml(shpFmtInr(item.blendedLogistics || 0));
    return `<span class="bf-saved-chip" onclick="loadShipPulseBox(${idx})" title="Click to load box spec">${label} &bull; ${slab} (${cost}) <button type="button" class="bf-chip-del" aria-label="Delete saved box" onclick="deleteShipPulseBox(${idx}, event)">&times;</button></span>`;
  }).join('');
}

function saveShipPulseBox() {
  const m = computeShipPulseMetrics();
  const list = getSavedShipPulseBoxes();
  const existingIdx = list.findIndex(x => (x.name || '').toLowerCase() === m.name.toLowerCase());
  const entry = {
    name: m.name, length: m.length, width: m.width, height: m.height,
    deadWeight: m.deadWeight, divisor: m.divisor, baseRate: m.baseRate, addonRate: m.addonRate,
    codShare: m.codShare, codFee: m.codFee, rtoRate: m.rtoRate, orders: m.orders, tokenDeposit: m.tokenDeposit, tokenRtoDrop: m.tokenRtoDrop, weightDisputePct: m.weightDisputePct, disputeSurcharge: m.disputeSurcharge, ndrRecoveryPct: m.ndrRecoveryPct, airExtra: m.airExtra, airRtoDropPct: m.airRtoDropPct, odaSharePct: m.odaSharePct, odaFee: m.odaFee,
    slabGrams: m.slabGrams, blendedLogistics: Math.round(m.blendedLogistics),
    savedAt: Date.now()
  };
  if (existingIdx >= 0) list.splice(existingIdx, 1);
  list.unshift(entry);
  try {
    localStorage.setItem(SHP_SAVED_KEY, JSON.stringify(list.slice(0, 8)));
  } catch (e) {}
  renderSavedShipPulseBar();
}

function loadShipPulseBox(idx) {
  const list = getSavedShipPulseBoxes();
  const item = list[idx];
  if (!item) return;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el && v !== undefined) el.value = v; };
  setVal('shpName', item.name);
  setVal('shpLength', item.length);
  setVal('shpWidth', item.width);
  setVal('shpHeight', item.height);
  setVal('shpDeadWeight', item.deadWeight);
  setVal('shpDivisor', item.divisor);
  setVal('shpBaseRate', item.baseRate);
  setVal('shpAddonRate', item.addonRate);
  setVal('shpCodShare', item.codShare);
  setVal('shpCodFee', item.codFee);
  setVal('shpRtoRate', item.rtoRate);
  setVal('shpOrders', item.orders);
  setVal('shpTokenDeposit', item.tokenDeposit !== undefined ? item.tokenDeposit : 99);
  setVal('shpTokenRtoDrop', item.tokenRtoDrop !== undefined ? item.tokenRtoDrop : 45);
  setVal('shpWeightDisputePct', item.weightDisputePct !== undefined ? item.weightDisputePct : 6);
  setVal('shpDisputeSurcharge', item.disputeSurcharge !== undefined ? item.disputeSurcharge : 42);
  setVal('shpNdrRecoveryPct', item.ndrRecoveryPct !== undefined ? item.ndrRecoveryPct : 32);
  setVal('shpAirExtra', item.airExtra !== undefined ? item.airExtra : 28);
  setVal('shpAirRtoDropPct', item.airRtoDropPct !== undefined ? item.airRtoDropPct : 22);
  shpSimBaseline = null;
  const simB = document.getElementById('shpSimBanner'); if (simB) { simB.style.display = 'none'; simB.textContent = ''; }
  const simR = document.getElementById('shpSimResetBtn'); if (simR) simR.style.display = 'none';
  document.querySelectorAll('.shp-preset-btn').forEach(b => b.classList.remove('active'));
  calcShipPulse();
}

function deleteShipPulseBox(idx, ev) {
  if (ev) ev.stopPropagation();
  const list = getSavedShipPulseBoxes();
  list.splice(idx, 1);
  try {
    localStorage.setItem(SHP_SAVED_KEY, JSON.stringify(list));
  } catch (e) {}
  renderSavedShipPulseBar();
}

function clearShipPulseSaved() {
  try {
    localStorage.removeItem(SHP_SAVED_KEY);
  } catch (e) {}
  renderSavedShipPulseBar();
}

function exportShipPulseCsv() {
  const saved = getSavedShipPulseBoxes();
  const m = computeShipPulseMetrics();
  const items = saved.length ? saved : [m];
  const headers = [
    'SKU / Box Name', 'L (cm)', 'W (cm)', 'H (cm)', 'Dead Weight (kg)', 'Volumetric Weight (kg)',
    'Billing Slab (g)', 'Forward Rate (INR)', 'Blended COD + RTO / Order (INR)',
    'Monthly Spend (INR)', '1-cm Height Trim Annual Savings (INR)', 'Slab Status',
    'Partial-COD Token (INR)', 'Token RTO Drop (%)', 'Partial-COD Monthly Recovery (INR)', 'Partial-COD Annual Recovery (INR)',
    'Weight-Dispute Rate (%)', 'Dispute Surcharge (INR)', 'Monthly Dispute Leakage (INR)', 'WhatsApp NDR Recovery (%)', 'NDR Orders Saved / Mo', 'Net True Freight / Delivered Order (INR)', 'Air Express Surcharge (INR)', 'Air RTO Drop (%)', 'Surface Net / Delivered (INR)', 'Air Net / Delivered (INR)', 'Air vs Surface Verdict', 'Air Monthly Delta (INR)'
  ];
  const rows = [headers.map(escapeCsvCell).join(',')];
  items.forEach(item => {
    const l = Math.max(0, parseFloat(item.length) || 0);
    const w = Math.max(0, parseFloat(item.width) || 0);
    const h = Math.max(0, parseFloat(item.height) || 0);
    const dw = Math.max(0, parseFloat(item.deadWeight) || 0);
    const div = Math.max(1, parseFloat(item.divisor) || 5000);
    const br = Math.max(0, parseFloat(item.baseRate) || 0);
    const ar = Math.max(0, parseFloat(item.addonRate) || 0);
    const cs = Math.max(0, Math.min(100, parseFloat(item.codShare) || 0));
    const cf = Math.max(0, parseFloat(item.codFee) || 0);
    const rr = Math.max(0, Math.min(100, parseFloat(item.rtoRate) || 0));
    const ord = Math.max(0, Math.round(parseFloat(item.orders) || 0));

    const vw = (l * w * h) / div;
    const chg = Math.max(dw, vw);
    const sc = chg > 0 ? Math.max(1, Math.ceil(Math.ceil(chg * 1000) / 500)) : 0;
    const sg = sc * 500;
    const fwd = chg > 0 ? br + (sc - 1) * ar : 0;
    const bl = fwd + (cs / 100) * cf + (rr / 100) * fwd;
    const msp = bl * ord;

    const th = h > 1 ? h - 1 : h;
    const tvw = (l * w * th) / div;
    const tchg = Math.max(dw, tvw);
    const tsc = tchg > 0 ? Math.max(1, Math.ceil(Math.ceil(tchg * 1000) / 500)) : 0;
    const tfwd = tchg > 0 ? br + (tsc - 1) * ar : 0;
    const tbl = tfwd + (cs / 100) * cf + (rr / 100) * tfwd;
    const sav = Math.max(0, (bl - tbl) * ord * 12);
    const st = vw > dw + 0.001 ? 'Volumetric Overcharge' : 'Dead-Weight Optimal';
    const td = Math.max(0, parseFloat(item.tokenDeposit !== undefined ? item.tokenDeposit : 99) || 0);
    const trd = Math.max(0, Math.min(90, parseFloat(item.tokenRtoDrop !== undefined ? item.tokenRtoDrop : 45) || 0));
    const cOrd = Math.round(ord * (cs / 100));
    const fRto = cOrd * (rr / 100);
    const pRto = cOrd * ((rr * (1 - trd / 100)) / 100);
    const pRec = td > 0 ? Math.round(Math.max(0, fRto - pRto) * fwd + pRto * Math.min(td, fwd * 2)) : 0;
    const wdp = Math.max(0, Math.min(100, parseFloat(item.weightDisputePct !== undefined ? item.weightDisputePct : 6) || 0));
    const dsc = Math.max(0, parseFloat(item.disputeSurcharge !== undefined ? item.disputeSurcharge : 42) || 0);
    const nrp = Math.max(0, Math.min(90, parseFloat(item.ndrRecoveryPct !== undefined ? item.ndrRecoveryPct : 32) || 0));
    const dLeak = Math.round(ord * (wdp / 100) * dsc);
    const gRto = ord * (rr / 100);
    const nSaved = gRto * (nrp / 100);
    const nDel = Math.max(0, ord - (gRto - nSaved));
    const nTrue = nDel > 0 ? Math.round(Math.max(0, msp + dLeak - nSaved * fwd) / nDel) : 0;
    const aExt = Math.max(0, parseFloat(item.airExtra !== undefined ? item.airExtra : 28) || 0);
    const aDrop = Math.max(0, Math.min(80, parseFloat(item.airRtoDropPct !== undefined ? item.airRtoDropPct : 22) || 0));
    const sDelOrd = ord * Math.max(0.01, 1 - rr / 100);
    const sNetDel = sDelOrd > 0 ? msp / sDelOrd : 0;
    const aFwd = chg > 0 ? fwd + aExt : 0;
    const aRr = rr * (1 - aDrop / 100);
    const aBl = aFwd + (cs / 100) * cf + (aRr / 100) * aFwd;
    const aDelOrd = ord * Math.max(0.01, 1 - aRr / 100);
    const aNetDel = aDelOrd > 0 ? (aBl * ord) / aDelOrd : 0;
    const aVerd = (ord <= 0 || chg <= 0) ? 'PENDING' : (aNetDel < sNetDel - 0.5 ? 'UPGRADE TO AIR' : 'KEEP SURFACE');
    const aMDelta = Math.round((sNetDel - aNetDel) * aDelOrd);

    rows.push([
      item.name || 'Box Spec', l, w, h, dw.toFixed(3), vw.toFixed(3),
      sg, Math.round(fwd), Math.round(bl), Math.round(msp), Math.round(sav), st,
      Math.round(td), trd, pRec, pRec * 12,
      wdp, Math.round(dsc), dLeak, nrp, Math.round(nSaved), nTrue, Math.round(aExt), aDrop, Math.round(sNetDel), Math.round(aNetDel), aVerd, aMDelta
    ].map(escapeCsvCell).join(','));
  });
  const csvContent = '\uFEFF' + rows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kitedesk-shippulse-audit.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function buildShipPulseBriefText(m) {
  return [
    'Packaging & Courier Brief — ' + m.name + ' (ShipPulse by KiteDesk)',
    'Dimensions: ' + m.length + 'x' + m.width + 'x' + m.height + ' cm | Dead Weight: ' + m.deadWeight.toFixed(3) + ' kg | Volumetric Weight: ' + m.volWeight.toFixed(3) + ' kg',
    'Chargeable Slab: ' + m.slabGrams + 'g (' + m.slabStatus + ') | Forward Shipping: ' + shpFmtInr(m.forwardCost),
    'COD (' + m.codShare.toFixed(0) + '% @ ' + shpFmtInr(m.codFee) + ') + RTO (' + m.rtoRate.toFixed(0) + '%) Blended Logistics / Order: ' + shpFmtInr(m.blendedLogistics),
    'Monthly Courier Spend (' + m.orders.toLocaleString('en-IN') + ' orders): ' + shpFmtInr(m.monthlySpend),
    'Next-Slab Headroom: ' + m.gramsToNextSlab + 'g before ' + (m.slabGrams + 500) + 'g slab (1-slab step = ' + shpFmtInr(m.monthlySlabStepDelta) + '/mo)',
    '1-cm Height Trim Annual Savings: ' + shpFmtInr(m.heightTrimAnnualSavings),
    'Prepaid-Only Pin-Code Guard: COD Fee + RTO Gap ' + shpFmtInr(m.codRtoPerCodOrder) + '/COD order (Max Prepaid UPI Discount: ' + shpFmtInr(m.breakEvenPrepaidDiscount) + ') | Gating Top 25% High-RTO COD Pin Codes Saves ' + shpFmtInr(m.monthlyCodGuardSavings) + '/mo',
    'Partial-COD UPI Token Guard (' + shpFmtInr(m.tokenDeposit) + ' Token): RTO drops ' + m.rtoRate.toFixed(1) + '% -> ' + m.partialCodNewRtoRate.toFixed(1) + '% | Net Cash Saved: ' + shpFmtInr(m.monthlyPartialCodRecovery) + '/mo (' + shpFmtInr(m.annualPartialCodRecovery) + '/yr)',
    'Weight-Dispute & NDR Recovery Guard: Monthly Dispute Leakage ' + shpFmtInr(m.monthlyDisputeLeakage) + ' (' + m.weightDisputePct.toFixed(1) + '% @ ' + shpFmtInr(m.disputeSurcharge) + ') | WhatsApp NDR Saved: ' + Math.round(m.ndrOrdersSaved) + ' orders/mo | Net True Freight / Delivered Order: ' + shpFmtInr(m.netTrueFreightPerDelivered),
    'Air vs Surface Express Guard [' + m.airVerdict + ']: Surface ' + shpFmtInr(m.surfaceNetPerDelivered) + '/del vs Air ' + shpFmtInr(m.airNetPerDelivered) + '/del (+' + shpFmtInr(m.airExtra) + ' surcharge, -' + m.airRtoDropPct.toFixed(0) + '% RTO drop) | Monthly Delta: ' + shpFmtInr(m.airMonthlyDelta) + '/mo'
  ].join('\n');
}

function copyShipPulseBrief(btn) {
  const m = computeShipPulseMetrics();
  copyWithFallback(buildShipPulseBriefText(m), btn);
}

function openShipPulseWhatsAppBrief() {
  const m = computeShipPulseMetrics();
  const url = 'https://wa.me/?text=' + encodeURIComponent(buildShipPulseBriefText(m));
  window.open(url, '_blank', 'noopener,noreferrer');
}

let shpSimBaseline = null;

function simulateShipPulseOptimization() {
  const hEl = document.getElementById('shpHeight');
  const csEl = document.getElementById('shpCodShare');
  const rrEl = document.getElementById('shpRtoRate');
  if (!hEl || !csEl || !rrEl) return;

  if (!shpSimBaseline) {
    const baseM = computeShipPulseMetrics();
    shpSimBaseline = {
      height: baseM.height,
      codShare: baseM.codShare,
      rtoRate: baseM.rtoRate,
      monthlySpend: baseM.monthlySpend,
      blendedLogistics: baseM.blendedLogistics
    };
  }

  hEl.value = shpSimBaseline.height > 1 ? +(shpSimBaseline.height - 1).toFixed(1) : shpSimBaseline.height;
  csEl.value = Math.max(0, Math.round(shpSimBaseline.codShare - 20));
  rrEl.value = shpSimBaseline.codShare > 0 ? Math.max(0, Math.round(shpSimBaseline.rtoRate - 5)) : shpSimBaseline.rtoRate;

  calcShipPulse();
  const simM = computeShipPulseMetrics();
  const monthlySavings = Math.max(0, shpSimBaseline.monthlySpend - simM.monthlySpend);
  const annualSavings = monthlySavings * 12;

  const banner = document.getElementById('shpSimBanner');
  const resetBtn = document.getElementById('shpSimResetBtn');
  if (banner) {
    banner.style.display = 'block';
    banner.textContent = 'Simulation Active (-1 cm Height + 20% UPI Shift): Monthly courier spend drops from ' + shpFmtInr(shpSimBaseline.monthlySpend) + ' to ' + shpFmtInr(simM.monthlySpend) + ' — saving ' + shpFmtInr(monthlySavings) + '/month (' + shpFmtInr(annualSavings) + '/year).';
  }
  if (resetBtn) resetBtn.style.display = 'inline-flex';
}

function resetShipPulseSim() {
  if (!shpSimBaseline) return;
  const hEl = document.getElementById('shpHeight');
  const csEl = document.getElementById('shpCodShare');
  const rrEl = document.getElementById('shpRtoRate');
  if (hEl) hEl.value = shpSimBaseline.height;
  if (csEl) csEl.value = shpSimBaseline.codShare;
  if (rrEl) rrEl.value = shpSimBaseline.rtoRate;
  shpSimBaseline = null;

  const banner = document.getElementById('shpSimBanner');
  const resetBtn = document.getElementById('shpSimResetBtn');
  if (banner) {
    banner.style.display = 'none';
    banner.textContent = '';
  }
  if (resetBtn) resetBtn.style.display = 'none';
  calcShipPulse();
}

function applyShipPulsePreset(presetKey, btn) {
  const presets = {
    apparel_polybag: {
      name: 'Cotton Kurta Polybag (32x24x4 cm)',
      deadWeight: 0.38, length: 32, width: 24, height: 4, divisor: 5000,
      orders: 600, baseRate: 58, addonRate: 42, codShare: 65, codFee: 35,
      rtoRate: 18, tokenDeposit: 99, tokenRtoDrop: 45, airExtra: 28, airRtoDropPct: 22
    },
    skincare_box: {
      name: 'Skincare Rigid Box (22x16x10 cm)',
      deadWeight: 0.55, length: 22, width: 16, height: 10, divisor: 5000,
      orders: 450, baseRate: 62, addonRate: 45, codShare: 55, codFee: 35,
      rtoRate: 14, tokenDeposit: 99, tokenRtoDrop: 45, airExtra: 32, airRtoDropPct: 24
    },
    homeware_2kg: {
      name: 'Ceramic Homeware Box (30x25x12 cm)',
      deadWeight: 1.45, length: 30, width: 25, height: 12, divisor: 5000,
      orders: 250, baseRate: 70, addonRate: 48, codShare: 70, codFee: 40,
      rtoRate: 22, tokenDeposit: 149, tokenRtoDrop: 50, airExtra: 45, airRtoDropPct: 18
    }
  };
  const p = presets[presetKey];
  if (!p) return;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('shpName', p.name);
  setVal('shpDeadWeight', p.deadWeight);
  setVal('shpLength', p.length);
  setVal('shpWidth', p.width);
  setVal('shpHeight', p.height);
  setVal('shpDivisor', p.divisor);
  setVal('shpOrders', p.orders);
  setVal('shpBaseRate', p.baseRate);
  setVal('shpAddonRate', p.addonRate);
  setVal('shpCodShare', p.codShare);
  setVal('shpCodFee', p.codFee);
  setVal('shpRtoRate', p.rtoRate);
  setVal('shpTokenDeposit', p.tokenDeposit);
  setVal('shpTokenRtoDrop', p.tokenRtoDrop);
  setVal('shpAirExtra', p.airExtra);
  setVal('shpAirRtoDropPct', p.airRtoDropPct);
  shpSimBaseline = null;
  const banner = document.getElementById('shpSimBanner');
  if (banner) { banner.style.display = 'none'; banner.textContent = ''; }
  const resetBtn = document.getElementById('shpSimResetBtn');
  if (resetBtn) resetBtn.style.display = 'none';
  document.querySelectorAll('.shp-preset-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  calcShipPulse();
}

/* === TaxPulse — Indian SMB & D2C GST Liability, ITC Offset & Advance Tax Estimator === */
const TX_SAVED_KEY = 'tx_saved_estimates';
const TX_PRESETS = {
  apparel_inverted: {
    label: 'Nov 2026 — D2C Apparel (5%/18% Inverted ITC)',
    sales: 1800000, outRate: 5, purchases: 950000, inRate: 18,
    blockedPct: 8, creditBal: 45000, profitMargin: 14, incomeTaxRate: 25, mktShare: 35, use44ad: false
  },
  skincare_ads: {
    label: 'Nov 2026 — Skincare Brand (18% + Meta Ads ITC)',
    sales: 1200000, outRate: 18, purchases: 520000, inRate: 18,
    blockedPct: 6, creditBal: 15000, profitMargin: 16, incomeTaxRate: 25, mktShare: 40, use44ad: false
  },
  b2b_agency: {
    label: 'Nov 2026 — B2B Agency / SaaS (18% GST)',
    sales: 900000, outRate: 18, purchases: 180000, inRate: 18,
    blockedPct: 4, creditBal: 0, profitMargin: 32, incomeTaxRate: 25, mktShare: 0, use44ad: false
  }
};

function applyTaxPulsePreset(presetKey, btn) {
  const p = TX_PRESETS[presetKey];
  if (!p) return;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('txLabel', p.label);
  setVal('txSales', p.sales);
  setVal('txOutRate', p.outRate);
  setVal('txPurchases', p.purchases);
  setVal('txInRate', p.inRate);
  setVal('txBlockedPct', p.blockedPct);
  setVal('txCreditBal', p.creditBal);
  setVal('txProfitMargin', p.profitMargin);
  setVal('txIncomeTaxRate', p.incomeTaxRate);
  setVal('txMktShare', p.mktShare);
  const use44adEl = document.getElementById('txUse44ad');
  if (use44adEl) use44adEl.checked = !!p.use44ad;
  document.querySelectorAll('.tx-preset-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  if (typeof txSimBaseline !== 'undefined' && txSimBaseline) resetTaxPulseSim();
  calcTaxPulse();
}

function txFmtInr(n) {
  const num = Number.isFinite(n) ? n : 0;
  const sign = num < 0 ? '-' : '';
  return sign + '₹' + Math.abs(Math.round(num)).toLocaleString('en-IN');
}

function computeTaxPulseMetrics() {
  const gVal = (id, def) => {
    const el = document.getElementById(id);
    if (!el) return def;
    const v = parseFloat(el.value);
    return Number.isFinite(v) ? v : def;
  };
  const labelEl = document.getElementById('txLabel');
  const label = (labelEl && labelEl.value ? labelEl.value : 'Current Month').trim();
  const sales = Math.max(0, gVal('txSales', 1800000));
  const outRate = Math.max(0, Math.min(28, gVal('txOutRate', 5)));
  const purchases = Math.max(0, gVal('txPurchases', 950000));
  const inRate = Math.max(0, Math.min(28, gVal('txInRate', 18)));
  const blockedPct = Math.max(0, Math.min(100, gVal('txBlockedPct', 8)));
  const creditBal = Math.max(0, gVal('txCreditBal', 45000));
  const profitMargin = Math.max(0, Math.min(100, gVal('txProfitMargin', 14)));
  const incomeTaxRate = Math.max(0, Math.min(45, gVal('txIncomeTaxRate', 25)));
  const mktShare = Math.max(0, Math.min(100, gVal('txMktShare', 35)));
  const advPaidYtd = Math.max(0, gVal('txAdvPaidYtd', 0));

  const grossOutputGst = sales * (outRate / 100);
  const rawInputGst = purchases * (inRate / 100);
  const blockedItcAmt = rawInputGst * (blockedPct / 100);
  const claimableItc = rawInputGst - blockedItcAmt;
  const totalAvailableCredit = claimableItc + creditBal;

  const netGstCash = Math.max(0, grossOutputGst - totalAvailableCredit);
  const closingCredit = Math.max(0, totalAvailableCredit - grossOutputGst);
  const use44adEl = document.getElementById('txUse44ad');
  const use44adRequested = !!(use44adEl && use44adEl.checked);
  const annualSalesCalc = sales * 12;
  const eligible44ad = annualSalesCalc > 0 && annualSalesCalc <= 30000000;
  const use44adActive = use44adRequested && eligible44ad;
  const effectiveMargin = use44adActive ? 6 : profitMargin;
  const regularAdvanceTaxReserve = Math.max(0, sales * (profitMargin / 100) * (incomeTaxRate / 100));
  const advanceTaxReserve = Math.max(0, sales * (effectiveMargin / 100) * (incomeTaxRate / 100));
  const annualAdvanceTax = advanceTaxReserve * 12;
  const quarterlyAdvanceTax = annualAdvanceTax / 4;
  const dec15Cumulative = annualAdvanceTax * 0.75;
  const dec15NetDueNow = Math.max(0, dec15Cumulative - advPaidYtd);
  const q3Sec234cPenalty = annualAdvanceTax >= 10000 ? dec15NetDueNow * 0.03 : 0;
  const dec15Tranche = annualAdvanceTax * 0.30;
  const mar15Cumulative = annualAdvanceTax;
  const mar15Tranche = annualAdvanceTax * 0.25;
  const sec234cInterestSaved = annualAdvanceTax >= 10000 ? annualAdvanceTax * 0.0505 : 0;
  const sec234bInterestSaved = annualAdvanceTax >= 10000 ? annualAdvanceTax * 0.04 : 0;
  const annual234bcSaved = sec234cInterestSaved + sec234bInterestSaved;
  const taxAmtCash = netGstCash + advanceTaxReserve;
  const itcShieldRatio = grossOutputGst > 0 ? Math.min(100, (totalAvailableCredit / grossOutputGst) * 100) : 0;

  let complianceBadge = 'High Cash GST Outflow';
  let badgeColor = '#dc2626';
  if (netGstCash <= 0.5) {
    complianceBadge = 'ITC Surplus — ₹0 GST Cash';
    badgeColor = '#059669';
  } else if (itcShieldRatio >= 50) {
    complianceBadge = 'Balanced GSTR-3B Outflow';
    badgeColor = '#d97706';
  }

  const dailySec50Interest = netGstCash * 0.18 / 365;
  const lateFeePerDay = netGstCash > 0.5 ? 50 : 20;
  const penalty15Days = (dailySec50Interest * 15) + (lateFeePerDay * 15);
  const rule88cBuffer = claimableItc * 0.20;
  const safeGstBuffer = netGstCash + rule88cBuffer;
  const annualSales = sales * 12;
  const eInvoiceTriggered = annualSales >= 50000000;
  const compositionCapExceeded = annualSales > 15000000;
  const mktMonthlySales = sales * (mktShare / 100);
  const sec194oTds = mktMonthlySales * 0.001;
  const gstTcs = mktMonthlySales * 0.005;
  const mktCashBlock = sec194oTds + gstTcs;
  const isInvertedDuty = inRate > outRate;
  const rateSpread = Math.max(0, inRate - outRate);
  const netGstCashIfZeroBlocked = Math.max(0, grossOutputGst - (rawInputGst + creditBal));
  const extraCashOutflowMonth = Math.max(0, netGstCash - netGstCashIfZeroBlocked);
  const extraCashOutflowYear = extraCashOutflowMonth * 12;
  const monthlyTrappedGst = blockedItcAmt + closingCredit;
  const annualTrappedGst = monthlyTrappedGst * 12;

  const compTurnoverTaxMonth = sales * 0.01;
  const compTurnoverTaxYear = compTurnoverTaxMonth * 12;
  const compBreakEvenItc = Math.max(0, grossOutputGst - compTurnoverTaxMonth);
  const compMonthlyDelta = netGstCash - compTurnoverTaxMonth;
  const compAnnualDelta = compMonthlyDelta * 12;
  const compEligible = sales > 0 && !compositionCapExceeded && mktShare === 0;
  const compVerdict = (compEligible && compMonthlyDelta > 0.5) ? 'ELIGIBLE FOR 1% COMPOSITION' : 'STAY REGULAR (ITC)';

  return {
    label, sales, outRate, purchases, inRate, blockedPct, creditBal, profitMargin, incomeTaxRate, mktShare,
    use44adRequested, eligible44ad, use44adActive, effectiveMargin, regularAdvanceTaxReserve,
    advPaidYtd, annualAdvanceTax, quarterlyAdvanceTax, dec15Cumulative, dec15NetDueNow, q3Sec234cPenalty, dec15Tranche, mar15Cumulative, mar15Tranche,
    sec234cInterestSaved, sec234bInterestSaved, annual234bcSaved,
    grossOutputGst, rawInputGst, blockedItcAmt, claimableItc, totalAvailableCredit,
    netGstCash, closingCredit, advanceTaxReserve, taxAmtCash, itcShieldRatio,
    dailySec50Interest, lateFeePerDay, penalty15Days, rule88cBuffer, safeGstBuffer,
    complianceBadge, badgeColor,
    annualSales, eInvoiceTriggered, compositionCapExceeded, mktMonthlySales, sec194oTds, gstTcs, mktCashBlock,
    isInvertedDuty, rateSpread, extraCashOutflowMonth, extraCashOutflowYear, monthlyTrappedGst, annualTrappedGst,
    compTurnoverTaxMonth, compTurnoverTaxYear, compBreakEvenItc, compMonthlyDelta, compAnnualDelta, compEligible, compVerdict
  };
}

function calcTaxPulse() {
  if (!document.getElementById('txSales')) return;
  const m = computeTaxPulseMetrics();
  const setText = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };
  setText('txGrossOutputGst', txFmtInr(m.grossOutputGst));
  setText('txClaimableItc', txFmtInr(m.claimableItc));
  setText('txItcShieldRatio', m.itcShieldRatio.toFixed(1) + '%');
  setText('txNetGstCash', txFmtInr(m.netGstCash));
  setText('txAdvanceTaxReserve', txFmtInr(m.advanceTaxReserve));
  setText('txTotalTaxCash', txFmtInr(m.taxAmtCash));
  setText('txClosingCredit', txFmtInr(m.closingCredit));
  setText('txBlockedItcAmt', txFmtInr(m.blockedItcAmt));

  const annualAdv = m.annualAdvanceTax;
  const regAnnualAdv = m.regularAdvanceTaxReserve * 12;
  setText('txAdvJun15', txFmtInr(annualAdv * 0.15));
  setText('txAdvSep15', txFmtInr(annualAdv * 0.45));
  setText('txAdvDec15', txFmtInr(m.dec15Cumulative));
  setText('txAdvMar15', txFmtInr(m.mar15Cumulative));

  const verdictEl = document.getElementById('tx44adVerdict');
  if (verdictEl) {
    const annualSales = m.sales * 12;
    const tax44ad = annualSales * 0.06 * (m.incomeTaxRate / 100);
    if (annualSales <= 0) {
      verdictEl.textContent = 'Sec 44AD (6% Digital) vs Regular Books: Enter monthly taxable sales to check eligibility (up to ₹3 Cr/yr) and annual tax savings.';
      verdictEl.style.borderColor = 'var(--border)';
      verdictEl.style.background = '#f8fafc';
    } else if (annualSales > 30000000) {
      verdictEl.textContent = 'Sec 44AD Ineligible (> ₹3 Cr/yr): Annualized sales of ' + txFmtInr(annualSales) + ' exceed the ₹3 Cr Sec 44AD digital limit — Regular Books + Sec 44AB tax audit apply (' + txFmtInr(regAnnualAdv) + '/yr tax at ' + m.profitMargin + '% margin).';
      verdictEl.style.borderColor = '#fed7aa';
      verdictEl.style.background = '#fff7ed';
    } else if (m.profitMargin > 6) {
      const saved44ad = Math.max(0, regAnnualAdv - tax44ad);
      verdictEl.textContent = 'Sec 44AD (6% Digital) Wins — Eligible (≤ ₹3 Cr): Presumptive tax is ' + txFmtInr(tax44ad) + '/yr vs ' + txFmtInr(regAnnualAdv) + '/yr under Regular Books (' + m.profitMargin + '% margin), saving ' + txFmtInr(saved44ad) + '/yr with no Sec 44AB audit.';
      verdictEl.style.borderColor = '#a7f3d0';
      verdictEl.style.background = '#ecfdf5';
    } else {
      const savedReg = Math.max(0, tax44ad - regAnnualAdv);
      verdictEl.textContent = 'Regular Books Lower (Eligible ≤ ₹3 Cr): At ' + m.profitMargin + '% net margin, Regular Books tax (' + txFmtInr(regAnnualAdv) + '/yr) is ' + txFmtInr(savedReg) + '/yr lower than Sec 44AD 6% (' + txFmtInr(tax44ad) + '/yr); declaring under 6% requires books & Sec 44AB audit.';
      verdictEl.style.borderColor = '#bfdbfe';
      verdictEl.style.background = '#eff6ff';
    }
  }

  const advGuardEl = document.getElementById('tpAdvanceTaxGuard');
  if (advGuardEl) {
    const modeLabel = m.use44adActive
      ? 'Sec 44AD 6% Digital Deemed Profit'
      : (m.use44adRequested && !m.eligible44ad
        ? 'Regular Books (' + m.profitMargin + '% margin — >₹3 Cr 44AD cap)'
        : 'Regular Books (' + m.profitMargin + '% margin)');
    const interestNote = m.annualAdvanceTax >= 10000
      ? 'Annual Sec 234B/234C interest saved: ' + txFmtInr(m.annual234bcSaved) + '/yr (' + txFmtInr(m.sec234cInterestSaved) + ' Sec 234C 5.05% + ' + txFmtInr(m.sec234bInterestSaved) + ' Sec 234B 4% Apr-Jul).'
      : 'Below ₹10,000 Sec 208 threshold — ₹0 Sec 234B/234C advance-tax interest.';
    const dec15DueNote = m.advPaidYtd > 0
      ? 'Net Due by Dec 15 (after ' + txFmtInr(m.advPaidYtd) + ' YTD paid): ' + txFmtInr(m.dec15NetDueNow) + (m.q3Sec234cPenalty > 0 ? ' (avoids ' + txFmtInr(m.q3Sec234cPenalty) + ' Q3 Sec 234C @ 3%).' : ' (Q3 75% target met!).')
      : 'Net Due by Dec 15: ' + txFmtInr(m.dec15NetDueNow) + (m.q3Sec234cPenalty > 0 ? ' (avoids ' + txFmtInr(m.q3Sec234cPenalty) + ' Q3 Sec 234C 1%/mo × 3 mos).' : '.');
    advGuardEl.textContent = 'Advance Tax (Sec 234B/234C) Reserve Guard [' + modeLabel + ']: Ring-fence ' + txFmtInr(m.advanceTaxReserve) + '/mo (' + txFmtInr(m.quarterlyAdvanceTax) + '/qtr). Dec 15 (75% cum.): ' + txFmtInr(m.dec15Cumulative) + ' | ' + dec15DueNote + ' Mar 15 (100%): ' + txFmtInr(m.mar15Cumulative) + '. ' + interestNote;
    advGuardEl.style.borderColor = m.annualAdvanceTax >= 10000 ? '#a7f3d0' : 'var(--border)';
    advGuardEl.style.background = m.annualAdvanceTax >= 10000 ? '#ecfdf5' : '#f8fafc';
  }

  const rule86bEl = document.getElementById('tpRule86bGuard');
  if (rule86bEl) {
    const rule86bApplies = m.sales > 5000000;
    const rule86bFloor = rule86bApplies ? (m.grossOutputGst * 0.01) : 0;
    const rule86bExtra = rule86bApplies ? Math.max(0, rule86bFloor - m.netGstCash) : 0;
    if (!rule86bApplies) {
      rule86bEl.textContent = 'CGST Rule 86B Guard (1% Cash GST Rule): Inactive — monthly taxable turnover (' + txFmtInr(m.sales) + ') is within the ₹50,00,000/month threshold, so 100% of output GST can be offset via valid ITC.';
      rule86bEl.style.borderColor = 'var(--border)';
      rule86bEl.style.background = '#f8fafc';
    } else if (rule86bExtra > 0.5) {
      rule86bEl.textContent = 'CGST Rule 86B Triggered (>₹50L/mo): ITC can offset max 99% of output GST (' + txFmtInr(m.grossOutputGst) + '). Keep ' + txFmtInr(rule86bFloor) + ' (1% floor) in cash — you owe ' + txFmtInr(rule86bExtra) + ' extra cash GST on the 20th despite excess ITC (unless >₹1L Income Tax/Refund exemption applies).';
      rule86bEl.style.borderColor = '#fecaca';
      rule86bEl.style.background = '#fef2f2';
    } else {
      rule86bEl.textContent = 'CGST Rule 86B Compliant (>₹50L/mo): Your net cash GST (' + txFmtInr(m.netGstCash) + ') already exceeds the 1% mandatory cash floor (' + txFmtInr(rule86bFloor) + ').';
      rule86bEl.style.borderColor = '#a7f3d0';
      rule86bEl.style.background = '#ecfdf5';
    }
  }

  const badgeEl = document.getElementById('txComplianceBadge');
  if (badgeEl) {
    badgeEl.textContent = m.complianceBadge;
    badgeEl.style.color = m.badgeColor;
  }

  const guardEl = document.getElementById('tpLatePenaltyGuard');
  if (guardEl) {
    if (m.netGstCash > 0.5) {
      guardEl.textContent = 'GSTR-3B Late-Filing & Rule 88C Guard: Delaying past the 20th costs ' + txFmtInr(m.dailySec50Interest) + '/day (18% p.a. Sec 50 interest) + ₹50/day late fee = ' + txFmtInr(m.penalty15Days) + ' for a 15-day delay. Hold a 20% GSTR-2B supplier mismatch reserve of ' + txFmtInr(m.rule88cBuffer) + ' (total safe GST buffer: ' + txFmtInr(m.safeGstBuffer) + ').';
      guardEl.style.borderColor = '#fed7aa';
      guardEl.style.background = '#fff7ed';
    } else {
      guardEl.textContent = 'GSTR-3B Late-Filing & Rule 88C Guard: ₹0 net cash GST (₹0 Sec 50 interest), but late filing still triggers ₹20/day Nil-return late fee (₹300 for 15 days). Hold a 20% GSTR-2B supplier mismatch reserve of ' + txFmtInr(m.rule88cBuffer) + ' against Rule 88C / DRC-01C notices.';
      guardEl.style.borderColor = '#bfdbfe';
      guardEl.style.background = '#eff6ff';
    }
  }

  const threshEl = document.getElementById('tpThresholdGuard');
  if (threshEl) {
    const irnStatus = m.eInvoiceTriggered
      ? 'E-Invoicing (IRN) TRIGGERED (≥ ₹5 Cr/yr — mandatory IRN + QR on B2B bills)'
      : 'Below ₹5 Cr B2B E-Invoicing trigger (' + txFmtInr(Math.max(0, 50000000 - m.annualSales)) + ' headroom)';
    const compStatus = m.compositionCapExceeded
      ? 'Above ₹1.5 Cr Composition cap (Regular GST mandatory)'
      : (m.mktShare > 0 ? 'Under ₹1.5 Cr cap, but e-commerce sales require Regular GST' : 'Eligible for ₹1.5 Cr Composition cap');
    const mktLine = m.mktShare > 0
      ? 'Marketplace Cash-Block (' + m.mktShare + '% = ' + txFmtInr(m.mktMonthlySales) + '/mo): ' + txFmtInr(m.sec194oTds) + ' Sec 194-O TDS (0.1%) + ' + txFmtInr(m.gstTcs) + ' GST TCS (0.5%) = ' + txFmtInr(m.mktCashBlock) + '/mo (' + txFmtInr(m.mktCashBlock * 12) + '/yr).'
      : 'Marketplace Cash-Block: ₹0/mo (0% marketplace share).';
    threshEl.textContent = 'Annualised Turnover Guard (' + txFmtInr(m.annualSales) + '/yr): ' + irnStatus + ' | ' + compStatus + '. ' + mktLine;
    threshEl.style.borderColor = m.eInvoiceTriggered ? '#fed7aa' : 'var(--border)';
    threshEl.style.background = m.eInvoiceTriggered ? '#fff7ed' : '#f8fafc';
  }

  const compEl = document.getElementById('tpCompositionGuard');
  if (compEl) {
    const absMo = txFmtInr(Math.abs(m.compMonthlyDelta));
    const absYr = txFmtInr(Math.abs(m.compAnnualDelta));
    if (m.sales <= 0) {
      compEl.textContent = 'GST Composition (1%) vs Regular ITC Guard: Enter monthly taxable sales to compare 1% Composition turnover tax (₹0 ITC) against Regular GST net cash outflow.';
      compEl.style.borderColor = 'var(--border)';
      compEl.style.background = '#f8fafc';
    } else if (m.compVerdict === 'ELIGIBLE FOR 1% COMPOSITION') {
      compEl.textContent = 'GST Composition (1%) vs Regular ITC Guard [' + m.compVerdict + ']: 1% Composition costs ' + txFmtInr(m.compTurnoverTaxMonth) + '/mo (' + txFmtInr(m.compTurnoverTaxYear) + '/yr, ₹0 ITC) vs Regular GST cash of ' + txFmtInr(m.netGstCash) + '/mo (+' + txFmtInr(m.claimableItc) + ' ITC recovered) — saving ' + absMo + '/mo (' + absYr + '/yr). Break-even ITC needed to beat 1%: ' + txFmtInr(m.compBreakEvenItc) + '/mo. Note: Valid only for intrastate retail/goods (0% marketplace, 0% interstate B2B/B2C).';
      compEl.style.borderColor = '#a7f3d0';
      compEl.style.background = '#ecfdf5';
    } else {
      const reason = m.compositionCapExceeded
        ? 'Ineligible (> ₹1.5 Cr/yr turnover cap)'
        : (m.mktShare > 0
          ? 'Ineligible (' + m.mktShare + '% marketplace share blocks Sec 10 Composition)'
          : 'Regular ITC beats 1% Composition');
      const deltaLine = m.compMonthlyDelta > 0.5
        ? '1% Composition (' + txFmtInr(m.compTurnoverTaxMonth) + '/mo) would save ' + absMo + '/mo (' + absYr + '/yr) on cash, but Sec 10 bars interstate/marketplace/above-₹1.5 Cr sellers.'
        : '1% Composition (' + txFmtInr(m.compTurnoverTaxMonth) + '/mo, ₹0 ITC) costs +' + absMo + '/mo (+' + absYr + '/yr) MORE than Regular GST (' + txFmtInr(m.netGstCash) + '/mo cash + ' + txFmtInr(m.claimableItc) + ' ITC recovered).';
      compEl.textContent = 'GST Composition (1%) vs Regular ITC Guard [' + m.compVerdict + ' — ' + reason + ']: ' + deltaLine + ' Break-even ITC threshold: ' + txFmtInr(m.compBreakEvenItc) + '/mo.';
      compEl.style.borderColor = '#bfdbfe';
      compEl.style.background = '#eff6ff';
    }
  }

  const trapEl = document.getElementById('tpItcTrapGuard');
  if (trapEl) {
    if (m.isInvertedDuty && m.closingCredit > 0.5) {
      trapEl.textContent = 'Inverted-Duty & GSTR-2B Trap (HIGH RISK): Input rate (' + m.inRate + '%) exceeds Output (' + m.outRate + '% by +' + m.rateSpread + '% pts), piling ' + txFmtInr(m.closingCredit) + '/mo in Credit Ledger plus ' + txFmtInr(m.blockedItcAmt) + '/mo Rule 36(4) disallowed ITC = ' + txFmtInr(m.monthlyTrappedGst) + '/mo (' + txFmtInr(m.annualTrappedGst) + '/yr) trapped. Extra GSTR-3B cash outflow: ' + txFmtInr(m.extraCashOutflowMonth) + '/mo (' + txFmtInr(m.extraCashOutflowYear) + '/yr). CA Action: Sec 54(3) refunds exclude 18% ad/courier input services — reconcile GSTR-2B before the 14th and hold vendor GST until matched.';
      trapEl.style.borderColor = '#fecaca';
      trapEl.style.background = '#fef2f2';
    } else if (m.blockedItcAmt > 0.5 || m.isInvertedDuty) {
      trapEl.textContent = 'Inverted-Duty & GSTR-2B Trap (' + (m.isInvertedDuty ? 'INVERTED SLAB +' + m.rateSpread + '% pts' : '2B MISMATCH') + '): ' + txFmtInr(m.blockedItcAmt) + '/mo (' + txFmtInr(m.blockedItcAmt * 12) + '/yr) ITC disallowed under Rule 36(4) supplier non-filing, forcing ' + txFmtInr(m.extraCashOutflowMonth) + '/mo (' + txFmtInr(m.extraCashOutflowYear) + '/yr) extra GSTR-3B cash outflow. CA Action: Withhold 18% GST on non-compliant vendor bills until reflected in GSTR-2B.';
      trapEl.style.borderColor = '#fed7aa';
      trapEl.style.background = '#fff7ed';
    } else {
      trapEl.textContent = 'Inverted-Duty & GSTR-2B Trap (CLEAR): ₹0 Rule 36(4) blocked ITC and ₹0 inverted-duty credit lockup (' + m.inRate + '% input vs ' + m.outRate + '% output). CA Action: Maintain monthly GSTR-2B reconciliation before filing GSTR-3B on the 20th.';
      trapEl.style.borderColor = '#a7f3d0';
      trapEl.style.background = '#ecfdf5';
    }
  }

  const noteEl = document.getElementById('txActionNote');
  if (noteEl) {
    if (m.netGstCash <= 0.5) {
      noteEl.textContent = 'Your claimable ITC + opening ledger fully covers Output GST, leaving ' + txFmtInr(m.closingCredit) + ' carry-forward. Ring-fence ' + txFmtInr(m.advanceTaxReserve) + ' for quarterly Advance Tax.';
    } else {
      noteEl.textContent = 'Set aside ' + txFmtInr(m.taxAmtCash) + ' this month (' + txFmtInr(m.netGstCash) + ' GSTR-3B due by the 20th + ' + txFmtInr(m.advanceTaxReserve) + ' Advance Tax reserve). Reconcile ' + txFmtInr(m.blockedItcAmt) + ' in GSTR-2B mismatches.';
    }
  }
}

function getSavedTaxPulseEstimates() {
  try {
    const raw = localStorage.getItem(TX_SAVED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.slice(0, 8);
    }
  } catch (e) {}
  return [];
}

function renderSavedTaxPulseBar() {
  const container = document.getElementById('txSavedList');
  const clearBtn = document.getElementById('txClearSavedBtn');
  if (!container) return;
  const list = getSavedTaxPulseEstimates();
  if (clearBtn) clearBtn.style.display = list.length ? 'inline-flex' : 'none';
  if (!list.length) {
    container.innerHTML = '<span class="muted" style="font-size:0.76rem;">No saved months yet. Click "+ Save Month Estimate" to track GSTR-3B &amp; Advance Tax reserves.</span>';
    return;
  }
  container.innerHTML = list.map((item, idx) => {
    const label = escapeHtml(item.label || 'Month Estimate');
    const total = escapeHtml(txFmtInr(item.taxAmtCash || 0));
    return `<span class="bf-saved-chip" onclick="loadTaxPulseEstimate(${idx})" title="Click to load estimate">${label} &bull; ${total} <button type="button" class="bf-chip-del" aria-label="Delete saved estimate" onclick="deleteTaxPulseEstimate(${idx}, event)">&times;</button></span>`;
  }).join('');
}

function saveTaxPulseEstimate() {
  const m = computeTaxPulseMetrics();
  const list = getSavedTaxPulseEstimates();
  const existingIdx = list.findIndex(x => (x.label || '').toLowerCase() === m.label.toLowerCase());
  const entry = {
    label: m.label, sales: m.sales, outRate: m.outRate, purchases: m.purchases,
    inRate: m.inRate, blockedPct: m.blockedPct, creditBal: m.creditBal,
    profitMargin: m.profitMargin, incomeTaxRate: m.incomeTaxRate, mktShare: m.mktShare, use44ad: m.use44adRequested,
    taxAmtCash: Math.round(m.taxAmtCash),
    compVerdict: m.compVerdict, compMonthlyDelta: Math.round(m.compMonthlyDelta), compAnnualDelta: Math.round(m.compAnnualDelta),
    savedAt: Date.now()
  };
  if (existingIdx >= 0) list.splice(existingIdx, 1);
  list.unshift(entry);
  try {
    localStorage.setItem(TX_SAVED_KEY, JSON.stringify(list.slice(0, 8)));
  } catch (e) {}
  renderSavedTaxPulseBar();
}

function loadTaxPulseEstimate(idx) {
  const list = getSavedTaxPulseEstimates();
  const item = list[idx];
  if (!item) return;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el && v !== undefined) el.value = v; };
  setVal('txLabel', item.label);
  setVal('txSales', item.sales);
  setVal('txOutRate', item.outRate);
  setVal('txPurchases', item.purchases);
  setVal('txInRate', item.inRate);
  setVal('txBlockedPct', item.blockedPct);
  setVal('txCreditBal', item.creditBal);
  setVal('txProfitMargin', item.profitMargin);
  setVal('txIncomeTaxRate', item.incomeTaxRate);
  if (item.mktShare !== undefined) setVal('txMktShare', item.mktShare);
  const use44adEl = document.getElementById('txUse44ad');
  if (use44adEl) use44adEl.checked = !!item.use44ad;
  document.querySelectorAll('.tx-preset-btn').forEach(b => b.classList.remove('active'));
  calcTaxPulse();
}

function deleteTaxPulseEstimate(idx, ev) {
  if (ev) ev.stopPropagation();
  const list = getSavedTaxPulseEstimates();
  list.splice(idx, 1);
  try {
    localStorage.setItem(TX_SAVED_KEY, JSON.stringify(list));
  } catch (e) {}
  renderSavedTaxPulseBar();
}

function clearTaxPulseSaved() {
  try {
    localStorage.removeItem(TX_SAVED_KEY);
  } catch (e) {}
  renderSavedTaxPulseBar();
}

function exportTaxPulseCsv() {
  const saved = getSavedTaxPulseEstimates();
  const m = computeTaxPulseMetrics();
  const items = saved.length ? saved : [m];
  const headers = [
    'Business / Month Label', 'Taxable Sales (INR)', 'Output GST (%)', 'Eligible Purchases + Ads (INR)',
    'Input GST (%)', 'Blocked GSTR-2B ITC (%)', 'Opening Credit Ledger (INR)',
    'Gross Output GST (INR)', 'Claimable ITC (INR)', 'Net GSTR-3B Cash Payable (INR)',
    'Sec 44AD 6% Active', 'Monthly Advance Tax Reserve (INR)', 'Quarterly Advance Tax Set-Aside (INR)',
    'Dec 15 Cumulative (75%) (INR)', 'Mar 15 Cumulative (100%) (INR)', 'Sec 234B/234C Interest Saved (INR)',
    'Total Monthly Tax Cash Set-Aside (INR)',
    'Extra Cash Outflow from Blocked ITC (INR)', 'Monthly Trapped ITC + Blocked Leak (INR)',
    'Composition 1% Tax (INR)', 'Composition vs Regular Monthly Delta (INR)', 'Composition vs Regular Annual Delta (INR)', 'Composition Scheme Verdict',
    'ITC Shield Ratio (%)', 'Compliance Status'
  ];
  const rows = [headers.map(escapeCsvCell).join(',')];
  items.forEach(item => {
    const s = Math.max(0, parseFloat(item.sales) || 0);
    const orate = Math.max(0, Math.min(28, parseFloat(item.outRate) || 0));
    const p = Math.max(0, parseFloat(item.purchases) || 0);
    const irate = Math.max(0, Math.min(28, parseFloat(item.inRate) || 0));
    const bpct = Math.max(0, Math.min(100, parseFloat(item.blockedPct) || 0));
    const cb = Math.max(0, parseFloat(item.creditBal) || 0);
    const pm = Math.max(0, Math.min(100, parseFloat(item.profitMargin) || 0));
    const itr = Math.max(0, Math.min(45, parseFloat(item.incomeTaxRate) || 0));

    const gOut = s * (orate / 100);
    const cItc = p * (irate / 100) * (1 - bpct / 100);
    const avail = cItc + cb;
    const netGst = Math.max(0, gOut - avail);
    const item44ad = !!(item.use44ad !== undefined ? item.use44ad : item.use44adRequested) && (s * 12 > 0 && s * 12 <= 30000000);
    const effPm = item44ad ? 6 : pm;
    const advTax = Math.max(0, s * (effPm / 100) * (itr / 100));
    const annAdvTax = advTax * 12;
    const qtrAdvTax = annAdvTax / 4;
    const dec15Cum = annAdvTax * 0.75;
    const mar15Cum = annAdvTax;
    const saved234bc = annAdvTax >= 10000 ? annAdvTax * 0.0905 : 0;
    const totCash = netGst + advTax;
    const rawIn = p * (irate / 100);
    const blkAmt = rawIn - cItc;
    const closeCred = Math.max(0, avail - gOut);
    const extraCash = Math.max(0, netGst - Math.max(0, gOut - (rawIn + cb)));
    const trappedGst = blkAmt + closeCred;
    const shield = gOut > 0 ? Math.min(100, (avail / gOut) * 100) : 0;
    const status = netGst <= 0.5 ? 'ITC Surplus — ₹0 GST Cash' : (shield >= 50 ? 'Balanced GSTR-3B Outflow' : 'High Cash GST Outflow');
    const ms = Math.max(0, Math.min(100, parseFloat(item.mktShare) || 0));
    const compTax = s * 0.01;
    const compDeltaMo = netGst - compTax;
    const compDeltaYr = compDeltaMo * 12;
    const compOk = s > 0 && (s * 12) <= 15000000 && ms === 0 && compDeltaMo > 0.5;
    const compVerd = compOk ? 'ELIGIBLE FOR 1% COMPOSITION' : 'STAY REGULAR (ITC)';

    rows.push([
      item.label || 'Month Estimate', Math.round(s), orate, Math.round(p), irate, bpct, Math.round(cb),
      Math.round(gOut), Math.round(cItc), Math.round(netGst), (item44ad ? 'Yes (6%)' : 'No'),
      Math.round(advTax), Math.round(qtrAdvTax), Math.round(dec15Cum), Math.round(mar15Cum), Math.round(saved234bc), Math.round(totCash),
      Math.round(extraCash), Math.round(trappedGst),
      Math.round(compTax), Math.round(compDeltaMo), Math.round(compDeltaYr), compVerd,
      shield.toFixed(1), status
    ].map(escapeCsvCell).join(','));
  });
  const csvContent = '\uFEFF' + rows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kitedesk-taxpulse-reserve.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function buildTaxPulseBriefText(m) {
  const annualAdv = m.advanceTaxReserve * 12;
  return [
    'GST & Advance Tax Reserve Brief — ' + m.label + ' (TaxPulse by KiteDesk)',
    'Taxable Sales: ' + txFmtInr(m.sales) + ' @ ' + m.outRate + '% -> Gross Output GST: ' + txFmtInr(m.grossOutputGst),
    'Eligible Purchases & Ads: ' + txFmtInr(m.purchases) + ' @ ' + m.inRate + '% (Blocked GSTR-2B: ' + m.blockedPct + '%) -> Claimable ITC: ' + txFmtInr(m.claimableItc),
    'Opening Credit Ledger: ' + txFmtInr(m.creditBal) + ' | ITC Shield Ratio: ' + m.itcShieldRatio.toFixed(1) + '% (' + m.complianceBadge + ')',
    'Net GSTR-3B Cash Payable: ' + txFmtInr(m.netGstCash) + ' | Monthly Advance Tax Reserve: ' + txFmtInr(m.advanceTaxReserve),
    'Total Monthly Tax Cash Set-Aside: ' + txFmtInr(m.taxAmtCash) + ' | Closing Credit Carry-Forward: ' + txFmtInr(m.closingCredit),
    'Annualized Sec 208 Advance Tax (' + txFmtInr(annualAdv) + '): Jun 15 (15%) ' + txFmtInr(annualAdv * 0.15) + ' | Sep 15 (45%) ' + txFmtInr(annualAdv * 0.45) + ' | Dec 15 (75%) ' + txFmtInr(annualAdv * 0.75) + ' | Mar 15 (100%) ' + txFmtInr(annualAdv)
  ,
    'Sec 44AD (6% Digital) vs Regular Books: ' + (document.getElementById('tx44adVerdict')?.textContent || ''),
    (document.getElementById('tpAdvanceTaxGuard')?.textContent || ''),
    (document.getElementById('tpLatePenaltyGuard')?.textContent || ''),
    (document.getElementById('tpThresholdGuard')?.textContent || ''),
    (document.getElementById('tpCompositionGuard')?.textContent || ''),
    (document.getElementById('tpItcTrapGuard')?.textContent || '')
  ].filter(Boolean).join('\n');
}

function copyTaxPulseBrief(btn) {
  const m = computeTaxPulseMetrics();
  copyWithFallback(buildTaxPulseBriefText(m), btn);
}

function openTaxPulseWhatsAppBrief() {
  const m = computeTaxPulseMetrics();
  const url = 'https://wa.me/?text=' + encodeURIComponent(buildTaxPulseBriefText(m));
  window.open(url, '_blank', 'noopener,noreferrer');
}

let txSimBaseline = null;

function simulateTaxPulseItcCleanup() {
  const bpEl = document.getElementById('txBlockedPct');
  if (!bpEl) return;

  if (!txSimBaseline) {
    const baseM = computeTaxPulseMetrics();
    txSimBaseline = {
      blockedPct: baseM.blockedPct,
      netGstCash: baseM.netGstCash,
      claimableItc: baseM.claimableItc,
      closingCredit: baseM.closingCredit
    };
  }

  bpEl.value = 0;
  calcTaxPulse();
  const simM = computeTaxPulseMetrics();
  const monthlyCashSaved = Math.max(0, txSimBaseline.netGstCash - simM.netGstCash);
  const annualCashSaved = monthlyCashSaved * 12;
  const itcReclaimed = Math.max(0, simM.claimableItc - txSimBaseline.claimableItc);

  const banner = document.getElementById('txSimBanner');
  const resetBtn = document.getElementById('txSimResetBtn');
  if (banner) {
    banner.style.display = 'block';
    banner.textContent = 'GSTR-2B Cleanup Active (0% Blocked ITC): Reclaims ' + txFmtInr(itcReclaimed) + '/month in vendor ITC. Net GSTR-3B cash drops from ' + txFmtInr(txSimBaseline.netGstCash) + ' to ' + txFmtInr(simM.netGstCash) + ' — saving ' + txFmtInr(monthlyCashSaved) + '/month (' + txFmtInr(annualCashSaved) + '/year).';
  }
  if (resetBtn) resetBtn.style.display = 'inline-flex';
}

function resetTaxPulseSim() {
  if (!txSimBaseline) return;
  const bpEl = document.getElementById('txBlockedPct');
  if (bpEl) bpEl.value = txSimBaseline.blockedPct;
  txSimBaseline = null;

  const banner = document.getElementById('txSimBanner');
  const resetBtn = document.getElementById('txSimResetBtn');
  if (banner) {
    banner.style.display = 'none';
    banner.textContent = '';
  }
  if (resetBtn) resetBtn.style.display = 'none';
  calcTaxPulse();
}


/* === RetainPulse — Indian D2C Customer LTV, Repeat-Rate & WhatsApp Retention ROI === */
const RP_SAVED_KEY = 'rp_saved_cohorts';
const RP_PRESETS = {
  skincare_refill: {
    label: 'Skincare Refill (45d)',
    newBuyers: 500,
    order1Aov: 1199,
    marginPct: 68,
    cac: 650,
    retentionSpend: 18000,
    repeatRate: 28,
    repeatOrders: 2.2,
    repeatAov: 1349,
    waMsgsPerMonth: 4,
    referralSharePct: 12,
    referralReward: 200,
    subSharePct: 25,
    subMonthlyChurnPct: 12,
    subPerkInr: 100,
    dormantPool: 1200,
    winbackVoucher: 150
  },
  specialty_coffee: {
    label: 'Specialty Coffee (30d)',
    newBuyers: 650,
    order1Aov: 699,
    marginPct: 56,
    cac: 340,
    retentionSpend: 15000,
    repeatRate: 36,
    repeatOrders: 3.1,
    repeatAov: 749,
    waMsgsPerMonth: 3,
    referralSharePct: 16,
    referralReward: 150,
    subSharePct: 35,
    subMonthlyChurnPct: 10,
    subPerkInr: 60,
    dormantPool: 1800,
    winbackVoucher: 100
  },
  apparel_footwear: {
    label: 'Apparel / Footwear (90d)',
    newBuyers: 450,
    order1Aov: 1899,
    marginPct: 58,
    cac: 780,
    retentionSpend: 16000,
    repeatRate: 19,
    repeatOrders: 1.5,
    repeatAov: 1999,
    waMsgsPerMonth: 2,
    referralSharePct: 8,
    referralReward: 250,
    subSharePct: 8,
    subMonthlyChurnPct: 18,
    subPerkInr: 150,
    dormantPool: 900,
    winbackVoucher: 200
  }
};

function applyRetainPulsePreset(key, btn) {
  const p = RP_PRESETS[key];
  if (!p) return;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el && v !== undefined) el.value = v; };
  setVal('rpLabel', p.label);
  setVal('rpNewBuyers', p.newBuyers);
  setVal('rpOrder1Aov', p.order1Aov);
  setVal('rpMarginPct', p.marginPct);
  setVal('rpCac', p.cac);
  setVal('rpRetentionSpend', p.retentionSpend);
  setVal('rpRepeatRate', p.repeatRate);
  setVal('rpRepeatOrders', p.repeatOrders);
  setVal('rpRepeatAov', p.repeatAov);
  setVal('rpWaMsgsPerMonth', p.waMsgsPerMonth);
  setVal('rpReferralSharePct', p.referralSharePct !== undefined ? p.referralSharePct : 12);
  setVal('rpReferralReward', p.referralReward !== undefined ? p.referralReward : 200);
  setVal('rpSubSharePct', p.subSharePct !== undefined ? p.subSharePct : 25);
  setVal('rpSubMonthlyChurnPct', p.subMonthlyChurnPct !== undefined ? p.subMonthlyChurnPct : 12);
  setVal('rpSubPerkInr', p.subPerkInr !== undefined ? p.subPerkInr : 100);
  setVal('rpDormantPool', p.dormantPool !== undefined ? p.dormantPool : 1200);
  setVal('rpWinbackVoucher', p.winbackVoucher !== undefined ? p.winbackVoucher : 150);
  document.querySelectorAll('.rp-preset-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  calcRetainPulse();
}

function rpFmtInr(n) {
  const v = Number.isFinite(n) ? n : 0;
  const sign = v < 0 ? '-' : '';
  return sign + '\u20b9' + Math.round(Math.abs(v)).toLocaleString('en-IN');
}

function computeRetainPulseMetrics(overrideRepeatRate) {
  const label = (document.getElementById('rpLabel')?.value || 'Skincare Refill (45d)').trim();
  const newBuyers = Math.max(1, parseFloat(document.getElementById('rpNewBuyers')?.value) || 0);
  const order1Aov = Math.max(0, parseFloat(document.getElementById('rpOrder1Aov')?.value) || 0);
  const marginPct = Math.max(0, Math.min(100, parseFloat(document.getElementById('rpMarginPct')?.value) || 0));
  const rawRepeat = overrideRepeatRate !== undefined ? overrideRepeatRate : (parseFloat(document.getElementById('rpRepeatRate')?.value) || 0);
  const repeatRate = Math.max(0, Math.min(100, rawRepeat));
  const repeatOrders = Math.max(0, parseFloat(document.getElementById('rpRepeatOrders')?.value) || 0);
  const repeatAov = Math.max(0, parseFloat(document.getElementById('rpRepeatAov')?.value) || 0);
  const cac = Math.max(0, parseFloat(document.getElementById('rpCac')?.value) || 0);
  const retentionSpend = Math.max(0, parseFloat(document.getElementById('rpRetentionSpend')?.value) || 0);
  const rawWaMsgs = parseFloat(document.getElementById('rpWaMsgsPerMonth')?.value);
  const waMsgsPerMonth = Math.max(0, Math.min(30, Number.isFinite(rawWaMsgs) ? rawWaMsgs : 4));
  const rawRefShare = parseFloat(document.getElementById('rpReferralSharePct')?.value);
  const referralSharePct = Math.max(0, Math.min(100, Number.isFinite(rawRefShare) ? rawRefShare : 12));
  const rawRefReward = parseFloat(document.getElementById('rpReferralReward')?.value);
  const referralReward = Math.max(0, Math.min(5000, Number.isFinite(rawRefReward) ? rawRefReward : 200));
  const rawSubShare = parseFloat(document.getElementById('rpSubSharePct')?.value);
  const subSharePct = Math.max(0, Math.min(100, Number.isFinite(rawSubShare) ? rawSubShare : 25));
  const rawSubChurn = parseFloat(document.getElementById('rpSubMonthlyChurnPct')?.value);
  const subMonthlyChurnPct = Math.max(1, Math.min(50, Number.isFinite(rawSubChurn) ? rawSubChurn : 12));
  const rawSubPerk = parseFloat(document.getElementById('rpSubPerkInr')?.value);
  const subPerkInr = Math.max(0, Math.min(2000, Number.isFinite(rawSubPerk) ? rawSubPerk : 100));
  const rawDormant = parseFloat(document.getElementById('rpDormantPool')?.value);
  const dormantPool = Math.max(0, Number.isFinite(rawDormant) ? rawDormant : 1200);
  const rawWinbackV = parseFloat(document.getElementById('rpWinbackVoucher')?.value);
  const winbackVoucher = Math.max(0, Math.min(2000, Number.isFinite(rawWinbackV) ? rawWinbackV : 150));

  const mFrac = marginPct / 100;
  const rFrac = repeatRate / 100;

  const order1GrossContribPerBuyer = order1Aov * mFrac;
  const repeatGrossContribPerBuyer = rFrac * repeatOrders * repeatAov * mFrac;
  const grossLtv12m = order1GrossContribPerBuyer + repeatGrossContribPerBuyer;
  const retentionPerBuyer = retentionSpend / newBuyers;
  const netLtv12m = grossLtv12m - cac - retentionPerBuyer;

  const ltvCacRatio = cac > 0 ? (grossLtv12m / cac) : (grossLtv12m > 0 ? 99.9 : 0);

  const order1NetProfit = (order1GrossContribPerBuyer - cac) * newBuyers;
  const repeatContribProfit = repeatGrossContribPerBuyer * newBuyers;
  const netCohortProfit = order1NetProfit + repeatContribProfit - retentionSpend;

  const totalPositiveProfit = Math.max(0, order1NetProfit) + Math.max(0, repeatContribProfit);
  const order1SharePct = totalPositiveProfit > 0 ? (Math.max(0, order1NetProfit) / totalPositiveProfit) * 100 : 0;
  const repeatSharePct = totalPositiveProfit > 0 ? (Math.max(0, repeatContribProfit) / totalPositiveProfit) * 100 : 0;

  const retentionRoi = retentionSpend > 0 ? (repeatContribProfit / retentionSpend) : (repeatContribProfit > 0 ? 99.9 : 0);

  // +5% repeat rate uplift math
  const upliftRate = Math.min(100, repeatRate + 5);
  const upliftRepeatContrib = (upliftRate / 100) * repeatOrders * repeatAov * mFrac * newBuyers;
  const upliftMonthlyProfit = Math.max(0, upliftRepeatContrib - repeatContribProfit);
  const upliftAnnualProfit = upliftMonthlyProfit * 12;

  let verdict = 'Healthy LTV:CAC (>3.0x)';
  let verdictColor = '#059669';
  if (netCohortProfit < 0) {
    verdict = 'Loss-Making Cohort';
    verdictColor = '#dc2626';
  } else if (ltvCacRatio < 2.0) {
    verdict = 'Thin LTV:CAC (<2.0x)';
    verdictColor = '#d97706';
  } else if (ltvCacRatio < 3.0) {
    verdict = 'Payback Watch (2-3x)';
    verdictColor = '#0284c7';
  }

  const cacGapPerBuyer = Math.max(0, cac - order1GrossContribPerBuyer);
  const monthlyRepeatContribPerBuyer = repeatGrossContribPerBuyer / 12;
  let paybackMonths = 0;
  let paybackLabel = 'Order 1 (0.0 mo)';
  if (cacGapPerBuyer > 0) {
    if (monthlyRepeatContribPerBuyer > 0) {
      paybackMonths = cacGapPerBuyer / monthlyRepeatContribPerBuyer;
      paybackLabel = paybackMonths.toFixed(1) + ' mo' + (paybackMonths > 12 ? ' (>12m Watch)' : '');
    } else {
      paybackMonths = 999;
      paybackLabel = 'Unrecovered (0 repeat)';
    }
  }

  const preRetentionCohortProfit = order1NetProfit + repeatContribProfit;
  const maxSafeMonthlyRetentionBudget = Math.max(0, preRetentionCohortProfit);
  const retainedBuyersCount = newBuyers * rFrac;
  const maxSafePerRetainedBuyer = retainedBuyersCount > 0 ? (maxSafeMonthlyRetentionBudget / retainedBuyersCount) : 0;
  const overRetentionCap = retentionSpend > maxSafeMonthlyRetentionBudget;

  const order1Revenue = newBuyers * order1Aov;
  const repeat90dOrders = Math.min(repeatOrders, Math.max(repeatOrders * 0.4, repeatOrders >= 1 ? 1 : repeatOrders));
  const repeat90dRevenue = newBuyers * rFrac * repeat90dOrders * repeatAov;
  const total90dRevenue = order1Revenue + repeat90dRevenue;
  const net90dCashFlow = (order1GrossContribPerBuyer * newBuyers) + (repeat90dRevenue * mFrac) - (cac * newBuyers) - retentionSpend;

  const WA_MSG_COST_INR = 0.9204; // Meta India ₹0.78 + 18% GST
  const activeRepeatBase = retainedBuyersCount * 12;
  const waMonthlyCost = activeRepeatBase * waMsgsPerMonth * WA_MSG_COST_INR;
  const optOutFatiguePct = waMsgsPerMonth === 0 ? 0 : (waMsgsPerMonth <= 2 ? 1.5 : (waMsgsPerMonth <= 4 ? 3.0 : Math.min(45, 3.0 + (waMsgsPerMonth - 4) * 3.5)));
  const fatigueLossMonthly = repeatContribProfit * (optOutFatiguePct / 100);
  const netIncrementalRepeatMonthly = repeatContribProfit - waMonthlyCost - fatigueLossMonthly;
  const netIncrementalRepeatAnnual = netIncrementalRepeatMonthly * 12;
  const waCadenceStatus = waMsgsPerMonth === 0 ? 'PAUSED' : (waMsgsPerMonth <= 4 ? 'OPTIMAL' : (waMsgsPerMonth <= 7 ? 'FATIGUE WATCH' : 'HIGH CHURN'));

  const referredNewBuyers = activeRepeatBase * (referralSharePct / 100);
  const totalAcquiredBuyers = newBuyers + referredNewBuyers;
  const paidAcqSpend = cac * newBuyers;
  const referralRewardCost = referredNewBuyers * referralReward;
  const blendedCac = totalAcquiredBuyers > 0 ? (paidAcqSpend + referralRewardCost) / totalAcquiredBuyers : cac;
  const blendedCacDropInr = Math.max(0, cac - blendedCac);
  const blendedCacDropPct = cac > 0 ? (blendedCacDropInr / cac) * 100 : 0;
  const referredOrder1NetProfit = referredNewBuyers * (order1GrossContribPerBuyer - referralReward);
  const netMonthlyProfitAfterReferrals = netCohortProfit + referredOrder1NetProfit;
  const referralGuardStatus = referralSharePct === 0
    ? 'PAUSED'
    : (referralReward > order1GrossContribPerBuyer || blendedCacDropInr <= 0
      ? 'REWARD > O1 MARGIN'
      : (blendedCacDropPct < 5 ? 'LOW LEVERAGE' : 'CAC OFFSET ACTIVE'));

  const activeSubscribers = retainedBuyersCount * (subSharePct / 100);
  const subChurnFrac = subMonthlyChurnPct / 100;
  const sub12mOrders = subChurnFrac > 0 ? (1 - Math.pow(1 - subChurnFrac, 12)) / subChurnFrac : 12;
  const subUnitContrib = (repeatAov * mFrac) - subPerkInr;
  const monthlyRecurringContrib = activeSubscribers * Math.max(0, subUnitContrib);
  const oneTimeBuyerLtv = order1GrossContribPerBuyer;
  const sub12mLtv = oneTimeBuyerLtv + (sub12mOrders * Math.max(0, subUnitContrib));
  const annualRecurringCashLift = monthlyRecurringContrib * 12;
  const subGuardStatus = subSharePct === 0
    ? 'PAUSED'
    : (subUnitContrib <= 0
      ? 'PERK > MARGIN'
      : (subMonthlyChurnPct > 18 ? 'CHURN WATCH' : 'AUTOPAY LOCKED'));

  const waWinbackMsgCost = Math.round(dormantPool * 2 * 0.9204);
  const winbackOrders = Math.round(dormantPool * 0.06);
  const winbackContribPerOrder = (repeatAov * mFrac) - winbackVoucher;
  const winbackNetProfit = Math.round((winbackOrders * winbackContribPerOrder) - waWinbackMsgCost);
  const winbackCpa = winbackOrders > 0 ? Math.round((waWinbackMsgCost + (winbackOrders * winbackVoucher)) / winbackOrders) : 0;
  const metaRetargetCpa = Math.round(cac * 0.55);

  return {
    label, newBuyers, order1Aov, marginPct, repeatRate, repeatOrders, repeatAov, cac, retentionSpend,
    waMsgsPerMonth, activeRepeatBase, waMonthlyCost, optOutFatiguePct, fatigueLossMonthly,
    netIncrementalRepeatMonthly, netIncrementalRepeatAnnual, waCadenceStatus,
    referralSharePct, referralReward, referredNewBuyers, totalAcquiredBuyers,
    referralRewardCost, blendedCac, blendedCacDropInr, blendedCacDropPct,
    referredOrder1NetProfit, netMonthlyProfitAfterReferrals, referralGuardStatus,
    subSharePct, subMonthlyChurnPct, subPerkInr,
    dormantPool, winbackVoucher, waWinbackMsgCost, winbackOrders, winbackContribPerOrder, winbackNetProfit, winbackCpa, metaRetargetCpa, activeSubscribers, sub12mOrders,
    subUnitContrib, monthlyRecurringContrib, oneTimeBuyerLtv, sub12mLtv,
    annualRecurringCashLift, subGuardStatus,
    grossLtv12m, netLtv12m, ltvCacRatio, order1NetProfit, repeatContribProfit, netCohortProfit,
    order1SharePct, repeatSharePct, retentionRoi, upliftMonthlyProfit, upliftAnnualProfit,
    paybackMonths, paybackLabel, maxSafeMonthlyRetentionBudget, maxSafePerRetainedBuyer, overRetentionCap,
    order1Revenue, repeat90dRevenue, total90dRevenue, net90dCashFlow,
    verdict, verdictColor
  };
}

function calcRetainPulse() {
  const m = computeRetainPulseMetrics();
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

  setTxt('rpLtv12m', rpFmtInr(m.netLtv12m));
  setTxt('rpLtvCacRatio', m.ltvCacRatio.toFixed(1) + 'x');
  setTxt('rpRetentionRoi', m.retentionRoi.toFixed(1) + 'x');
  setTxt('rpOrder1Profit', rpFmtInr(m.order1NetProfit));
  setTxt('rpRepeatProfit', rpFmtInr(m.repeatContribProfit));
  setTxt('rpProfitSplitPct', Math.round(m.order1SharePct) + '% Order-1 / ' + Math.round(m.repeatSharePct) + '% Repeat');
  setTxt('rpNetCohortProfit', rpFmtInr(m.netCohortProfit));
  setTxt('rpUpliftPreview', '+' + rpFmtInr(m.upliftMonthlyProfit) + '/mo (+' + rpFmtInr(m.upliftAnnualProfit) + '/yr)');
  setTxt('rpPaybackMonths', m.paybackLabel);
  const guardrailEl = document.getElementById('rpPaybackGuardrail');
  if (guardrailEl) {
    guardrailEl.textContent = rpFmtInr(m.maxSafePerRetainedBuyer) + '/retained buyer (' + rpFmtInr(m.maxSafeMonthlyRetentionBudget) + '/mo cap)' + (m.overRetentionCap ? ' — Over Cap!' : '');
    guardrailEl.style.color = m.overRetentionCap ? '#dc2626' : 'var(--brand)';
  }
  const cohort90dEl = document.getElementById('rpCohort90dSummary');
  if (cohort90dEl) {
    cohort90dEl.textContent = rpFmtInr(m.total90dRevenue) + ' rev (O1 ' + rpFmtInr(m.order1Revenue) + ' + 90d Repeat ' + rpFmtInr(m.repeat90dRevenue) + ') -> ' + rpFmtInr(m.net90dCashFlow) + ' net cash';
    cohort90dEl.style.color = m.net90dCashFlow >= 0 ? '#059669' : '#dc2626';
  }

  const badgeEl = document.getElementById('rpVerdictBadge');
  if (badgeEl) {
    badgeEl.textContent = m.verdict;
    badgeEl.style.color = m.verdictColor;
  }

  const freqGuardEl = document.getElementById('rpFreqChurnGuard');
  if (freqGuardEl) {
    if (m.waMsgsPerMonth === 0) {
      freqGuardEl.style.background = '#f1f5f9';
      freqGuardEl.style.borderColor = '#cbd5e1';
      freqGuardEl.style.color = '#334155';
      freqGuardEl.innerHTML = '<strong>WhatsApp Cadence &amp; Opt-Out Churn Guard (PAUSED):</strong> 0 broadcasts/mo (&#8377;0 Meta spend, 0% opt-out fatigue). Set 2&ndash;4 sends/mo to model post-purchase refill reminders at &#8377;0.9204/msg incl. 18% GST.';
    } else {
      const isHigh = m.waMsgsPerMonth > 7 || m.netIncrementalRepeatMonthly < 0;
      const isWatch = !isHigh && m.waMsgsPerMonth > 4;
      freqGuardEl.style.background = isHigh ? '#fef2f2' : (isWatch ? '#fffbeb' : '#ecfdf5');
      freqGuardEl.style.borderColor = isHigh ? '#fecaca' : (isWatch ? '#fde68a' : '#a7f3d0');
      freqGuardEl.style.color = isHigh ? '#991b1b' : (isWatch ? '#92400e' : '#065f46');
      freqGuardEl.innerHTML =
        '<strong>WhatsApp Cadence &amp; Opt-Out Churn Guard (' + escapeHtml(m.waCadenceStatus) + '):</strong> ' +
        escapeHtml(String(m.waMsgsPerMonth)) + ' sends/mo across ' + escapeHtml(Math.round(m.activeRepeatBase).toLocaleString('en-IN')) + ' active repeat buyers = ' +
        '<strong>' + escapeHtml(rpFmtInr(m.waMonthlyCost)) + '/mo</strong> Meta India cost (&#8377;0.9204/msg incl. 18% GST) &bull; ' +
        '<strong>' + escapeHtml(m.optOutFatiguePct.toFixed(1)) + '%</strong> opt-out fatigue (-' + escapeHtml(rpFmtInr(m.fatigueLossMonthly)) + '/mo) &rarr; ' +
        'Net Incremental Repeat Margin: <strong>' + escapeHtml(rpFmtInr(m.netIncrementalRepeatMonthly)) + '/mo</strong> (' + escapeHtml(rpFmtInr(m.netIncrementalRepeatAnnual)) + '/yr).';
    }
  }

  const refGuardEl = document.getElementById('rpReferralOffsetGuard');
  if (refGuardEl) {
    if (m.referralSharePct === 0) {
      refGuardEl.style.background = '#f1f5f9';
      refGuardEl.style.borderColor = '#cbd5e1';
      refGuardEl.style.color = '#334155';
      refGuardEl.innerHTML = '<strong>WhatsApp Referral Loop &amp; Blended CAC-Offset Guard (PAUSED):</strong> 0% referral share. Set 8%&ndash;16% of active repeat buyers with a &#8377;150&ndash;&#8377;250 dual-sided UPI/store-credit reward to lower blended CAC.';
    } else {
      const isRisk = m.referralReward > (m.order1Aov * (m.marginPct / 100)) || m.blendedCacDropInr <= 0;
      const isLow = !isRisk && m.blendedCacDropPct < 5;
      refGuardEl.style.background = isRisk ? '#fef2f2' : (isLow ? '#fffbeb' : '#ecfdf5');
      refGuardEl.style.borderColor = isRisk ? '#fecaca' : (isLow ? '#fde68a' : '#a7f3d0');
      refGuardEl.style.color = isRisk ? '#991b1b' : (isLow ? '#92400e' : '#065f46');
      refGuardEl.innerHTML =
        '<strong>WhatsApp Referral Loop &amp; Blended CAC-Offset Guard (' + escapeHtml(m.referralGuardStatus) + '):</strong> ' +
        '<strong>' + escapeHtml(m.referredNewBuyers.toFixed(1)) + ' referred buyers/mo</strong> (' + escapeHtml(m.referralSharePct.toFixed(0)) + '% of ' + escapeHtml(Math.round(m.activeRepeatBase).toLocaleString('en-IN')) + ' active repeat) at ' +
        '<strong>' + escapeHtml(rpFmtInr(m.referralReward)) + '</strong> reward (' + escapeHtml(rpFmtInr(m.referralRewardCost)) + '/mo total) &bull; ' +
        'Blended CAC: <strong>' + escapeHtml(rpFmtInr(m.blendedCac)) + '</strong> (-' + escapeHtml(rpFmtInr(m.blendedCacDropInr)) + ' / -' + escapeHtml(m.blendedCacDropPct.toFixed(1)) + '%) &rarr; ' +
        'Net Monthly Profit After Referrals: <strong>' + escapeHtml(rpFmtInr(m.netMonthlyProfitAfterReferrals)) + '/mo</strong>.';
    }
  }

  const subGuardEl = document.getElementById('rpSubscriptionGuard');
  if (subGuardEl) {
    if (m.subSharePct === 0) {
      subGuardEl.style.background = '#f1f5f9';
      subGuardEl.style.borderColor = '#cbd5e1';
      subGuardEl.style.color = '#334155';
      subGuardEl.innerHTML = '<strong>UPI AutoPay Subscription &amp; Replenishment Guard (PAUSED):</strong> 0% AutoPay share. Set 15%&ndash;35% of retained buyers on a 30&ndash;45 day UPI AutoPay mandate to lock in predictable recurring cash.';
    } else {
      const isRisk = m.subUnitContrib <= 0;
      const isWatch = !isRisk && m.subMonthlyChurnPct > 18;
      subGuardEl.style.background = isRisk ? '#fef2f2' : (isWatch ? '#fffbeb' : '#ecfdf5');
      subGuardEl.style.borderColor = isRisk ? '#fecaca' : (isWatch ? '#fde68a' : '#a7f3d0');
      subGuardEl.style.color = isRisk ? '#991b1b' : (isWatch ? '#92400e' : '#065f46');
      subGuardEl.innerHTML =
        '<strong>UPI AutoPay Subscription &amp; Replenishment Guard (' + escapeHtml(m.subGuardStatus) + '):</strong> ' +
        '<strong>' + escapeHtml(m.activeSubscribers.toFixed(1)) + ' active subscribers</strong> (' + escapeHtml(m.subSharePct.toFixed(0)) + '% AutoPay share @ ' + escapeHtml(m.subMonthlyChurnPct.toFixed(1)) + '%/mo churn, ' + escapeHtml(rpFmtInr(m.subPerkInr)) + ' perk) = ' +
        '<strong>' + escapeHtml(rpFmtInr(m.monthlyRecurringContrib)) + '/mo</strong> recurring contribution &bull; ' +
        '12m Subscriber LTV: <strong>' + escapeHtml(rpFmtInr(m.sub12mLtv)) + '</strong> vs One-Time Buyer LTV: <strong>' + escapeHtml(rpFmtInr(m.oneTimeBuyerLtv)) + '</strong> &rarr; ' +
        'Annual Recurring Cash Lift: <strong>' + escapeHtml(rpFmtInr(m.annualRecurringCashLift)) + '/yr</strong>.';
    }
  }

  const noteEl = document.getElementById('rpActionNote');
  if (noteEl) {
    noteEl.textContent = 'Each cohort of ' + m.newBuyers + ' buyers generates ' + rpFmtInr(m.netCohortProfit) + ' 12-month net profit (' + rpFmtInr(m.netLtv12m) + ' net LTV/buyer). Lifting repeat rate by +5% adds ' + rpFmtInr(m.upliftMonthlyProfit) + '/mo.';
  }

  const wbEl = document.getElementById('rpWinbackGuard');
  if (wbEl) {
    if (m.dormantPool <= 0) {
      wbEl.style.background = '#f8fafc';
      wbEl.style.borderColor = '#cbd5e1';
      wbEl.style.color = '#334155';
      wbEl.innerHTML = '<strong>Dormant-Buyer Win-Back vs Meta Retargeting Guard:</strong> Enter your 90-day dormant buyer count to compare 2-step WhatsApp win-back CPA against Meta retargeting.';
    } else {
      const ok = m.winbackNetProfit > 0;
      wbEl.style.background = ok ? '#eff6ff' : '#fef2f2';
      wbEl.style.borderColor = ok ? '#bfdbfe' : '#fecaca';
      wbEl.style.color = ok ? '#1e3a8a' : '#991b1b';
      wbEl.innerHTML = '<strong>Dormant-Buyer Win-Back vs Meta Retargeting Guard (6% RECOVERY):</strong> 2-msg WhatsApp flow to <strong>' +
        escapeHtml(m.dormantPool.toLocaleString('en-IN')) + '</strong> buyers costs <strong>' + escapeHtml(rpFmtInr(m.waWinbackMsgCost)) +
        '</strong> &rarr; ~<strong>' + escapeHtml(String(m.winbackOrders)) + ' orders</strong> @ <strong>' + escapeHtml(rpFmtInr(m.winbackCpa)) +
        ' all-in CPA</strong> (vs ~' + escapeHtml(rpFmtInr(m.metaRetargetCpa)) + ' Meta retargeting) &rarr; Net Profit: <strong>' +
        escapeHtml(rpFmtInr(m.winbackNetProfit)) + '</strong>.';
    }
  }
}

function getSavedRetainPulseCohorts() {
  try {
    const raw = localStorage.getItem(RP_SAVED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.slice(0, 8);
    }
  } catch (e) {}
  return [];
}

function renderSavedRetainPulseBar() {
  const container = document.getElementById('rpSavedList');
  const clearBtn = document.getElementById('rpClearSavedBtn');
  if (!container) return;
  const list = getSavedRetainPulseCohorts();
  if (clearBtn) clearBtn.style.display = list.length ? 'inline-flex' : 'none';
  if (!list.length) {
    container.innerHTML = '<span class="muted" style="font-size:0.76rem;">No saved cohorts yet. Click "+ Save Cohort" to compare category LTV scenarios.</span>';
    return;
  }
  container.innerHTML = list.map((item, idx) => {
    const label = escapeHtml(item.label || 'Cohort');
    const ltv = escapeHtml(rpFmtInr(item.netLtv12m || 0));
    return `<span class="bf-saved-chip" onclick="loadRetainPulseCohort(${idx})" title="Click to load cohort">${label} &bull; ${ltv} <button type="button" class="bf-chip-del" aria-label="Delete saved cohort" onclick="deleteRetainPulseCohort(${idx}, event)">&times;</button></span>`;
  }).join('');
}

function saveRetainPulseCohort() {
  const m = computeRetainPulseMetrics();
  const list = getSavedRetainPulseCohorts();
  const existingIdx = list.findIndex(x => (x.label || '').toLowerCase() === m.label.toLowerCase());
  const entry = {
    label: m.label, newBuyers: m.newBuyers, order1Aov: m.order1Aov, marginPct: m.marginPct,
    repeatRate: m.repeatRate, repeatOrders: m.repeatOrders, repeatAov: m.repeatAov,
    cac: m.cac, retentionSpend: m.retentionSpend, waMsgsPerMonth: m.waMsgsPerMonth, referralSharePct: m.referralSharePct, referralReward: m.referralReward, subSharePct: m.subSharePct, subMonthlyChurnPct: m.subMonthlyChurnPct, subPerkInr: m.subPerkInr, netLtv12m: Math.round(m.netLtv12m), savedAt: Date.now()
  };
  if (existingIdx >= 0) list.splice(existingIdx, 1);
  list.unshift(entry);
  try {
    localStorage.setItem(RP_SAVED_KEY, JSON.stringify(list.slice(0, 8)));
  } catch (e) {}
  renderSavedRetainPulseBar();
}

function loadRetainPulseCohort(idx) {
  const list = getSavedRetainPulseCohorts();
  const item = list[idx];
  if (!item) return;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el && v !== undefined) el.value = v; };
  setVal('rpLabel', item.label);
  setVal('rpNewBuyers', item.newBuyers);
  setVal('rpOrder1Aov', item.order1Aov);
  setVal('rpMarginPct', item.marginPct);
  setVal('rpRepeatRate', item.repeatRate);
  setVal('rpRepeatOrders', item.repeatOrders);
  setVal('rpRepeatAov', item.repeatAov);
  setVal('rpCac', item.cac);
  setVal('rpRetentionSpend', item.retentionSpend);
  setVal('rpWaMsgsPerMonth', item.waMsgsPerMonth !== undefined ? item.waMsgsPerMonth : 4);
  setVal('rpReferralSharePct', item.referralSharePct !== undefined ? item.referralSharePct : 12);
  setVal('rpReferralReward', item.referralReward !== undefined ? item.referralReward : 200);
  setVal('rpSubSharePct', item.subSharePct !== undefined ? item.subSharePct : 25);
  setVal('rpSubMonthlyChurnPct', item.subMonthlyChurnPct !== undefined ? item.subMonthlyChurnPct : 12);
  setVal('rpSubPerkInr', item.subPerkInr !== undefined ? item.subPerkInr : 100);
  document.querySelectorAll('.rp-preset-btn').forEach(b => b.classList.remove('active'));
  calcRetainPulse();
}

function deleteRetainPulseCohort(idx, ev) {
  if (ev) ev.stopPropagation();
  const list = getSavedRetainPulseCohorts();
  list.splice(idx, 1);
  try {
    localStorage.setItem(RP_SAVED_KEY, JSON.stringify(list));
  } catch (e) {}
  renderSavedRetainPulseBar();
}

function clearRetainPulseSaved() {
  try {
    localStorage.removeItem(RP_SAVED_KEY);
  } catch (e) {}
  renderSavedRetainPulseBar();
}

function exportRetainPulseCsv() {
  const saved = getSavedRetainPulseCohorts();
  const m = computeRetainPulseMetrics();
  const items = saved.length ? saved : [m];
  const headers = [
    'Cohort Label', 'Monthly New Buyers', 'Order-1 AOV (INR)', 'Gross Margin (%)',
    'Repeat Rate (%)', 'Repeat Orders / Retained', 'Repeat AOV (INR)', 'CAC (INR)',
    'Monthly Retention Spend (INR)', 'WA Msgs/Mo', 'WA Cost (INR/mo)', 'Opt-Out Fatigue (%)',
    'Net Repeat Margin After WA & Churn (INR/mo)', 'Net Repeat Margin (INR/yr)',
    'Referral Share (%)', 'Referral Reward (INR)', 'Referred Buyers/Mo', 'Blended CAC (INR)',
    'CAC Drop (%)', 'Net Monthly Profit After Referrals (INR)',
    'UPI AutoPay Share (%)', 'Subscriber Monthly Churn (%)', 'AutoPay Perk (INR)',
    'Active Subscribers', 'Monthly Recurring Contrib (INR/mo)', '12M Subscriber LTV (INR)',
    'One-Time Buyer LTV (INR)', 'Annual Recurring Cash Lift (INR/yr)',
    '12M Net LTV (INR)', 'LTV:CAC Ratio', 'Retention ROI',
    'Net Cohort Profit (INR)', '+5% Uplift Profit/Mo (INR)'
  ];
  const rows = [headers.map(escapeCsvCell).join(',')];
  items.forEach(item => {
    const nb = Math.max(1, parseFloat(item.newBuyers) || 1);
    const o1 = Math.max(0, parseFloat(item.order1Aov) || 0);
    const mp = Math.max(0, Math.min(100, parseFloat(item.marginPct) || 0)) / 100;
    const rr = Math.max(0, Math.min(100, parseFloat(item.repeatRate) || 0)) / 100;
    const ro = Math.max(0, parseFloat(item.repeatOrders) || 0);
    const ra = Math.max(0, parseFloat(item.repeatAov) || 0);
    const cac = Math.max(0, parseFloat(item.cac) || 0);
    const rs = Math.max(0, parseFloat(item.retentionSpend) || 0);
    const wm = Math.max(0, Math.min(30, Number.isFinite(parseFloat(item.waMsgsPerMonth)) ? parseFloat(item.waMsgsPerMonth) : 4));
    const gLtv = o1 * mp + rr * ro * ra * mp;
    const nLtv = gLtv - cac - (rs / nb);
    const ratio = cac > 0 ? gLtv / cac : 0;
    const repProf = rr * ro * ra * mp * nb;
    const waCost = (nb * rr * 12) * wm * 0.9204;
    const fatPct = wm === 0 ? 0 : (wm <= 2 ? 1.5 : (wm <= 4 ? 3.0 : Math.min(45, 3.0 + (wm - 4) * 3.5)));
    const netRepMo = repProf - waCost - (repProf * (fatPct / 100));
    const refShare = Math.max(0, Math.min(100, Number.isFinite(parseFloat(item.referralSharePct)) ? parseFloat(item.referralSharePct) : 12));
    const refRew = Math.max(0, Math.min(5000, Number.isFinite(parseFloat(item.referralReward)) ? parseFloat(item.referralReward) : 200));
    const refBuyers = (nb * rr * 12) * (refShare / 100);
    const totBuyers = nb + refBuyers;
    const bCac = totBuyers > 0 ? ((cac * nb) + (refBuyers * refRew)) / totBuyers : cac;
    const cacDropPct = cac > 0 ? (Math.max(0, cac - bCac) / cac) * 100 : 0;
    const rRoi = rs > 0 ? repProf / rs : 0;
    const netProf = (o1 * mp - cac) * nb + repProf - rs;
    const netProfAfterRef = netProf + (refBuyers * ((o1 * mp) - refRew));
    const upProf = Math.max(0, (Math.min(1, rr + 0.05) - rr) * ro * ra * mp * nb);
    const subShare = Math.max(0, Math.min(100, Number.isFinite(parseFloat(item.subSharePct)) ? parseFloat(item.subSharePct) : 25));
    const subChurn = Math.max(1, Math.min(50, Number.isFinite(parseFloat(item.subMonthlyChurnPct)) ? parseFloat(item.subMonthlyChurnPct) : 12));
    const subPerk = Math.max(0, Math.min(2000, Number.isFinite(parseFloat(item.subPerkInr)) ? parseFloat(item.subPerkInr) : 100));
    const actSubs = (nb * rr) * (subShare / 100);
    const subCFrac = subChurn / 100;
    const subOrders12 = subCFrac > 0 ? (1 - Math.pow(1 - subCFrac, 12)) / subCFrac : 12;
    const subUContrib = Math.max(0, (ra * mp) - subPerk);
    const moRecContrib = actSubs * subUContrib;
    const oneTimeLtv = o1 * mp;
    const subLtv12 = oneTimeLtv + (subOrders12 * subUContrib);
    const annRecLift = moRecContrib * 12;
    rows.push([
      item.label || 'Cohort', Math.round(nb), Math.round(o1), Math.round(mp * 100),
      Math.round(rr * 100), ro, Math.round(ra), Math.round(cac), Math.round(rs),
      wm, Math.round(waCost), fatPct.toFixed(1) + '%', Math.round(netRepMo), Math.round(netRepMo * 12),
      refShare.toFixed(0), Math.round(refRew), refBuyers.toFixed(1), Math.round(bCac),
      cacDropPct.toFixed(1) + '%', Math.round(netProfAfterRef),
      subShare.toFixed(0), subChurn.toFixed(1), Math.round(subPerk),
      actSubs.toFixed(1), Math.round(moRecContrib), Math.round(subLtv12),
      Math.round(oneTimeLtv), Math.round(annRecLift),
      Math.round(nLtv), ratio.toFixed(1) + 'x', rRoi.toFixed(1) + 'x', Math.round(netProf), Math.round(upProf)
    ].map(escapeCsvCell).join(','));
  });
  const csvContent = '\uFEFF' + rows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kitedesk-retainpulse-cohorts.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function buildRetainPulseBriefText(m) {
  return [
    'D2C Cohort LTV & Retention Brief — ' + m.label + ' (RetainPulse by KiteDesk)',
    'New Buyers/mo: ' + m.newBuyers + ' | Order-1 AOV: ' + rpFmtInr(m.order1Aov) + ' | Margin: ' + m.marginPct + '% | CAC: ' + rpFmtInr(m.cac),
    'Repeat Rate: ' + m.repeatRate + '% | Repeat Orders/Retained: ' + m.repeatOrders + 'x @ ' + rpFmtInr(m.repeatAov),
    '12-Month Net Contribution LTV: ' + rpFmtInr(m.netLtv12m) + ' | LTV:CAC: ' + m.ltvCacRatio.toFixed(1) + 'x (' + m.verdict + ')',
    'Order-1 Net Profit: ' + rpFmtInr(m.order1NetProfit) + ' | 12M Repeat Profit: ' + rpFmtInr(m.repeatContribProfit),
    'WhatsApp/Retention Spend: ' + rpFmtInr(m.retentionSpend) + '/mo -> Retention ROI: ' + m.retentionRoi.toFixed(1) + 'x',
    '+5% Repeat Rate Uplift: +' + rpFmtInr(m.upliftMonthlyProfit) + '/mo (+' + rpFmtInr(m.upliftAnnualProfit) + '/yr extra net profit)',
    'Payback & Guardrail: ' + m.paybackLabel + ' | Max Safe Retention Cap: ' + rpFmtInr(m.maxSafePerRetainedBuyer) + '/retained buyer (' + rpFmtInr(m.maxSafeMonthlyRetentionBudget) + '/mo)',
    '90-Day Cohort Cash Flow: ' + rpFmtInr(m.total90dRevenue) + ' rev (O1 ' + rpFmtInr(m.order1Revenue) + ' + 90d Repeat ' + rpFmtInr(m.repeat90dRevenue) + ') -> ' + rpFmtInr(m.net90dCashFlow) + ' net cash',
    'WA Cadence & Churn Guard (' + m.waCadenceStatus + '): ' + m.waMsgsPerMonth + ' msgs/mo @ ₹0.9204/msg = ' + rpFmtInr(m.waMonthlyCost) + '/mo | Fatigue ' + m.optOutFatiguePct.toFixed(1) + '% -> Net Repeat Margin: ' + rpFmtInr(m.netIncrementalRepeatMonthly) + '/mo (' + rpFmtInr(m.netIncrementalRepeatAnnual) + '/yr)',
    'Referral Loop & Blended CAC-Offset (' + m.referralGuardStatus + '): ' + m.referredNewBuyers.toFixed(1) + ' referred buyers/mo @ ' + rpFmtInr(m.referralReward) + ' reward -> Blended CAC ' + rpFmtInr(m.blendedCac) + ' (-' + rpFmtInr(m.blendedCacDropInr) + ' / -' + m.blendedCacDropPct.toFixed(1) + '%) | Net Monthly Profit After Referrals: ' + rpFmtInr(m.netMonthlyProfitAfterReferrals) + '/mo',
    'UPI AutoPay Cohort Guard (' + m.subGuardStatus + '): ' + m.activeSubscribers.toFixed(1) + ' active subscribers (' + m.subSharePct.toFixed(0) + '% share @ ' + m.subMonthlyChurnPct.toFixed(1) + '% churn, ' + rpFmtInr(m.subPerkInr) + ' perk) -> ' + rpFmtInr(m.monthlyRecurringContrib) + '/mo recurring | 12m Subscriber LTV ' + rpFmtInr(m.sub12mLtv) + ' vs One-Time LTV ' + rpFmtInr(m.oneTimeBuyerLtv) + ' | Annual Recurring Cash Lift: ' + rpFmtInr(m.annualRecurringCashLift) + '/yr'
    ,'Dormant Win-Back (' + m.dormantPool + ' buyers @ 6%): ' + m.winbackOrders + ' orders | CPA ' + rpFmtInr(m.winbackCpa) + ' vs Meta ' + rpFmtInr(m.metaRetargetCpa) + ' -> Net ' + rpFmtInr(m.winbackNetProfit)
  ].join('\n');
}

function copyRetainPulseBrief(btn) {
  const m = computeRetainPulseMetrics();
  copyWithFallback(buildRetainPulseBriefText(m), btn);
}

function openRetainPulseWhatsAppBrief() {
  const m = computeRetainPulseMetrics();
  const url = 'https://wa.me/?text=' + encodeURIComponent(buildRetainPulseBriefText(m));
  window.open(url, '_blank', 'noopener,noreferrer');
}

let rpSimBaseline = null;

function simulateRetainPulseUplift() {
  const rrEl = document.getElementById('rpRepeatRate');
  if (!rrEl) return;

  if (!rpSimBaseline) {
    const baseM = computeRetainPulseMetrics();
    rpSimBaseline = {
      repeatRate: baseM.repeatRate,
      netCohortProfit: baseM.netCohortProfit,
      netLtv12m: baseM.netLtv12m
    };
  }

  const nextRate = Math.min(100, rpSimBaseline.repeatRate + 5);
  rrEl.value = nextRate;
  calcRetainPulse();
  const simM = computeRetainPulseMetrics();
  const extraMo = Math.max(0, simM.netCohortProfit - rpSimBaseline.netCohortProfit);
  const extraYr = extraMo * 12;

  const banner = document.getElementById('rpSimBanner');
  const resetBtn = document.getElementById('rpSimResetBtn');
  if (banner) {
    banner.style.display = 'block';
    banner.textContent = '+5% Repeat Uplift Active (' + rpSimBaseline.repeatRate + '% -> ' + nextRate + '%): Net Cohort Profit rises from ' + rpFmtInr(rpSimBaseline.netCohortProfit) + ' to ' + rpFmtInr(simM.netCohortProfit) + ' — adding +' + rpFmtInr(extraMo) + '/month (+' + rpFmtInr(extraYr) + '/year).';
  }
  if (resetBtn) resetBtn.style.display = 'inline-flex';
}

function resetRetainPulseSim() {
  if (!rpSimBaseline) return;
  const rrEl = document.getElementById('rpRepeatRate');
  if (rrEl) rrEl.value = rpSimBaseline.repeatRate;
  rpSimBaseline = null;

  const banner = document.getElementById('rpSimBanner');
  const resetBtn = document.getElementById('rpSimResetBtn');
  if (banner) {
    banner.style.display = 'none';
    banner.textContent = '';
  }
  if (resetBtn) resetBtn.style.display = 'none';
  calcRetainPulse();
}


/* === PricePulse — Indian D2C Pricing, Bundle Discount & Charm MRP Anchor Calculator === */
const PP_SAVED_KEY = 'pp_saved_scenarios';
const PP_PRESETS = {
  serum_duo: {
    label: 'Serum Duo Bundle (₹999)',
    singlePrice: 599,
    unitCogs: 145,
    packCost: 28,
    shipCost: 78,
    codFeePct: 2.5,
    gstPct: 18,
    bundleUnits: 2,
    bundleDiscPct: 17,
    targetMarginPct: 22,
    addonPrice: 199,
    addonCogs: 48,
    monthlyOrders: 400,
    mktReferralPct: 15,
    mktClosingFee: 75,
    couponPct: 10,
    prepaidPct: 5,
    emiSubventionPct: 6.5,
    emiMinOrder: 999,
    clearanceDiscPct: 35,
    clearanceAdCost: 65
  },
  coffee_starter: {
    label: 'Coffee Starter Pack (₹599)',
    singlePrice: 349,
    unitCogs: 115,
    packCost: 24,
    shipCost: 72,
    codFeePct: 2.2,
    gstPct: 5,
    bundleUnits: 2,
    bundleDiscPct: 14,
    targetMarginPct: 18,
    addonPrice: 199,
    addonCogs: 52,
    monthlyOrders: 600,
    mktReferralPct: 14,
    mktClosingFee: 65,
    couponPct: 8,
    prepaidPct: 5,
    emiSubventionPct: 4.0,
    emiMinOrder: 999,
    clearanceDiscPct: 30,
    clearanceAdCost: 45
  },
  kurta_festive: {
    label: 'Kurta Festive Combo (₹1,899)',
    singlePrice: 1099,
    unitCogs: 380,
    packCost: 40,
    shipCost: 95,
    codFeePct: 2.8,
    gstPct: 12,
    bundleUnits: 2,
    bundleDiscPct: 14,
    targetMarginPct: 20,
    addonPrice: 299,
    addonCogs: 85,
    monthlyOrders: 300,
    mktReferralPct: 18,
    mktClosingFee: 95,
    couponPct: 10,
    prepaidPct: 5,
    emiSubventionPct: 7.5,
    emiMinOrder: 1499
  }
};

function ppFmtInr(n) {
  const num = Number.isFinite(n) ? Math.round(n) : 0;
  const sign = num < 0 ? '-' : '';
  return sign + '₹' + Math.abs(num).toLocaleString('en-IN');
}

function ppSuggestCharmMrp(rawPrice) {
  const p = Math.max(99, Number.isFinite(rawPrice) ? rawPrice : 99);
  const anchors = [
    199, 249, 299, 349, 399, 449, 499, 549, 599, 649, 699, 749, 799,
    849, 899, 949, 999, 1099, 1199, 1299, 1399, 1499, 1599, 1699, 1799,
    1899, 1999, 2199, 2299, 2499, 2799, 2999
  ];
  if (p <= 3050) {
    let best = anchors[0];
    let bestDiff = Math.abs(p - best);
    for (let i = 1; i < anchors.length; i++) {
      const d = Math.abs(p - anchors[i]);
      if (d < bestDiff) {
        best = anchors[i];
        bestDiff = d;
      }
    }
    return best;
  }
  return Math.max(99, Math.round(p / 100) * 100 - 1);
}

function ppCalcAtPrice(price, units, unitCogs, packCost, shipCost, codFeePct, gstPct) {
  const p = Math.max(0, price);
  const gst = p - (p / (1 + gstPct / 100));
  const codFee = p * (codFeePct / 100);
  const totalCost = (unitCogs * units) + packCost + shipCost + codFee + gst;
  const profit = p - totalCost;
  const marginPct = p > 0 ? (profit / p) * 100 : 0;
  return { price: p, gst, codFee, totalCost, profit, marginPct };
}

function computePricePulseMetrics() {
  const val = (id, fb) => {
    const el = document.getElementById(id);
    if (!el) return fb;
    const n = parseFloat(el.value);
    return Number.isFinite(n) ? n : fb;
  };
  const labelEl = document.getElementById('ppLabel');
  const label = (labelEl && labelEl.value.trim()) ? labelEl.value.trim() : 'D2C Pricing Scenario';
  const singlePrice = Math.max(1, val('ppSinglePrice', 599));
  const unitCogs = Math.max(0, val('ppUnitCogs', 145));
  const packCost = Math.max(0, val('ppPackCost', 28));
  const shipCost = Math.max(0, val('ppShipCost', 78));
  const codFeePct = Math.max(0, Math.min(25, val('ppCodFeePct', 2.5)));
  const gstPct = Math.max(0, Math.min(28, val('ppGstPct', 18)));
  const bundleUnits = Math.max(2, Math.min(12, Math.round(val('ppBundleUnits', 2))));
  const bundleDiscPct = Math.max(0, Math.min(80, val('ppBundleDiscPct', 17)));
  const targetMarginPct = Math.max(1, Math.min(70, val('ppTargetMarginPct', 22)));
  const addonPrice = Math.max(0, val('ppAddonPrice', 199));
  const addonCogs = Math.max(0, val('ppAddonCogs', 48));
  const monthlyOrders = Math.max(1, Math.round(val('ppMonthlyOrders', 400)));
  const mktReferralPct = Math.max(0, Math.min(45, val('ppMktReferralPct', 15)));
  const mktClosingFee = Math.max(0, val('ppMktClosingFee', 75));
  const couponPct = Math.max(0, Math.min(50, val('ppCouponPct', 10)));
  const prepaidPct = Math.max(0, Math.min(25, val('ppPrepaidPct', 5)));
  const emiSubventionPct = Math.max(0, Math.min(25, val('ppEmiSubventionPct', 6.5)));
  const emiMinOrder = Math.max(0, val('ppEmiMinOrder', 999));
  const clearanceDiscPct = Math.max(0, Math.min(80, val('ppClearanceDiscPct', 35)));
  const clearanceAdCost = Math.max(0, val('ppClearanceAdCost', 65));

  const single = ppCalcAtPrice(singlePrice, 1, unitCogs, packCost, shipCost, codFeePct, gstPct);
  const bundlePrice = Math.max(1, singlePrice * bundleUnits * (1 - bundleDiscPct / 100));
  const bundle = ppCalcAtPrice(bundlePrice, bundleUnits, unitCogs, packCost, shipCost, codFeePct, gstPct);
  const charmMrp = ppSuggestCharmMrp(bundlePrice);
  const charm = ppCalcAtPrice(charmMrp, bundleUnits, unitCogs, packCost, shipCost, codFeePct, gstPct);

  const profitLift = bundle.profit - single.profit;

  const cogsRatio = singlePrice > 0 ? (unitCogs / singlePrice) : 0.35;
  const netContribRate = (1 / (1 + gstPct / 100)) - (codFeePct / 100) - cogsRatio - (targetMarginPct / 100);
  const fixedOrderCost = shipCost + packCost;
  const freeShipFloor = netContribRate > 0.02 ? Math.ceil(fixedOrderCost / netContribRate) : 0;
  const freeShipCharm = freeShipFloor > 0 ? ppSuggestCharmMrp(freeShipFloor) : 0;
  const clearsFreeShip = freeShipFloor > 0 && bundlePrice >= freeShipFloor;

  const erodedDiscPct = Math.min(85, bundleDiscPct + 10);
  const erodedPrice = Math.max(1, singlePrice * bundleUnits * (1 - erodedDiscPct / 100));
  const eroded = ppCalcAtPrice(erodedPrice, bundleUnits, unitCogs, packCost, shipCost, codFeePct, gstPct);
  const erosionDrop = bundle.profit - eroded.profit;

  const netDelta100 = Math.round((bundle.profit - single.profit) * 100);
  let volGuardrailText = '';
  let volGuardrailOk = true;
  if (single.profit <= 0) {
    volGuardrailOk = bundle.profit > 0;
    volGuardrailText = bundle.profit > 0
      ? '0.0% extra vol (single-unit loses money; +' + ppFmtInr(netDelta100) + ' / 100 orders)'
      : 'Unprofitable on both single & bundle';
  } else if (bundle.profit <= 0) {
    volGuardrailOk = false;
    volGuardrailText = 'Unprofitable bundle (' + ppFmtInr(netDelta100) + ' / 100 orders) — raise price';
  } else {
    const extraVolPct = ((single.profit / bundle.profit) - 1) * 100;
    const deltaSign = netDelta100 >= 0 ? '+' : '';
    if (extraVolPct <= 0) {
      volGuardrailOk = true;
      volGuardrailText = '0.0% extra vol needed (' + deltaSign + ppFmtInr(netDelta100) + ' / 100 orders)';
    } else {
      volGuardrailOk = false;
      volGuardrailText = '+' + extraVolPct.toFixed(1) + '% extra vol needed (' + deltaSign + ppFmtInr(netDelta100) + ' / 100 orders)';
    }
  }

  const addonGst = addonPrice - (addonPrice / (1 + gstPct / 100));
  const addonCodFee = addonPrice * (codFeePct / 100);
  const addonNetProfit = addonPrice - addonGst - addonCodFee - addonCogs;
  const cartWithAddonPrice = singlePrice + addonPrice;
  const cartWithAddonProfit = single.profit + addonNetProfit;
  const cartWithAddonMarginPct = cartWithAddonPrice > 0 ? (cartWithAddonProfit / cartWithAddonPrice) * 100 : 0;
  const addonMonthlyLift25 = Math.round(monthlyOrders * 0.25 * addonNetProfit);
  const safeAddonCogsCeiling = Math.max(0, addonPrice * ((1 / (1 + gstPct / 100)) - (codFeePct / 100) - (targetMarginPct / 100)));
  const addonClearsFreeShip = freeShipFloor > 0 && cartWithAddonPrice >= freeShipFloor;

  const mktGst = charmMrp - (charmMrp / (1 + gstPct / 100));
  const mktReferralFee = charmMrp * (mktReferralPct / 100);
  const mktTotalCost = (unitCogs * bundleUnits) + packCost + mktClosingFee + mktReferralFee + mktGst;
  const mktOrderProfit = charmMrp - mktTotalCost;
  const mktUnitProfit = mktOrderProfit / bundleUnits;
  const mktMarginPct = charmMrp > 0 ? (mktOrderProfit / charmMrp) * 100 : 0;
  const parityMarginGapPct = charm.marginPct - mktMarginPct;
  const parityProfitGap = charm.profit - mktOrderProfit;
  const mktContribDenom = (1 / (1 + gstPct / 100)) - (mktReferralPct / 100) - (targetMarginPct / 100);
  const mktFixedCost = (unitCogs * bundleUnits) + packCost + mktClosingFee;
  const safeMktPrice = mktContribDenom > 0.02 ? Math.ceil(mktFixedCost / mktContribDenom) : 0;
  const safeMktCharm = safeMktPrice > 0 ? ppSuggestCharmMrp(safeMktPrice) : 0;

  const stackedCartPrice = Math.max(1, charmMrp * (1 - couponPct / 100) * (1 - prepaidPct / 100));
  const stacked = ppCalcAtPrice(stackedCartPrice, bundleUnits, unitCogs, packCost, shipCost, codFeePct, gstPct);
  const stackProfitDrop = charm.profit - stacked.profit;
  let maxSafeCouponPct = 0;
  for (let c = 0; c <= 50; c += 0.5) {
    const testPrice = Math.max(1, charmMrp * (1 - c / 100) * (1 - prepaidPct / 100));
    const testRes = ppCalcAtPrice(testPrice, bundleUnits, unitCogs, packCost, shipCost, codFeePct, gstPct);
    if (testRes.marginPct >= targetMarginPct) {
      maxSafeCouponPct = c;
    } else {
      break;
    }
  }

  const emiEffPct = emiSubventionPct * 1.18;
  const emiEligible = bundlePrice >= emiMinOrder;
  const emiFeeInr = Math.round(bundlePrice * (emiEffPct / 100));
  const emiNetProfit = bundle.profit - emiFeeInr;
  const emiNetMarginPct = bundlePrice > 0 ? (emiNetProfit / bundlePrice) * 100 : 0;
  const emiSafeFloor = Math.max(1499, Math.ceil((Math.max(bundlePrice, 1200) * 1.35) / 500) * 500 - 1);

  const clearancePrice = Math.max(1, singlePrice * (1 - clearanceDiscPct / 100));
  const clearanceBase = ppCalcAtPrice(clearancePrice, 1, unitCogs, packCost, shipCost, codFeePct, gstPct);
  const clearanceNetProfit = clearanceBase.profit - clearanceAdCost;
  const clearanceMarginPct = clearancePrice > 0 ? (clearanceNetProfit / clearancePrice) * 100 : 0;
  const netSharePerRupee = (1 / (1 + gstPct / 100)) - (codFeePct / 100);
  const clearanceFixedNeed = unitCogs + packCost + shipCost + clearanceAdCost;
  const clearanceBreakEvenPrice = netSharePerRupee > 0.05 ? (clearanceFixedNeed / netSharePerRupee) : singlePrice;
  const clearanceBreakEvenPct = Math.max(0, Math.min(80, (1 - (clearanceBreakEvenPrice / singlePrice)) * 100));
  const bundleUnitNet = bundleUnits > 0 ? (bundle.profit / bundleUnits) : bundle.profit;

  return {
    label, singlePrice, unitCogs, packCost, shipCost, codFeePct, gstPct,
    bundleUnits, bundleDiscPct, targetMarginPct,
    addonPrice, addonCogs, monthlyOrders,
    mktReferralPct, mktClosingFee,
    mktOrderProfit, mktUnitProfit, mktMarginPct,
    parityMarginGapPct, parityProfitGap, safeMktPrice, safeMktCharm,
    addonNetProfit, cartWithAddonPrice, cartWithAddonProfit, cartWithAddonMarginPct,
    addonMonthlyLift25, safeAddonCogsCeiling, addonClearsFreeShip,
    single, bundlePrice, bundle, charmMrp, charm, profitLift,
    freeShipFloor, freeShipCharm, clearsFreeShip,
    erodedDiscPct, erodedPrice, eroded, erosionDrop,
    couponPct, prepaidPct, stackedCartPrice, stacked, stackProfitDrop, maxSafeCouponPct,
    emiSubventionPct, emiMinOrder, emiEffPct, emiEligible, emiFeeInr, emiNetProfit, emiNetMarginPct, emiSafeFloor,
    clearanceDiscPct, clearanceAdCost, clearancePrice, clearanceNetProfit, clearanceMarginPct, clearanceBreakEvenPct, bundleUnitNet,
    netDelta100, volGuardrailText, volGuardrailOk
  };
}

function calcPricePulse() {
  const m = computePricePulseMetrics();
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText('ppSingleProfit', ppFmtInr(m.single.profit) + ' (' + m.single.marginPct.toFixed(1) + '%)');
  setText('ppBundlePrice', ppFmtInr(m.bundlePrice));
  setText('ppCharmMrp', ppFmtInr(m.charmMrp));
  setText('ppBundleProfit', ppFmtInr(m.bundle.profit) + ' (' + m.bundle.marginPct.toFixed(1) + '%)');

  const liftEl = document.getElementById('ppProfitLift');
  if (liftEl) {
    const sign = m.profitLift >= 0 ? '+' : '';
    liftEl.textContent = sign + ppFmtInr(m.profitLift) + '/order';
    liftEl.style.color = m.profitLift >= 0 ? '#059669' : '#b91c1c';
  }

  setText('ppCharmMrpLabel', ppFmtInr(m.charmMrp));
  setText('ppCharmProfit', ppFmtInr(m.charm.profit) + ' (' + m.charm.marginPct.toFixed(1) + '%)');

  const fsEl = document.getElementById('ppFreeShipGuard');
  if (fsEl) {
    if (m.freeShipFloor <= 0) {
      fsEl.textContent = 'Target margin unattainable (lower COGS or target)';
      fsEl.style.color = '#b91c1c';
    } else if (m.clearsFreeShip) {
      fsEl.textContent = 'Safe — clears ' + ppFmtInr(m.freeShipFloor) + ' floor (tag ' + ppFmtInr(m.freeShipCharm) + ')';
      fsEl.style.color = '#059669';
    } else {
      fsEl.textContent = 'Set Free-Ship at ' + ppFmtInr(m.freeShipCharm) + ' (floor ' + ppFmtInr(m.freeShipFloor) + ')';
      fsEl.style.color = '#b91c1c';
    }
  }

  const erEl = document.getElementById('ppErosionCheck');
  if (erEl) {
    erEl.textContent = 'At ' + m.erodedDiscPct + '% off (' + ppFmtInr(m.erodedPrice) + '): ' + ppFmtInr(m.eroded.profit) + ' (' + m.eroded.marginPct.toFixed(1) + '%, -' + ppFmtInr(m.erosionDrop) + ')';
    erEl.style.color = m.eroded.profit < 0 || m.eroded.marginPct < m.targetMarginPct ? '#b91c1c' : '#b45309';
  }

  const vgEl = document.getElementById('ppVolumeGuardrail');
  if (vgEl) {
    vgEl.textContent = m.volGuardrailText;
    vgEl.style.color = m.volGuardrailOk ? '#059669' : '#b91c1c';
  }

  const banner = document.getElementById('ppGuardBanner');
  if (banner) {
    if (m.bundle.marginPct < m.targetMarginPct) {
      banner.style.background = '#fef2f2';
      banner.style.borderColor = '#fecaca';
      banner.style.color = '#991b1b';
      banner.textContent = 'Margin Alert: Bundle margin (' + m.bundle.marginPct.toFixed(1) + '%) is below your ' + m.targetMarginPct + '% target. Snap to ' + ppFmtInr(m.charmMrp) + ' or trim bundle discount by 3–5%.';
    } else if (!m.clearsFreeShip && m.freeShipFloor > 0) {
      banner.style.background = '#fffbeb';
      banner.style.borderColor = '#fde68a';
      banner.style.color = '#92400e';
      banner.textContent = 'Shipping Guardrail: Bundle clears ' + m.bundle.marginPct.toFixed(1) + '% margin, but falls short of the ' + ppFmtInr(m.freeShipFloor) + ' free-shipping floor. Charge ₹49 shipping below ' + ppFmtInr(m.freeShipCharm) + '.';
    } else {
      banner.style.background = '#fdf2f8';
      banner.style.borderColor = '#fbcfe8';
      banner.style.color = '#831843';
      banner.textContent = 'Healthy Bundle Anchor: ' + ppFmtInr(m.charmMrp) + ' Charm MRP yields ' + ppFmtInr(m.charm.profit) + '/order (' + m.charm.marginPct.toFixed(1) + '% net) and clears your free-shipping floor.';
    }
  }

  const boostEl = document.getElementById('ppShippingBoostGuard');
  if (boostEl) {
    const addonSign = m.addonNetProfit >= 0 ? '+' : '';
    const monthSign = m.addonMonthlyLift25 >= 0 ? '+' : '';
    const shipStatus = m.freeShipFloor <= 0
      ? 'add-on cart ' + ppFmtInr(m.cartWithAddonPrice)
      : (m.addonClearsFreeShip
        ? 'clears ' + ppFmtInr(m.freeShipFloor) + ' free-ship floor (' + ppFmtInr(m.cartWithAddonPrice) + ')'
        : 'reaches ' + ppFmtInr(m.cartWithAddonPrice) + ' vs ' + ppFmtInr(m.freeShipFloor) + ' floor');
    if (m.addonNetProfit <= 0) {
      boostEl.style.background = '#fef2f2';
      boostEl.style.borderColor = '#fecaca';
      boostEl.style.color = '#991b1b';
    } else if (m.addonCogs > m.safeAddonCogsCeiling) {
      boostEl.style.background = '#fffbeb';
      boostEl.style.borderColor = '#fde68a';
      boostEl.style.color = '#92400e';
    } else {
      boostEl.style.background = '#f0fdf4';
      boostEl.style.borderColor = '#bbf7d0';
      boostEl.style.color = '#14532d';
    }
    boostEl.innerHTML = '<strong>Free-Shipping Threshold Add-On &amp; Margin Lift Guard:</strong> ' +
      escapeHtml(ppFmtInr(m.addonPrice)) + ' mini-SKU (' + escapeHtml(ppFmtInr(m.addonCogs)) + ' COGS) ' +
      escapeHtml(shipStatus) + ' &rarr; <strong>' + escapeHtml(addonSign + ppFmtInr(m.addonNetProfit)) + '/order</strong> extra net profit ' +
      '(cart ' + escapeHtml(m.cartWithAddonMarginPct.toFixed(1)) + '% net), ' +
      '<strong>' + escapeHtml(monthSign + ppFmtInr(m.addonMonthlyLift25)) + '/mo</strong> lift at 25% attach on ' +
      escapeHtml(String(m.monthlyOrders)) + ' orders. Safe Add-On COGS Ceiling: <strong>&le; ' +
      escapeHtml(ppFmtInr(m.safeAddonCogsCeiling)) + '</strong> (for ' + escapeHtml(String(m.targetMarginPct)) + '% net margin).';
  }

  const parityEl = document.getElementById('ppParityGuard');
  if (parityEl) {
    if (m.mktOrderProfit <= 0) {
      parityEl.style.background = '#fef2f2';
      parityEl.style.borderColor = '#fecaca';
      parityEl.style.color = '#991b1b';
    } else if (m.mktMarginPct < m.targetMarginPct) {
      parityEl.style.background = '#fffbeb';
      parityEl.style.borderColor = '#fde68a';
      parityEl.style.color = '#92400e';
    } else {
      parityEl.style.background = '#eff6ff';
      parityEl.style.borderColor = '#bfdbfe';
      parityEl.style.color = '#1e3a8a';
    }
    const gapSign = m.parityMarginGapPct >= 0 ? '+' : '';
    const profitGapSign = m.parityProfitGap >= 0 ? '+' : '';
    const safeMktText = m.safeMktPrice > 0
      ? ppFmtInr(m.safeMktPrice) + ' (Charm ' + ppFmtInr(m.safeMktCharm) + ')'
      : 'Unattainable at ' + m.mktReferralPct + '% referral + ' + m.targetMarginPct + '% target';
    parityEl.innerHTML = '<strong>Marketplace vs Own-Site MRP Parity Guard:</strong> At <strong>' +
      escapeHtml(ppFmtInr(m.charmMrp)) + '</strong> parity (' + escapeHtml(String(m.mktReferralPct)) + '% referral + ' +
      escapeHtml(ppFmtInr(m.mktClosingFee)) + ' closing/weight fee), Marketplace nets <strong>' +
      escapeHtml(ppFmtInr(m.mktUnitProfit)) + '/unit</strong> (' + escapeHtml(ppFmtInr(m.mktOrderProfit)) + '/order, ' +
      escapeHtml(m.mktMarginPct.toFixed(1)) + '%) &mdash; Own-Site vs Marketplace Margin Gap: <strong>' +
      escapeHtml(gapSign + m.parityMarginGapPct.toFixed(1)) + ' pp</strong> (' +
      escapeHtml(profitGapSign + ppFmtInr(m.parityProfitGap)) + '/order). Safe Marketplace Selling Price (' +
      escapeHtml(String(m.targetMarginPct)) + '% target): <strong>' + escapeHtml(safeMktText) + '</strong>.';
  }

  const stackEl = document.getElementById('ppCouponStackGuard');
  if (stackEl) {
    if (m.stacked.profit <= 0) {
      stackEl.style.background = '#fef2f2';
      stackEl.style.borderColor = '#fecaca';
      stackEl.style.color = '#991b1b';
    } else if (m.stacked.marginPct < m.targetMarginPct) {
      stackEl.style.background = '#fffbeb';
      stackEl.style.borderColor = '#fde68a';
      stackEl.style.color = '#92400e';
    } else {
      stackEl.style.background = '#f0fdf4';
      stackEl.style.borderColor = '#bbf7d0';
      stackEl.style.color = '#14532d';
    }
    const stackStatus = m.stacked.profit <= 0
      ? 'Loss-making stack'
      : (m.stacked.marginPct < m.targetMarginPct ? 'Below ' + m.targetMarginPct + '% floor' : 'Safe above ' + m.targetMarginPct + '% floor');
    stackEl.innerHTML = '<strong>Coupon + Prepaid/UPI Stack Margin Floor Guard:</strong> Stacking <strong>' +
      escapeHtml(String(m.couponPct)) + '%</strong> coupon + <strong>' + escapeHtml(String(m.prepaidPct)) +
      '%</strong> UPI prepaid on ' + escapeHtml(ppFmtInr(m.charmMrp)) + ' drops realized cart to <strong>' +
      escapeHtml(ppFmtInr(m.stackedCartPrice)) + '</strong> &rarr; <strong>' +
      escapeHtml(ppFmtInr(m.stacked.profit)) + '/order</strong> (' + escapeHtml(m.stacked.marginPct.toFixed(1)) +
      '% net, -' + escapeHtml(ppFmtInr(m.stackProfitDrop)) + ' vs Charm MRP &middot; ' + escapeHtml(stackStatus) +
      '). Max safe coupon with ' + escapeHtml(String(m.prepaidPct)) + '% UPI: <strong>' +
      escapeHtml(m.maxSafeCouponPct.toFixed(1).replace('.0', '')) + '%</strong>.';
  }

  const emiEl = document.getElementById('ppEmiBnplGuard');
  if (emiEl) {
    if (m.emiSubventionPct <= 0) {
      emiEl.style.background = '#f0fdf4';
      emiEl.style.borderColor = '#bbf7d0';
      emiEl.style.color = '#14532d';
      emiEl.innerHTML = '<strong>No-Cost EMI &amp; BNPL Subvention Guard (0% FEE):</strong> No EMI/BNPL subvention entered. Bundle keeps full <strong>' + escapeHtml(ppFmtInr(m.bundle.profit)) + '/order (' + escapeHtml(m.bundle.marginPct.toFixed(1)) + '% net)</strong>.';
    } else if (!m.emiEligible) {
      emiEl.style.background = '#f0fdf4';
      emiEl.style.borderColor = '#bbf7d0';
      emiEl.style.color = '#14532d';
      emiEl.innerHTML = '<strong>No-Cost EMI &amp; BNPL Subvention Guard (GATED BELOW FLOOR):</strong> Bundle (' + escapeHtml(ppFmtInr(m.bundlePrice)) + ') sits below your <strong>' + escapeHtml(ppFmtInr(m.emiMinOrder)) + '</strong> EMI/BNPL minimum floor, shielding <strong>' + escapeHtml(ppFmtInr(m.emiFeeInr)) + '/order</strong> (' + escapeHtml(m.emiEffPct.toFixed(2)) + '% incl. 18% GST) from settlement erosion.';
    } else {
      if (m.emiNetProfit <= 0) {
        emiEl.style.background = '#fef2f2';
        emiEl.style.borderColor = '#fecaca';
        emiEl.style.color = '#991b1b';
      } else if (m.emiNetMarginPct < m.targetMarginPct) {
        emiEl.style.background = '#fffbeb';
        emiEl.style.borderColor = '#fde68a';
        emiEl.style.color = '#92400e';
      } else {
        emiEl.style.background = '#eff6ff';
        emiEl.style.borderColor = '#bfdbfe';
        emiEl.style.color = '#1e3a8a';
      }
      const statusTxt = m.emiNetMarginPct >= m.targetMarginPct
        ? 'Clears ' + m.targetMarginPct + '% target'
        : 'Drops below ' + m.targetMarginPct + '% target — raise EMI floor to ' + ppFmtInr(m.emiSafeFloor) + '+';
      emiEl.innerHTML = '<strong>No-Cost EMI &amp; BNPL Subvention Guard (' + escapeHtml(m.emiEffPct.toFixed(2)) + '% EFF. FEE):</strong> ' +
        escapeHtml(String(m.emiSubventionPct)) + '% subvention + 18% GST deducts <strong>' + escapeHtml(ppFmtInr(m.emiFeeInr)) + '/order</strong> from settlement, leaving <strong>' +
        escapeHtml(ppFmtInr(m.emiNetProfit)) + '/order (' + escapeHtml(m.emiNetMarginPct.toFixed(1)) + '% net)</strong> &mdash; ' + escapeHtml(statusTxt) + '.';
    }
  }
  const clEl = document.getElementById('ppClearanceFloorGuard');
  if (clEl) {
    if (m.clearanceNetProfit < 0) {
      clEl.style.background = '#fef2f2';
      clEl.style.borderColor = '#fecaca';
      clEl.style.color = '#991b1b';
      clEl.innerHTML = '<strong>EOSS Clearance Markdown Floor (LOSS ALERT):</strong> At <strong>' + escapeHtml(String(m.clearanceDiscPct)) + '% off (' + escapeHtml(ppFmtInr(m.clearancePrice)) + ')</strong> + ' + escapeHtml(ppFmtInr(m.clearanceAdCost)) + ' ad spend, each single-unit order <strong>loses ' + escapeHtml(ppFmtInr(Math.abs(m.clearanceNetProfit))) + ' (' + escapeHtml(m.clearanceMarginPct.toFixed(1)) + '%)</strong>. Max break-even markdown is <strong>' + escapeHtml(m.clearanceBreakEvenPct.toFixed(1)) + '% off</strong>; 2-unit bundle liquidation instead nets <strong>' + escapeHtml(ppFmtInr(m.bundleUnitNet)) + '/unit</strong>.';
    } else if (m.clearanceNetProfit < m.bundleUnitNet) {
      clEl.style.background = '#fffbeb';
      clEl.style.borderColor = '#fde68a';
      clEl.style.color = '#92400e';
      clEl.innerHTML = '<strong>EOSS Clearance Markdown Floor (BUNDLE WINS):</strong> Single-unit <strong>' + escapeHtml(String(m.clearanceDiscPct)) + '% off (' + escapeHtml(ppFmtInr(m.clearancePrice)) + ')</strong> nets only <strong>' + escapeHtml(ppFmtInr(m.clearanceNetProfit)) + '/unit (' + escapeHtml(m.clearanceMarginPct.toFixed(1)) + '%)</strong> after ' + escapeHtml(ppFmtInr(m.clearanceAdCost)) + ' ads (break-even: <strong>' + escapeHtml(m.clearanceBreakEvenPct.toFixed(1)) + '% off</strong>). A ' + escapeHtml(String(m.bundleUnits)) + '-unit bundle at ' + escapeHtml(String(m.bundleDiscPct)) + '% off recovers <strong>' + escapeHtml(ppFmtInr(m.bundleUnitNet)) + '/unit</strong>.';
    } else {
      clEl.style.background = '#f0fdf4';
      clEl.style.borderColor = '#bbf7d0';
      clEl.style.color = '#14532d';
      clEl.innerHTML = '<strong>EOSS Clearance Markdown Floor (SAFE CLEARANCE):</strong> At <strong>' + escapeHtml(String(m.clearanceDiscPct)) + '% off (' + escapeHtml(ppFmtInr(m.clearancePrice)) + ')</strong> + ' + escapeHtml(ppFmtInr(m.clearanceAdCost)) + ' ads, you net <strong>' + escapeHtml(ppFmtInr(m.clearanceNetProfit)) + '/order (' + escapeHtml(m.clearanceMarginPct.toFixed(1)) + '%)</strong>, staying inside your <strong>' + escapeHtml(m.clearanceBreakEvenPct.toFixed(1)) + '%</strong> break-even markdown ceiling.';
    }
  }
}

function applyPricePulsePreset(key, btn) {
  const p = PP_PRESETS[key];
  if (!p) return;
  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.value = v;
  };
  setVal('ppLabel', p.label);
  setVal('ppSinglePrice', p.singlePrice);
  setVal('ppUnitCogs', p.unitCogs);
  setVal('ppPackCost', p.packCost);
  setVal('ppShipCost', p.shipCost);
  setVal('ppCodFeePct', p.codFeePct);
  setVal('ppGstPct', p.gstPct);
  setVal('ppBundleUnits', p.bundleUnits);
  setVal('ppBundleDiscPct', p.bundleDiscPct);
  setVal('ppTargetMarginPct', p.targetMarginPct);
  setVal('ppAddonPrice', p.addonPrice);
  setVal('ppAddonCogs', p.addonCogs);
  setVal('ppMonthlyOrders', p.monthlyOrders);
  setVal('ppMktReferralPct', p.mktReferralPct !== undefined ? p.mktReferralPct : 15);
  setVal('ppMktClosingFee', p.mktClosingFee !== undefined ? p.mktClosingFee : 75);
  setVal('ppCouponPct', p.couponPct !== undefined ? p.couponPct : 10);
  setVal('ppPrepaidPct', p.prepaidPct !== undefined ? p.prepaidPct : 5);
  setVal('ppEmiSubventionPct', p.emiSubventionPct !== undefined ? p.emiSubventionPct : 6.5);
  setVal('ppEmiMinOrder', p.emiMinOrder !== undefined ? p.emiMinOrder : 999);
  setVal('ppClearanceDiscPct', p.clearanceDiscPct !== undefined ? p.clearanceDiscPct : 35);
  setVal('ppClearanceAdCost', p.clearanceAdCost !== undefined ? p.clearanceAdCost : 65);

  document.querySelectorAll('.pp-preset-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  calcPricePulse();
}

function applyCharmMrpToDiscount() {
  const m = computePricePulseMetrics();
  const fullBundleMrp = m.singlePrice * m.bundleUnits;
  if (fullBundleMrp <= 0) return;
  const snappedDisc = Math.max(0, Math.min(80, ((fullBundleMrp - m.charmMrp) / fullBundleMrp) * 100));
  const discEl = document.getElementById('ppBundleDiscPct');
  if (discEl) {
    discEl.value = snappedDisc.toFixed(1);
    calcPricePulse();
  }
  const note = document.getElementById('ppActionNote');
  if (note) note.textContent = 'Snapped bundle discount to ' + snappedDisc.toFixed(1) + '% to hit ' + ppFmtInr(m.charmMrp) + ' Charm MRP.';
}

function getSavedPricePulseScenarios() {
  try {
    const raw = localStorage.getItem(PP_SAVED_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function renderSavedPricePulseBar() {
  const container = document.getElementById('ppSavedList');
  const clearBtn = document.getElementById('ppClearSavedBtn');
  if (!container) return;
  const list = getSavedPricePulseScenarios();
  if (clearBtn) clearBtn.style.display = list.length ? 'inline-flex' : 'none';
  if (!list.length) {
    container.innerHTML = '<span class="muted" style="font-size:0.76rem;">No saved scenarios yet. Click "+ Save Scenario" to store up to 6 pricing anchors.</span>';
    return;
  }
  container.innerHTML = list.map((item, idx) => {
    const safeLabel = escapeHtml(item.label || ('Scenario ' + (idx + 1)));
    const safeCharm = escapeHtml(ppFmtInr(item.charmMrp || 0));
    return '<span class="bf-saved-chip">' +
      '<button type="button" class="bf-chip-load" onclick="loadPricePulseScenario(' + idx + ')">' + safeLabel + ' &middot; ' + safeCharm + '</button>' +
      '<button type="button" class="bf-chip-del" aria-label="Delete saved scenario" onclick="deletePricePulseScenario(' + idx + ')">&times;</button>' +
      '</span>';
  }).join('');
}

function savePricePulseScenario() {
  const m = computePricePulseMetrics();
  const list = getSavedPricePulseScenarios().filter(x => x.label !== m.label);
  list.unshift({
    label: m.label,
    singlePrice: m.singlePrice,
    unitCogs: m.unitCogs,
    packCost: m.packCost,
    shipCost: m.shipCost,
    codFeePct: m.codFeePct,
    gstPct: m.gstPct,
    bundleUnits: m.bundleUnits,
    bundleDiscPct: m.bundleDiscPct,
    targetMarginPct: m.targetMarginPct,
    addonPrice: m.addonPrice,
    addonCogs: m.addonCogs,
    monthlyOrders: m.monthlyOrders,
    mktReferralPct: m.mktReferralPct,
    mktClosingFee: m.mktClosingFee,
    couponPct: m.couponPct,
    prepaidPct: m.prepaidPct,
    emiSubventionPct: m.emiSubventionPct,
    emiMinOrder: m.emiMinOrder,
    clearanceDiscPct: m.clearanceDiscPct,
    clearanceAdCost: m.clearanceAdCost,
    charmMrp: m.charmMrp
  });
  try {
    localStorage.setItem(PP_SAVED_KEY, JSON.stringify(list.slice(0, 6)));
  } catch (e) {}
  renderSavedPricePulseBar();
}

function loadPricePulseScenario(idx) {
  const list = getSavedPricePulseScenarios();
  const item = list[idx];
  if (!item) return;
  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el && v !== undefined) el.value = v;
  };
  setVal('ppLabel', item.label);
  setVal('ppSinglePrice', item.singlePrice);
  setVal('ppUnitCogs', item.unitCogs);
  setVal('ppPackCost', item.packCost);
  setVal('ppShipCost', item.shipCost);
  setVal('ppCodFeePct', item.codFeePct);
  setVal('ppGstPct', item.gstPct);
  setVal('ppBundleUnits', item.bundleUnits);
  setVal('ppBundleDiscPct', item.bundleDiscPct);
  setVal('ppTargetMarginPct', item.targetMarginPct);
  setVal('ppAddonPrice', item.addonPrice !== undefined ? item.addonPrice : 199);
  setVal('ppAddonCogs', item.addonCogs !== undefined ? item.addonCogs : 48);
  setVal('ppMonthlyOrders', item.monthlyOrders !== undefined ? item.monthlyOrders : 400);
  setVal('ppMktReferralPct', item.mktReferralPct !== undefined ? item.mktReferralPct : 15);
  setVal('ppMktClosingFee', item.mktClosingFee !== undefined ? item.mktClosingFee : 75);
  setVal('ppCouponPct', item.couponPct !== undefined ? item.couponPct : 10);
  setVal('ppPrepaidPct', item.prepaidPct !== undefined ? item.prepaidPct : 5);
  setVal('ppEmiSubventionPct', item.emiSubventionPct !== undefined ? item.emiSubventionPct : 6.5);
  setVal('ppEmiMinOrder', item.emiMinOrder !== undefined ? item.emiMinOrder : 999);
  setVal('ppClearanceDiscPct', item.clearanceDiscPct !== undefined ? item.clearanceDiscPct : 35);
  setVal('ppClearanceAdCost', item.clearanceAdCost !== undefined ? item.clearanceAdCost : 65);
  calcPricePulse();
}

function deletePricePulseScenario(idx) {
  const list = getSavedPricePulseScenarios();
  list.splice(idx, 1);
  try {
    localStorage.setItem(PP_SAVED_KEY, JSON.stringify(list));
  } catch (e) {}
  renderSavedPricePulseBar();
}

function clearPricePulseSaved() {
  try {
    localStorage.removeItem(PP_SAVED_KEY);
  } catch (e) {}
  renderSavedPricePulseBar();
}

function exportPricePulseCsv() {
  const saved = getSavedPricePulseScenarios();
  const current = computePricePulseMetrics();
  const items = saved.length ? saved : [{
    label: current.label,
    singlePrice: current.singlePrice,
    unitCogs: current.unitCogs,
    packCost: current.packCost,
    shipCost: current.shipCost,
    codFeePct: current.codFeePct,
    gstPct: current.gstPct,
    bundleUnits: current.bundleUnits,
    bundleDiscPct: current.bundleDiscPct,
    targetMarginPct: current.targetMarginPct,
    addonPrice: current.addonPrice,
    addonCogs: current.addonCogs,
    monthlyOrders: current.monthlyOrders,
    mktReferralPct: current.mktReferralPct,
    mktClosingFee: current.mktClosingFee
  }];
  const headers = [
    'Label', 'Single Price (INR)', 'Unit COGS (INR)', 'Pack (INR)', 'Ship+RTO (INR)',
    'COD Fee (%)', 'GST (%)', 'Bundle Units', 'Bundle Disc (%)', 'Bundle Price (INR)',
    'Suggested Charm MRP (INR)', 'Bundle Net Profit (INR)', 'Bundle Net Margin (%)',
    'Add-On Price (INR)', 'Add-On COGS (INR)', 'Add-On Net Profit (INR)',
    'Monthly Lift 25% Attach (INR)', 'Safe Add-On COGS Ceiling (INR)',
    'Mkt Referral (%)', 'Mkt Closing Fee (INR)', 'Mkt Net Profit/Unit (INR)',
    'Own-Site vs Mkt Gap (pp)', 'Safe Mkt Price (INR)'
  ];
  const rows = [headers.map(escapeCsvCell).join(',')];
  items.forEach(it => {
    const bp = Math.max(1, it.singlePrice * it.bundleUnits * (1 - it.bundleDiscPct / 100));
    const b = ppCalcAtPrice(bp, it.bundleUnits, it.unitCogs, it.packCost, it.shipCost, it.codFeePct, it.gstPct);
    const ch = ppSuggestCharmMrp(bp);
    const ap = Number.isFinite(it.addonPrice) ? it.addonPrice : 199;
    const ac = Number.isFinite(it.addonCogs) ? it.addonCogs : 48;
    const mo = Number.isFinite(it.monthlyOrders) ? it.monthlyOrders : 400;
    const tm = Number.isFinite(it.targetMarginPct) ? it.targetMarginPct : 22;
    const aGst = ap - (ap / (1 + it.gstPct / 100));
    const aCod = ap * (it.codFeePct / 100);
    const aNet = ap - aGst - aCod - ac;
    const aLift = Math.round(mo * 0.25 * aNet);
    const aCeil = Math.max(0, ap * ((1 / (1 + it.gstPct / 100)) - (it.codFeePct / 100) - (tm / 100)));
    const mr = Number.isFinite(it.mktReferralPct) ? it.mktReferralPct : 15;
    const mc = Number.isFinite(it.mktClosingFee) ? it.mktClosingFee : 75;
    const chOwn = ppCalcAtPrice(ch, it.bundleUnits, it.unitCogs, it.packCost, it.shipCost, it.codFeePct, it.gstPct);
    const mGst = ch - (ch / (1 + it.gstPct / 100));
    const mRef = ch * (mr / 100);
    const mNet = ch - ((it.unitCogs * it.bundleUnits) + it.packCost + mc + mRef + mGst);
    const mUnitNet = mNet / Math.max(1, it.bundleUnits);
    const mMargin = ch > 0 ? (mNet / ch) * 100 : 0;
    const mGap = chOwn.marginPct - mMargin;
    const mDenom = (1 / (1 + it.gstPct / 100)) - (mr / 100) - (tm / 100);
    const mFixed = (it.unitCogs * it.bundleUnits) + it.packCost + mc;
    const mSafe = mDenom > 0.02 ? Math.ceil(mFixed / mDenom) : 0;
    rows.push([
      it.label, Math.round(it.singlePrice), Math.round(it.unitCogs), Math.round(it.packCost),
      Math.round(it.shipCost), it.codFeePct, it.gstPct, it.bundleUnits, it.bundleDiscPct,
      Math.round(bp), ch, Math.round(b.profit), b.marginPct.toFixed(1) + '%',
      Math.round(ap), Math.round(ac), Math.round(aNet), aLift, Math.round(aCeil),
      mr, Math.round(mc), Math.round(mUnitNet), mGap.toFixed(1) + ' pp', mSafe
    ].map(escapeCsvCell).join(','));
  });
  const csvContent = '\uFEFF' + rows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kitedesk-pricepulse-scenarios.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function buildPricePulseBriefText(m) {
  return [
    'D2C Pricing & Bundle Brief — ' + m.label + ' (PricePulse by KiteDesk)',
    'Single-Unit: ' + ppFmtInr(m.singlePrice) + ' -> Net Profit ' + ppFmtInr(m.single.profit) + ' (' + m.single.marginPct.toFixed(1) + '%)',
    'Bundle (' + m.bundleUnits + ' units @ ' + m.bundleDiscPct + '% off): ' + ppFmtInr(m.bundlePrice) + ' -> Net Profit ' + ppFmtInr(m.bundle.profit) + ' (' + m.bundle.marginPct.toFixed(1) + '%)',
    'Suggested Charm MRP: ' + ppFmtInr(m.charmMrp) + ' -> Net Profit ' + ppFmtInr(m.charm.profit) + ' (' + m.charm.marginPct.toFixed(1) + '%)',
    'Free-Shipping Floor: ' + (m.freeShipFloor > 0 ? ppFmtInr(m.freeShipFloor) + ' (Tag ' + ppFmtInr(m.freeShipCharm) + ')' : 'N/A'),
    '+10% Discount Erosion (' + m.erodedDiscPct + '% off): ' + ppFmtInr(m.eroded.profit) + ' (' + m.eroded.marginPct.toFixed(1) + '%, -' + ppFmtInr(m.erosionDrop) + '/order)',
    'Bundle Volume Guardrail: ' + m.volGuardrailText,
    'Free-Shipping Add-On Guard (' + ppFmtInr(m.addonPrice) + ' @ ' + ppFmtInr(m.addonCogs) + ' COGS): ' +
      (m.addonNetProfit >= 0 ? '+' : '') + ppFmtInr(m.addonNetProfit) + '/order | ' +
      (m.addonMonthlyLift25 >= 0 ? '+' : '') + ppFmtInr(m.addonMonthlyLift25) + '/mo (25% attach on ' + m.monthlyOrders + ' orders) | Safe COGS <= ' + ppFmtInr(m.safeAddonCogsCeiling),
    'Marketplace Parity @ ' + ppFmtInr(m.charmMrp) + ' (' + m.mktReferralPct + '% ref + ' + ppFmtInr(m.mktClosingFee) + ' closing): ' +
      ppFmtInr(m.mktUnitProfit) + '/unit (' + m.mktMarginPct.toFixed(1) + '%) | Gap: ' +
      (m.parityMarginGapPct >= 0 ? '+' : '') + m.parityMarginGapPct.toFixed(1) + ' pp | Safe Mkt Price: ' +
      (m.safeMktPrice > 0 ? ppFmtInr(m.safeMktPrice) : 'N/A')
    ,'No-Cost EMI / BNPL Guard (' + m.emiEffPct.toFixed(2) + '% eff. on >= ' + ppFmtInr(m.emiMinOrder) + '): -' + ppFmtInr(m.emiFeeInr) + '/order -> ' + ppFmtInr(m.emiNetProfit) + '/order (' + m.emiNetMarginPct.toFixed(1) + '% net)'
  ].join('\n');
}

function copyPricePulseBrief(btn) {
  const m = computePricePulseMetrics();
  copyWithFallback(buildPricePulseBriefText(m), btn);
}

function openPricePulseWhatsAppBrief() {
  const m = computePricePulseMetrics();
  const url = 'https://wa.me/?text=' + encodeURIComponent(buildPricePulseBriefText(m));
  window.open(url, '_blank', 'noopener,noreferrer');
}


/* === ReturnPulse — Indian D2C Returns, Size-Exchange & Store-Credit Recovery Calculator === */
const RET_SAVED_KEY = 'ret_saved_scenarios';
const RET_PRESETS = {
  apparel_kurtas: {
    label: 'Apparel & Kurtas (22% Return)',
    orders: 1200, asp: 1499, marginPct: 62, returnPct: 22, revCost: 165,
    restockPct: 82, creditPct: 25, bonusPct: 10,
    fitToolCost: 2500, fitDropPts: 4.0, refurbCost: 55, liquidRecoveryPct: 35,
    codSharePct: 62, codMultiplier: 2.4, qcRejectPct: 12, qcFee: 199, refundFee: 79
  },
  footwear_swap: {
    label: 'Footwear Size-Swap (18% Return)',
    orders: 900, asp: 2199, marginPct: 58, returnPct: 18, revCost: 190,
    restockPct: 88, creditPct: 40, bonusPct: 10,
    fitToolCost: 3500, fitDropPts: 3.5, refurbCost: 85, liquidRecoveryPct: 40,
    codSharePct: 55, codMultiplier: 2.2, qcRejectPct: 10, qcFee: 249, refundFee: 99
  },
  skincare_wellness: {
    label: 'Skincare & Wellness (6% Return)',
    orders: 2000, asp: 799, marginPct: 72, returnPct: 6, revCost: 135,
    restockPct: 35, creditPct: 45, bonusPct: 15,
    fitToolCost: 1500, fitDropPts: 1.5, refurbCost: 40, liquidRecoveryPct: 20,
    codSharePct: 48, codMultiplier: 1.8, qcRejectPct: 18, qcFee: 149, refundFee: 49
  }
};

function retFmtInr(n) {
  const num = Number.isFinite(n) ? Math.round(n) : 0;
  const absStr = Math.abs(num).toLocaleString('en-IN');
  return (num < 0 ? '-₹' : '₹') + absStr;
}

function computeReturnPulseMetrics() {
  const getNum = (id, defVal) => {
    const el = document.getElementById(id);
    if (!el) return defVal;
    const v = parseFloat(el.value);
    return Number.isFinite(v) ? v : defVal;
  };
  const labelEl = document.getElementById('retLabel');
  const label = (labelEl && labelEl.value.trim()) ? labelEl.value.trim() : 'Apparel & Kurtas (22% Return)';

  const orders = Math.max(1, getNum('retOrders', 1200));
  const asp = Math.max(1, getNum('retAsp', 1499));
  const marginPct = Math.max(1, Math.min(95, getNum('retMarginPct', 62)));
  const returnPct = Math.max(0, Math.min(95, getNum('retReturnPct', 22)));
  const revCost = Math.max(0, getNum('retRevCost', 165));
  const restockPct = Math.max(0, Math.min(100, getNum('retRestockPct', 82)));
  const creditPct = Math.max(0, Math.min(100, getNum('retCreditPct', 25)));
  const bonusPct = Math.max(0, Math.min(50, getNum('retBonusPct', 10)));
  const refundFee = Math.max(0, Math.min(500, getNum('retRefundFee', 79)));

  const grossRev = orders * asp;
  const returnedUnits = orders * (returnPct / 100);
  const grossReturnVal = returnedUnits * asp;

  const creditShare = creditPct / 100;
  const refundShare = 1 - creditShare;
  const creditUnits = returnedUnits * creditShare;
  const refundUnits = returnedUnits * refundShare;

  const marginPerUnit = asp * (marginPct / 100);
  const cogsPerUnit = asp - marginPerUnit;
  const unrestockableCogs = cogsPerUnit * (1 - restockPct / 100);
  const bonusCogsPerCredit = asp * (bonusPct / 100) * (1 - marginPct / 100);

  const drainPerRefund = marginPerUnit + revCost + unrestockableCogs;
  const drainPerCredit = revCost + unrestockableCogs + bonusCogsPerCredit;

  const netDrain = refundUnits * drainPerRefund + creditUnits * drainPerCredit;
  const netDrainPctOfRev = grossRev > 0 ? (netDrain / grossRev) * 100 : 0;

  const savedPerCredit = Math.max(0, drainPerRefund - drainPerCredit);
  const cashSaved = creditUnits * savedPerCredit;
  const damageLoss = returnedUnits * unrestockableCogs;

  const blendedDrainPerReturn = refundShare * drainPerRefund + creditShare * drainPerCredit;
  const breakEvenCeiling = blendedDrainPerReturn > 0
    ? Math.min(100, (marginPerUnit / blendedDrainPerReturn) * 100)
    : 100;

  const shiftedCreditPct = Math.min(100, creditPct + 20);
  const deltaCreditShare = Math.max(0, (shiftedCreditPct - creditPct) / 100);
  const shiftMonthlyUplift = returnedUnits * deltaCreditShare * savedPerCredit;
  const shiftAnnualUplift = shiftMonthlyUplift * 12;

  const fitToolCost = Math.max(0, getNum('retFitToolCost', 2500));
  const rawFitDropPts = Math.max(0, Math.min(30, getNum('retFitDropPts', 4.0)));
  const fitDropPts = Math.min(returnPct, rawFitDropPts);
  const fitOrdersSaved = orders * (fitDropPts / 100);
  const fitGrossRecovery = fitOrdersSaved * blendedDrainPerReturn;
  const fitNetGain = fitGrossRecovery - fitToolCost;
  const fitRoiPct = fitToolCost > 0 ? (fitNetGain / fitToolCost) * 100 : (fitGrossRecovery > 0 ? 999 : 0);
  const fitPaybackDays = fitGrossRecovery > 0 && fitToolCost > 0 ? Math.max(1, Math.round((fitToolCost / fitGrossRecovery) * 30)) : 0;

  const refurbCost = Math.max(0, getNum('retRefurbCost', 55));
  const liquidRecoveryPct = Math.max(0, Math.min(95, getNum('retLiquidRecoveryPct', 35)));
  const nonRestockableUnits = returnedUnits * (1 - restockPct / 100);
  const grossLiquidPerUnit = asp * (liquidRecoveryPct / 100);
  const netLiquidPerUnit = grossLiquidPerUnit - refurbCost;
  const liquidVerdict = (nonRestockableUnits > 0 && netLiquidPerUnit > 0) ? 'REFURBISH & LIQUIDATE' : 'SCRAP';
  const liquidMonthlyRecovered = liquidVerdict === 'REFURBISH & LIQUIDATE' ? nonRestockableUnits * netLiquidPerUnit : 0;
  const liquidAnnualRecovered = liquidMonthlyRecovered * 12;
  const liquidDrainReductionPct = (netDrain > 0 && liquidMonthlyRecovered > 0) ? Math.min(100, (liquidMonthlyRecovered / netDrain) * 100) : 0;
  const scrapSavingsIfSkipped = (nonRestockableUnits > 0 && netLiquidPerUnit <= 0) ? nonRestockableUnits * Math.abs(netLiquidPerUnit) : 0;

  const codSharePct = Math.max(0, Math.min(100, getNum('retCodSharePct', 62)));
  const codMultiplier = Math.max(1.0, Math.min(5.0, getNum('retCodMultiplier', 2.4)));
  const codShare = codSharePct / 100;
  const prepaidShare = 1 - codShare;
  const denom = prepaidShare + codShare * codMultiplier;
  const prepaidReturnPct = denom > 0 ? returnPct / denom : 0;
  const codReturnPct = Math.min(95, prepaidReturnPct * codMultiplier);
  const codOrders = orders * codShare;
  const prepaidOrders = orders * prepaidShare;
  const codReturnedUnits = codOrders * (codReturnPct / 100);
  const prepaidReturnedUnits = prepaidOrders * (prepaidReturnPct / 100);
  const codDrain = codReturnedUnits * blendedDrainPerReturn;
  const prepaidDrain = prepaidReturnedUnits * blendedDrainPerReturn;
  const codDrainSharePct = netDrain > 0 ? (codDrain / netDrain) * 100 : 0;
  const codShiftPts = Math.min(15, codSharePct);
  const upiShiftOrders = orders * (codShiftPts / 100);
  const upiShiftReturnsAvoided = upiShiftOrders * Math.max(0, (codReturnPct - prepaidReturnPct) / 100);
  const upiShiftMonthlySavings = upiShiftReturnsAvoided * blendedDrainPerReturn;
  const upiShiftAnnualSavings = upiShiftMonthlySavings * 12;

  const qcRejectPct = Math.max(0, Math.min(100, getNum('retQcRejectPct', 12)));
  const qcFee = Math.max(0, Math.min(asp, getNum('retQcFee', 199)));
  const qcFlaggedUnits = returnedUnits * (qcRejectPct / 100);
  const qcMonthlyRecovery = qcFlaggedUnits * qcFee;
  const qcAnnualRecovery = qcMonthlyRecovery * 12;
  const netDrainAfterQc = Math.max(0, netDrain - qcMonthlyRecovery);
  const qcDrainCutPct = netDrain > 0 ? Math.min(100, (qcMonthlyRecovery / netDrain) * 100) : 0;

  const refundFeeMonthlyRecovery = refundUnits * refundFee;
  const refundFeeAnnualRecovery = refundFeeMonthlyRecovery * 12;
  const netDrainAfterRefundFee = Math.max(0, netDrain - refundFeeMonthlyRecovery);
  const refundFeeDrainCutPct = netDrain > 0 ? Math.min(100, (refundFeeMonthlyRecovery / netDrain) * 100) : 0;

  return {
    label, orders, asp, marginPct, returnPct, revCost, restockPct, creditPct, bonusPct,
    fitToolCost, fitDropPts, fitOrdersSaved, fitGrossRecovery, fitNetGain, fitRoiPct, fitPaybackDays,
    refurbCost, liquidRecoveryPct, nonRestockableUnits, grossLiquidPerUnit, netLiquidPerUnit,
    liquidVerdict, liquidMonthlyRecovered, liquidAnnualRecovered, liquidDrainReductionPct, scrapSavingsIfSkipped,
    codSharePct, codMultiplier, prepaidReturnPct, codReturnPct, codReturnedUnits, prepaidReturnedUnits,
    codDrain, prepaidDrain, codDrainSharePct, codShiftPts, upiShiftReturnsAvoided, upiShiftMonthlySavings, upiShiftAnnualSavings,
    qcRejectPct, qcFee, qcFlaggedUnits, qcMonthlyRecovery, qcAnnualRecovery, netDrainAfterQc, qcDrainCutPct,
    refundFee, refundFeeMonthlyRecovery, refundFeeAnnualRecovery, netDrainAfterRefundFee, refundFeeDrainCutPct,
    grossRev, returnedUnits, grossReturnVal, creditUnits, refundUnits,
    netDrain, netDrainPctOfRev, cashSaved, damageLoss, breakEvenCeiling,
    shiftedCreditPct, shiftMonthlyUplift, shiftAnnualUplift
  };
}

function calcReturnPulse() {
  if (!document.getElementById('retOrders')) return;
  const m = computeReturnPulseMetrics();

  const setText = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };

  setText('retGrossReturnVal', retFmtInr(m.grossReturnVal));
  setText('retNetDrain', retFmtInr(m.netDrain) + ' (' + m.netDrainPctOfRev.toFixed(1) + '%)');
  setText('retCashSaved', retFmtInr(m.cashSaved) + '/mo');
  setText('retBreakEvenCeiling', m.breakEvenCeiling.toFixed(1) + '%');
  setText('retShiftUplift', '+' + retFmtInr(m.shiftMonthlyUplift) + '/mo (+' + retFmtInr(m.shiftAnnualUplift) + '/yr)');
  setText('retOrderSplit', Math.round(m.refundUnits) + ' refunds / ' + Math.round(m.creditUnits) + ' credits');
  setText('retDamageLoss', retFmtInr(m.damageLoss) + '/mo');

  const banner = document.getElementById('retGuardBanner');
  if (banner) {
    if (m.netDrainPctOfRev > 15) {
      banner.style.background = '#fef2f2';
      banner.style.borderColor = '#fecaca';
      banner.style.color = '#991b1b';
      banner.textContent = 'High Return Drain Alert (' + m.netDrainPctOfRev.toFixed(1) + '% of revenue): Shifting store-credit/exchange from ' + m.creditPct + '% to ' + m.shiftedCreditPct + '% recovers +' + retFmtInr(m.shiftMonthlyUplift) + '/mo immediately.';
    } else if (m.creditPct < 35) {
      banner.style.background = '#fef3c7';
      banner.style.borderColor = '#fde68a';
      banner.style.color = '#92400e';
      banner.textContent = 'Recovery Opportunity: Adding a 1-tap WhatsApp size-exchange flow with ' + m.bonusPct + '% bonus credit can lift recovery to ' + m.shiftedCreditPct + '% and save +' + retFmtInr(m.shiftAnnualUplift) + '/year.';
    } else {
      banner.style.background = '#ecfdf5';
      banner.style.borderColor = '#a7f3d0';
      banner.style.color = '#065f46';
      banner.textContent = 'Healthy Return Recovery (' + m.creditPct + '% credit/exchange): Saving ' + retFmtInr(m.cashSaved) + '/mo while staying well below your ' + m.breakEvenCeiling.toFixed(1) + '% break-even return ceiling.';
    }
  }

  const fitGuard = document.getElementById('rpInterventionGuard');
  if (fitGuard) {
    if (m.fitDropPts <= 0 || m.fitOrdersSaved <= 0) {
      fitGuard.style.background = '#f1f5f9';
      fitGuard.style.borderColor = '#cbd5e1';
      fitGuard.style.color = '#334155';
      fitGuard.innerHTML = '<strong>Size-Chart / Video-Fit ROI Guard:</strong> Enter an expected return-rate drop (&gt;0% pts) to model monthly parcels saved and net cash recovery.';
    } else if (m.fitNetGain > 0) {
      fitGuard.style.background = '#ecfdf5';
      fitGuard.style.borderColor = '#a7f3d0';
      fitGuard.style.color = '#065f46';
      fitGuard.innerHTML = '<strong>Size-Chart / Video-Fit ROI Guard (GO &mdash; ' + escapeHtml(Math.round(m.fitRoiPct) + '% ROI') + '):</strong> Cutting returns by ' + escapeHtml(m.fitDropPts.toFixed(1) + '% pts') + ' prevents <strong>' + escapeHtml(String(Math.round(m.fitOrdersSaved))) + ' returns/mo</strong> (' + escapeHtml(retFmtInr(m.fitGrossRecovery)) + ' drain avoided) &rarr; <strong>' + escapeHtml('+' + retFmtInr(m.fitNetGain) + '/mo net gain') + '</strong> after ' + escapeHtml(retFmtInr(m.fitToolCost)) + ' tool cost' + (m.fitPaybackDays > 0 ? ' (payback in ~' + escapeHtml(String(m.fitPaybackDays)) + ' days).' : '.');
    } else {
      fitGuard.style.background = '#fef2f2';
      fitGuard.style.borderColor = '#fecaca';
      fitGuard.style.color = '#991b1b';
      fitGuard.innerHTML = '<strong>Size-Chart / Video-Fit ROI Guard (NEGATIVE ROI):</strong> ' + escapeHtml(String(Math.round(m.fitOrdersSaved))) + ' prevented returns/mo only recover ' + escapeHtml(retFmtInr(m.fitGrossRecovery)) + ', below your ' + escapeHtml(retFmtInr(m.fitToolCost)) + '/mo tool cost (' + escapeHtml(retFmtInr(m.fitNetGain)) + '/mo).';
    }
  }

  const liqGuard = document.getElementById('rpLiquidationRecoveryGuard');
  if (liqGuard) {
    if (m.nonRestockableUnits <= 0) {
      liqGuard.style.background = '#f1f5f9';
      liqGuard.style.borderColor = '#cbd5e1';
      liqGuard.style.color = '#334155';
      liqGuard.innerHTML = '<strong>Non-Restockable Seconds / Refurbish Liquidation Guard:</strong> 100% restockable rate &mdash; 0 damaged/open-box units/mo requiring liquidation.';
    } else if (m.liquidVerdict === 'REFURBISH & LIQUIDATE') {
      liqGuard.style.background = '#ecfdf5';
      liqGuard.style.borderColor = '#a7f3d0';
      liqGuard.style.color = '#065f46';
      liqGuard.innerHTML = '<strong>Non-Restockable Seconds / Refurbish Liquidation Guard (' + escapeHtml(m.liquidVerdict) + '):</strong> Liquidating ' + escapeHtml(String(Math.round(m.nonRestockableUnits))) + ' non-restockable units/mo at ' + escapeHtml(m.liquidRecoveryPct + '% of ASP') + ' after ' + escapeHtml(retFmtInr(m.refurbCost)) + '/unit repack recovers <strong>' + escapeHtml('+' + retFmtInr(m.liquidMonthlyRecovered) + '/mo') + '</strong> (' + escapeHtml('+' + retFmtInr(m.liquidAnnualRecovered) + '/yr') + '), cutting net return drain by <strong>' + escapeHtml(m.liquidDrainReductionPct.toFixed(1) + '%') + '</strong>.';
    } else {
      liqGuard.style.background = '#fef2f2';
      liqGuard.style.borderColor = '#fecaca';
      liqGuard.style.color = '#991b1b';
      liqGuard.innerHTML = '<strong>Non-Restockable Seconds / Refurbish Liquidation Guard (' + escapeHtml(m.liquidVerdict) + '):</strong> B2B lot value (' + escapeHtml(retFmtInr(m.grossLiquidPerUnit)) + '/unit) minus refurbish cost (' + escapeHtml(retFmtInr(m.refurbCost)) + '/unit) nets <strong>' + escapeHtml(retFmtInr(m.netLiquidPerUnit) + '/unit') + '</strong> across ' + escapeHtml(String(Math.round(m.nonRestockableUnits))) + ' units/mo &mdash; write off &amp; scrap to avoid ' + escapeHtml(retFmtInr(m.scrapSavingsIfSkipped)) + '/mo extra repack loss.';
    }
  }

  const codGuard = document.getElementById('rpCodPrepaidGapGuard');
  if (codGuard) {
    if (m.returnPct <= 0 || m.codSharePct <= 0) {
      codGuard.style.background = '#f1f5f9';
      codGuard.style.borderColor = '#cbd5e1';
      codGuard.style.color = '#334155';
      codGuard.innerHTML = '<strong>COD vs Prepaid Return-Rate Gap &amp; Instant-Exchange Bonus Guard:</strong> 100% Prepaid or 0% return rate &mdash; zero COD return multiplier drag.';
    } else {
      const isHighCodDrag = m.codDrainSharePct >= 65;
      codGuard.style.background = isHighCodDrag ? '#eff6ff' : '#ecfdf5';
      codGuard.style.borderColor = isHighCodDrag ? '#bfdbfe' : '#a7f3d0';
      codGuard.style.color = isHighCodDrag ? '#1e3a8a' : '#065f46';
      codGuard.innerHTML =
        '<strong>COD vs Prepaid Return-Rate Gap &amp; Instant-Exchange Bonus Guard (' + escapeHtml(m.codSharePct.toFixed(0) + '% COD') + ' &times; ' + escapeHtml(m.codMultiplier.toFixed(1) + 'x') + '):</strong> ' +
        'COD returns at <strong>' + escapeHtml(m.codReturnPct.toFixed(1) + '%') + '</strong> (' + escapeHtml(retFmtInr(m.codDrain) + '/mo') + ', ' + escapeHtml(m.codDrainSharePct.toFixed(0) + '% of drain') + ') vs Prepaid at <strong>' + escapeHtml(m.prepaidReturnPct.toFixed(1) + '%') + '</strong> (' + escapeHtml(retFmtInr(m.prepaidDrain) + '/mo') + '). ' +
        'Shifting <strong>+' + escapeHtml(m.codShiftPts.toFixed(0) + '% COD &rarr; Prepaid UPI') + '</strong> avoids <strong>' + escapeHtml(String(Math.round(m.upiShiftReturnsAvoided))) + ' returns/mo</strong> and saves <strong>' + escapeHtml('+' + retFmtInr(m.upiShiftMonthlySavings) + '/mo') + '</strong> (' + escapeHtml('+' + retFmtInr(m.upiShiftAnnualSavings) + '/yr') + ').';
    }
  }


  const qcGuard = document.getElementById('rpQcDeductionGuard');
  if (qcGuard) {
    if (m.qcFlaggedUnits <= 0 || m.qcFee <= 0) {
      qcGuard.style.background = '#f1f5f9';
      qcGuard.style.borderColor = '#cbd5e1';
      qcGuard.style.color = '#334155';
      qcGuard.innerHTML = '<strong>Wardrobing &amp; Partial-Refund QC Fee Shield:</strong> Set tampered/tagless % and QC deduction (&gt;&#8377;0) to model cash recovered from used returns.';
    } else {
      qcGuard.style.background = '#ecfdf5';
      qcGuard.style.borderColor = '#a7f3d0';
      qcGuard.style.color = '#065f46';
      qcGuard.innerHTML =
        '<strong>Wardrobing &amp; QC Fee Shield (' + escapeHtml(m.qcRejectPct.toFixed(0) + '% Flagged') + ' &times; ' + escapeHtml(retFmtInr(m.qcFee)) + '):</strong> ' +
        'Deducting ' + escapeHtml(retFmtInr(m.qcFee)) + '/unit across <strong>' + escapeHtml(String(Math.round(m.qcFlaggedUnits))) + ' tampered/tagless returns/mo</strong> recovers <strong>' + escapeHtml('+' + retFmtInr(m.qcMonthlyRecovery) + '/mo') + '</strong> (' + escapeHtml('+' + retFmtInr(m.qcAnnualRecovery) + '/yr') + '), cutting net return drain by <strong>' + escapeHtml(m.qcDrainCutPct.toFixed(1) + '%') + '</strong> to ' + escapeHtml(retFmtInr(m.netDrainAfterQc)) + '/mo.';
    }
  }
  const rfEl = document.getElementById('rpRefundFeeGuard');
  if (rfEl) {
    if (m.refundFee <= 0 || m.refundUnits <= 0) {
      rfEl.style.background = '#fffbeb';
      rfEl.style.borderColor = '#fde68a';
      rfEl.style.color = '#92400e';
      rfEl.innerHTML = '<strong>Cash-Refund Handling Fee vs Free Exchange Guard (₹0 FEE):</strong> Free cash refunds absorb 100% of reverse-pickup cost (' + escapeHtml(retFmtInr(m.revCost)) + '/return). Adding a ₹79 cash-refund fee while keeping size exchanges ₹0 cuts refund drain immediately.';
    } else {
      rfEl.style.background = '#ecfdf5';
      rfEl.style.borderColor = '#a7f3d0';
      rfEl.style.color = '#065f46';
      rfEl.innerHTML = '<strong>Cash-Refund Handling Fee vs Free Exchange Guard (' + escapeHtml(retFmtInr(m.refundFee)) + '/REFUND):</strong> Charging ' + escapeHtml(retFmtInr(m.refundFee)) + ' on <strong>' + escapeHtml(Math.round(m.refundUnits).toLocaleString('en-IN')) + ' cash refunds/mo</strong> (while keeping exchanges ₹0) recovers <strong>' + escapeHtml('+' + retFmtInr(m.refundFeeMonthlyRecovery) + '/mo') + '</strong> (' + escapeHtml('+' + retFmtInr(m.refundFeeAnnualRecovery) + '/yr') + '), cutting net return drain by <strong>' + escapeHtml(m.refundFeeDrainCutPct.toFixed(1) + '%') + '</strong> to ' + escapeHtml(retFmtInr(m.netDrainAfterRefundFee)) + '/mo.';
    }
  }
}

function applyReturnPulsePreset(key, btn) {
  const p = RET_PRESETS[key];
  if (!p) return;
  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.value = v;
  };
  setVal('retLabel', p.label);
  setVal('retOrders', p.orders);
  setVal('retAsp', p.asp);
  setVal('retMarginPct', p.marginPct);
  setVal('retReturnPct', p.returnPct);
  setVal('retRevCost', p.revCost);
  setVal('retRestockPct', p.restockPct);
  setVal('retCreditPct', p.creditPct);
  setVal('retBonusPct', p.bonusPct);
  setVal('retFitToolCost', p.fitToolCost !== undefined ? p.fitToolCost : 2500);
  setVal('retFitDropPts', p.fitDropPts !== undefined ? p.fitDropPts : 4.0);
  setVal('retRefurbCost', p.refurbCost !== undefined ? p.refurbCost : 55);
  setVal('retLiquidRecoveryPct', p.liquidRecoveryPct !== undefined ? p.liquidRecoveryPct : 35);
  setVal('retCodSharePct', p.codSharePct !== undefined ? p.codSharePct : 62);
  setVal('retCodMultiplier', p.codMultiplier !== undefined ? p.codMultiplier : 2.4);
  setVal('retQcRejectPct', p.qcRejectPct !== undefined ? p.qcRejectPct : 12);
  setVal('retQcFee', p.qcFee !== undefined ? p.qcFee : 199);
  setVal('retRefundFee', p.refundFee !== undefined ? p.refundFee : 79);

  document.querySelectorAll('.ret-preset-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  calcReturnPulse();
}

function getSavedReturnPulseScenarios() {
  try {
    const raw = localStorage.getItem(RET_SAVED_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function renderSavedReturnPulseBar() {
  const container = document.getElementById('retSavedList');
  const clearBtn = document.getElementById('retClearSavedBtn');
  if (!container) return;
  const list = getSavedReturnPulseScenarios();
  if (clearBtn) clearBtn.style.display = list.length ? 'inline-flex' : 'none';
  if (!list.length) {
    container.innerHTML = '<span class="muted" style="font-size:0.76rem;">No saved scenarios yet. Click "+ Save Scenario" to store up to 6 return models.</span>';
    return;
  }
  container.innerHTML = list.map((item, idx) => {
    const safeLabel = escapeHtml(item.label || ('Scenario ' + (idx + 1)));
    const safeDrain = escapeHtml(retFmtInr(item.netDrain || 0));
    return '<span class="bf-saved-chip">' +
      '<button type="button" class="bf-chip-load" onclick="loadReturnPulseScenario(' + idx + ')">' + safeLabel + ' &middot; ' + safeDrain + '</button>' +
      '<button type="button" class="bf-chip-del" aria-label="Delete saved return scenario" onclick="deleteReturnPulseScenario(' + idx + ')">&times;</button>' +
      '</span>';
  }).join('');
}

function saveReturnPulseScenario() {
  const m = computeReturnPulseMetrics();
  const list = getSavedReturnPulseScenarios().filter(x => x.label !== m.label);
  list.unshift({
    label: m.label,
    orders: m.orders,
    asp: m.asp,
    marginPct: m.marginPct,
    returnPct: m.returnPct,
    revCost: m.revCost,
    restockPct: m.restockPct,
    creditPct: m.creditPct,
    bonusPct: m.bonusPct,
    fitToolCost: m.fitToolCost,
    fitDropPts: m.fitDropPts,
    refurbCost: m.refurbCost,
    liquidRecoveryPct: m.liquidRecoveryPct,
    codSharePct: m.codSharePct,
    codMultiplier: m.codMultiplier,
    qcRejectPct: m.qcRejectPct,
    qcFee: m.qcFee,
    refundFee: m.refundFee,
    netDrain: m.netDrain
  });
  try {
    localStorage.setItem(RET_SAVED_KEY, JSON.stringify(list.slice(0, 6)));
  } catch (e) {}
  renderSavedReturnPulseBar();
}

function loadReturnPulseScenario(idx) {
  const list = getSavedReturnPulseScenarios();
  const item = list[idx];
  if (!item) return;
  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el && v !== undefined) el.value = v;
  };
  setVal('retLabel', item.label);
  setVal('retOrders', item.orders);
  setVal('retAsp', item.asp);
  setVal('retMarginPct', item.marginPct);
  setVal('retReturnPct', item.returnPct);
  setVal('retRevCost', item.revCost);
  setVal('retRestockPct', item.restockPct);
  setVal('retCreditPct', item.creditPct);
  setVal('retBonusPct', item.bonusPct);
  setVal('retFitToolCost', item.fitToolCost !== undefined ? item.fitToolCost : 2500);
  setVal('retFitDropPts', item.fitDropPts !== undefined ? item.fitDropPts : 4.0);
  setVal('retRefurbCost', item.refurbCost !== undefined ? item.refurbCost : 55);
  setVal('retLiquidRecoveryPct', item.liquidRecoveryPct !== undefined ? item.liquidRecoveryPct : 35);
  setVal('retCodSharePct', item.codSharePct !== undefined ? item.codSharePct : 62);
  setVal('retCodMultiplier', item.codMultiplier !== undefined ? item.codMultiplier : 2.4);
  setVal('retQcRejectPct', item.qcRejectPct !== undefined ? item.qcRejectPct : 12);
  setVal('retQcFee', item.qcFee !== undefined ? item.qcFee : 199);
  setVal('retRefundFee', item.refundFee !== undefined ? item.refundFee : 79);
  calcReturnPulse();
}

function deleteReturnPulseScenario(idx) {
  const list = getSavedReturnPulseScenarios();
  list.splice(idx, 1);
  try {
    localStorage.setItem(RET_SAVED_KEY, JSON.stringify(list));
  } catch (e) {}
  renderSavedReturnPulseBar();
}

function clearReturnPulseSaved() {
  try {
    localStorage.removeItem(RET_SAVED_KEY);
  } catch (e) {}
  renderSavedReturnPulseBar();
}

function exportReturnPulseCsv() {
  const saved = getSavedReturnPulseScenarios();
  const current = computeReturnPulseMetrics();
  const items = saved.length ? saved : [current];
  const headers = [
    'Label', 'Monthly Orders', 'ASP (INR)', 'Gross Margin (%)', 'Return Rate (%)',
    'Reverse Ship+QC (INR)', 'Restockable (%)', 'Store-Credit/Exchange (%)', 'Credit Bonus (%)',
    'Gross Return Value (INR)', 'Net Unrecoverable Drain (INR/mo)', 'Cash Saved (INR/mo)', 'Fit Intervention Net Gain (INR/mo)',
    'Refurbish Cost (INR/unit)', 'Seconds Recovery (% ASP)', 'Liquidation Cash Recovered (INR/mo)', 'Liquidation Verdict',
    'COD Share (%)', 'COD Return Multiplier', 'COD Drain (INR/mo)', 'Prepaid Drain (INR/mo)', '+15% COD-to-UPI Shift Savings (INR/mo)'
  ];
  const rows = [headers.map(escapeCsvCell).join(',')];
  items.forEach(it => {
    const orders = Math.max(1, Number(it.orders) || 1);
    const asp = Math.max(1, Number(it.asp) || 1);
    const marginPct = Math.max(1, Math.min(95, Number(it.marginPct) || 60));
    const returnPct = Math.max(0, Math.min(95, Number(it.returnPct) || 0));
    const revCost = Math.max(0, Number(it.revCost) || 0);
    const restockPct = Math.max(0, Math.min(100, Number(it.restockPct) || 0));
    const creditPct = Math.max(0, Math.min(100, Number(it.creditPct) || 0));
    const bonusPct = Math.max(0, Math.min(50, Number(it.bonusPct) || 0));

    const retUnits = orders * (returnPct / 100);
    const grossRetVal = retUnits * asp;
    const marginU = asp * (marginPct / 100);
    const unrestock = (asp - marginU) * (1 - restockPct / 100);
    const bonusCogs = asp * (bonusPct / 100) * (1 - marginPct / 100);
    const drainRefund = marginU + revCost + unrestock;
    const drainCredit = revCost + unrestock + bonusCogs;
    const netDrain = retUnits * ((1 - creditPct / 100) * drainRefund + (creditPct / 100) * drainCredit);
    const cashSaved = retUnits * (creditPct / 100) * Math.max(0, drainRefund - drainCredit);
    const blendedDrain = (1 - creditPct / 100) * drainRefund + (creditPct / 100) * drainCredit;
    const fitToolCost = Math.max(0, Number(it.fitToolCost) || 0);
    const fitDropPts = Math.min(returnPct, Math.max(0, Number(it.fitDropPts) || 0));
    const fitNetGain = orders * (fitDropPts / 100) * blendedDrain - fitToolCost;
    const refurbCost = Math.max(0, Number(it.refurbCost !== undefined ? it.refurbCost : 55) || 0);
    const liquidRecoveryPct = Math.max(0, Math.min(95, Number(it.liquidRecoveryPct !== undefined ? it.liquidRecoveryPct : 35) || 0));
    const nonRestockUnits = retUnits * (1 - restockPct / 100);
    const netLiqUnit = asp * (liquidRecoveryPct / 100) - refurbCost;
    const liqVerdict = (nonRestockUnits > 0 && netLiqUnit > 0) ? 'REFURBISH & LIQUIDATE' : 'SCRAP';
    const liqMonthly = liqVerdict === 'REFURBISH & LIQUIDATE' ? nonRestockUnits * netLiqUnit : 0;
    const codSharePct = Math.max(0, Math.min(100, Number(it.codSharePct !== undefined ? it.codSharePct : 62) || 0));
    const codMultiplier = Math.max(1.0, Math.min(5.0, Number(it.codMultiplier !== undefined ? it.codMultiplier : 2.4) || 2.4));
    const codShare = codSharePct / 100;
    const prepaidShare = 1 - codShare;
    const denom = prepaidShare + codShare * codMultiplier;
    const prepaidRetPct = denom > 0 ? returnPct / denom : 0;
    const codRetPct = Math.min(95, prepaidRetPct * codMultiplier);
    const codDrain = orders * codShare * (codRetPct / 100) * blendedDrain;
    const prepaidDrain = orders * prepaidShare * (prepaidRetPct / 100) * blendedDrain;
    const codShiftPts = Math.min(15, codSharePct);
    const upiShiftSave = orders * (codShiftPts / 100) * Math.max(0, (codRetPct - prepaidRetPct) / 100) * blendedDrain;

    rows.push([
      it.label, Math.round(orders), Math.round(asp), marginPct, returnPct,
      Math.round(revCost), restockPct, creditPct, bonusPct,
      Math.round(grossRetVal), Math.round(netDrain), Math.round(cashSaved), Math.round(fitNetGain),
      Math.round(refurbCost), liquidRecoveryPct, Math.round(liqMonthly), liqVerdict,
      codSharePct, codMultiplier.toFixed(1), Math.round(codDrain), Math.round(prepaidDrain), Math.round(upiShiftSave)
    ].map(escapeCsvCell).join(','));
  });
  const csvContent = '\uFEFF' + rows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kitedesk-returnpulse-scenarios.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function buildReturnPulseBriefText(m) {
  return [
    'D2C Returns & Store-Credit Brief — ' + m.label + ' (ReturnPulse by KiteDesk)',
    'Delivered Orders: ' + m.orders + '/mo @ ' + retFmtInr(m.asp) + ' ASP (' + m.returnPct + '% returns = ' + Math.round(m.returnedUnits) + ' orders)',
    'Gross Return Value: ' + retFmtInr(m.grossReturnVal) + '/mo',
    'Net Unrecoverable Drain: ' + retFmtInr(m.netDrain) + '/mo (' + m.netDrainPctOfRev.toFixed(1) + '% of revenue)',
    'Cash Saved via Store-Credit (' + m.creditPct + '%): ' + retFmtInr(m.cashSaved) + '/mo',
    'Break-Even Return Ceiling: ' + m.breakEvenCeiling.toFixed(1) + '%',
    '+20% Store-Credit Shift (' + m.creditPct + '% -> ' + m.shiftedCreditPct + '%): +' + retFmtInr(m.shiftMonthlyUplift) + '/mo (+' + retFmtInr(m.shiftAnnualUplift) + '/yr saved)',
    'Size-Chart / Video-Fit Intervention (-' + m.fitDropPts.toFixed(1) + '% pts): ' + Math.round(m.fitOrdersSaved) + ' returns prevented, ' + (m.fitNetGain >= 0 ? '+' : '') + retFmtInr(m.fitNetGain) + '/mo net gain',
    'Non-Restockable Seconds Liquidation (' + m.liquidVerdict + '): ' + (m.liquidVerdict === 'REFURBISH & LIQUIDATE' ? ('+' + retFmtInr(m.liquidMonthlyRecovered) + '/mo (+' + retFmtInr(m.liquidAnnualRecovered) + '/yr), -' + m.liquidDrainReductionPct.toFixed(1) + '% drain') : ('Scrap to avoid ' + retFmtInr(m.scrapSavingsIfSkipped) + '/mo extra repack loss')),
    'COD vs Prepaid Return Gap (' + m.codSharePct.toFixed(0) + '% COD x ' + m.codMultiplier.toFixed(1) + 'x): COD ' + m.codReturnPct.toFixed(1) + '% (' + retFmtInr(m.codDrain) + '/mo) vs Prepaid ' + m.prepaidReturnPct.toFixed(1) + '% (' + retFmtInr(m.prepaidDrain) + '/mo); +' + m.codShiftPts.toFixed(0) + '% COD-to-UPI shift saves +' + retFmtInr(m.upiShiftMonthlySavings) + '/mo (+' + retFmtInr(m.upiShiftAnnualSavings) + '/yr)'
  ].join('\n');
}

function copyReturnPulseBrief(btn) {
  const m = computeReturnPulseMetrics();
  copyWithFallback(buildReturnPulseBriefText(m), btn);
}

function openReturnPulseWhatsAppBrief() {
  const m = computeReturnPulseMetrics();
  const url = 'https://wa.me/?text=' + encodeURIComponent(buildReturnPulseBriefText(m));
  window.open(url, '_blank', 'noopener,noreferrer');
}


/* === StaffPulse: Indian SMB & D2C Payroll, PF/ESIC/Gratuity CTC & Hiring Break-Even Engine === */
const STP_SAVED_KEY = 'stp_saved_scenarios';
const STP_PRESETS = {
  d2c_ops: {
    label: 'D2C Ops & Warehouse (8 Staff)',
    headcount: 8,
    avgSalary: 22000,
    epfMode: 'capped_13',
    esicSharePct: 65,
    monthlyRev: 1400000,
    grossMarginPct: 58,
    monthlyOrders: 950,
    newHireCtc: 35000,
    retainerFee: 32000,
    gstItc: 'yes',
    incentivePerOrder: 12,
    overtimePct: 15,
    tempStaffCost: 18000
  },
  creative_agency: {
    label: 'Performance & Creative Agency (6 Staff)',
    headcount: 6,
    avgSalary: 45000,
    epfMode: 'capped_13',
    esicSharePct: 15,
    monthlyRev: 750000,
    grossMarginPct: 72,
    monthlyOrders: 12,
    newHireCtc: 55000,
    retainerFee: 50000,
    gstItc: 'yes',
    incentivePerOrder: 0,
    overtimePct: 12,
    tempStaffCost: 25000
  },
  retail_kirana: {
    label: 'Retail / Kirana Store (5 Staff)',
    headcount: 5,
    avgSalary: 14500,
    epfMode: 'exempt_0',
    esicSharePct: 80,
    monthlyRev: 950000,
    grossMarginPct: 24,
    monthlyOrders: 1650,
    newHireCtc: 18000,
    retainerFee: 17000,
    gstItc: 'no',
    incentivePerOrder: 6,
    overtimePct: 10,
    tempStaffCost: 14500
  }
};

function stpFmtInr(num) {
  const n = Number(num) || 0;
  const sign = n < 0 ? '-' : '';
  return sign + '₹' + Math.round(Math.abs(n)).toLocaleString('en-IN');
}

function applyStaffPulsePreset(key, btn) {
  const p = STP_PRESETS[key];
  if (!p) return;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('stpLabel', p.label);
  setVal('stpHeadcount', p.headcount);
  setVal('stpAvgSalary', p.avgSalary);
  setVal('stpEpfMode', p.epfMode);
  setVal('stpEsicSharePct', p.esicSharePct);
  setVal('stpMonthlyRev', p.monthlyRev);
  setVal('stpGrossMarginPct', p.grossMarginPct);
  setVal('stpMonthlyOrders', p.monthlyOrders);
  setVal('stpNewHireCtc', p.newHireCtc);
  setVal('stpRetainerFee', p.retainerFee);
  setVal('stpGstItc', p.gstItc);
  setVal('stpIncentivePerOrder', p.incentivePerOrder);
  setVal('stpOvertimePct', p.overtimePct);
  setVal('stpTempStaffCost', p.tempStaffCost);
  document.querySelectorAll('.stp-preset-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  calcStaffPulse();
}

function computeStaffPulseMetrics() {
  const g = (id, fb) => {
    const el = document.getElementById(id);
    return el ? el.value : fb;
  };
  const label = (g('stpLabel', 'Team Scenario') || 'Team Scenario').trim();
  const headcount = Math.max(1, Math.round(Number(g('stpHeadcount', 8)) || 1));
  const avgSalary = Math.max(0, Number(g('stpAvgSalary', 22000)) || 0);
  const epfMode = g('stpEpfMode', 'capped_13') || 'capped_13';
  const esicSharePct = Math.max(0, Math.min(100, Number(g('stpEsicSharePct', 65)) || 0));
  const monthlyRev = Math.max(1, Number(g('stpMonthlyRev', 1400000)) || 1);
  const grossMarginPct = Math.max(1, Math.min(95, Number(g('stpGrossMarginPct', 58)) || 58));
  const monthlyOrders = Math.max(1, Math.round(Number(g('stpMonthlyOrders', 950)) || 1));
  const newHireCtc = Math.max(0, Number(g('stpNewHireCtc', 35000)) || 0);
  const retainerFee = Math.max(0, Number(g('stpRetainerFee', 32000)) || 0);
  const gstItc = (g('stpGstItc', 'yes') || 'yes') === 'yes';
  const incentivePerOrder = Math.max(0, Number(g('stpIncentivePerOrder', 12)) || 0);
  const overtimePct = Math.max(0, Math.min(100, Number(g('stpOvertimePct', 15)) || 0));
  const tempStaffCost = Math.max(0, Number(g('stpTempStaffCost', 18000)) || 0);

  const basePayroll = headcount * avgSalary;
  let epfMonthly = 0;
  if (epfMode === 'capped_13') {
    epfMonthly = headcount * Math.min(avgSalary, 15000) * 0.13;
  } else if (epfMode === 'full_13') {
    epfMonthly = basePayroll * 0.13;
  }
  const esicMonthly = basePayroll * (esicSharePct / 100) * 0.0325;
  const bonusGratuityMonthly = basePayroll * 0.0833;
  const statutoryBurden = epfMonthly + esicMonthly + bonusGratuityMonthly;
  const totalLoadedPayroll = basePayroll + statutoryBurden;

  const payrollPctOfRev = (totalLoadedPayroll / monthlyRev) * 100;
  const payrollPerOrder = totalLoadedPayroll / monthlyOrders;
  const revPerEmployee = monthlyRev / headcount;

  const postHirePayroll = totalLoadedPayroll + newHireCtc;
  const postHirePctOfRev = (postHirePayroll / monthlyRev) * 100;
  const extraRevNeeded = newHireCtc / (grossMarginPct / 100);
  const aov = monthlyRev / monthlyOrders;
  const extraOrdersNeeded = Math.ceil(extraRevNeeded / Math.max(1, aov));

  // Full-Time Hire vs Sec 194J 10% TDS / 18% GST Retainer Consultant comparison
  const retainerGst = retainerFee * 0.18;
  const retainerGross = retainerFee + retainerGst;
  const retainerTds = retainerFee * 0.10;
  const retainerCashToConsultant = retainerGross - retainerTds;
  const retainerNetCost = gstItc ? retainerFee : retainerGross;
  const ftVsRetainerDelta = newHireCtc - retainerNetCost;
  const annualGratuityReserve = newHireCtc * 0.0481 * 12;

  // Festive Overtime / Per-Order Incentive vs Temp-Staff Hire Guard
  const perOrderIncentiveCost = monthlyOrders * incentivePerOrder;
  const overtimeCost = basePayroll * (overtimePct / 100);
  const monthlyIncentiveCost = perOrderIncentiveCost + overtimeCost;
  const tempBreakEvenOrders = incentivePerOrder > 0 ? Math.ceil(tempStaffCost / incentivePerOrder) : 0;
  const otVsTempDelta = tempStaffCost - monthlyIncentiveCost;
  const otVsTempVerdict = otVsTempDelta >= 0 ? 'PAY PER-ORDER BONUS' : 'HIRE TEMP STAFF';

  // 10-Staff ESIC & 20-Staff EPF Statutory Compliance Cliff
  const esicCliffGap = Math.max(0, 10 - headcount);
  const epfCliffGap = Math.max(0, 20 - headcount);
  const projectedEsicAt10 = Math.max(10, headcount) * avgSalary * (esicSharePct / 100) * 0.0325;
  const cliffEpfPerStaff = epfMode === 'full_13' ? avgSalary * 0.13 : Math.min(avgSalary, 15000) * 0.13;
  const projectedEpfJumpAt20 = Math.max(20, headcount) * cliffEpfPerStaff;
  const cliffRevNeeded = projectedEpfJumpAt20 / (grossMarginPct / 100);

  return {
    esicCliffGap, epfCliffGap, projectedEsicAt10, projectedEpfJumpAt20, cliffRevNeeded,
    label, headcount, avgSalary, epfMode, esicSharePct,
    monthlyRev, grossMarginPct, monthlyOrders, newHireCtc,
    retainerFee, gstItc, retainerGst, retainerGross, retainerTds,
    retainerCashToConsultant, retainerNetCost, ftVsRetainerDelta, annualGratuityReserve,
    incentivePerOrder, overtimePct, tempStaffCost,
    perOrderIncentiveCost, overtimeCost, monthlyIncentiveCost,
    tempBreakEvenOrders, otVsTempDelta, otVsTempVerdict,
    basePayroll, epfMonthly, esicMonthly, bonusGratuityMonthly,
    statutoryBurden, totalLoadedPayroll,
    payrollPctOfRev, payrollPerOrder, revPerEmployee,
    postHirePayroll, postHirePctOfRev, extraRevNeeded, extraOrdersNeeded, aov
  };
}

function calcStaffPulse() {
  if (!document.getElementById('stpHeadcount')) return;
  const m = computeStaffPulseMetrics();
  const setText = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

  setText('stpBasePayroll', stpFmtInr(m.basePayroll));
  setText('stpStatutoryBurden', stpFmtInr(m.statutoryBurden));
  setText('stpTotalLoadedPayroll', stpFmtInr(m.totalLoadedPayroll));
  setText('stpPayrollRevAndOrder', m.payrollPctOfRev.toFixed(1) + '% · ' + stpFmtInr(m.payrollPerOrder));
  setText('stpRevPerEmp', stpFmtInr(m.revPerEmployee) + ' / staff');
  setText('stpStatBreakdown', stpFmtInr(m.epfMonthly) + ' + ' + stpFmtInr(m.esicMonthly) + ' + ' + stpFmtInr(m.bonusGratuityMonthly));
  setText('stpPostHirePct', stpFmtInr(m.postHirePayroll) + ' (' + m.postHirePctOfRev.toFixed(1) + '%)');

  const guardEl = document.getElementById('spHireBreakEvenGuard');
  if (guardEl) {
    let statusTag = 'HEALTHY';
    let bg = '#ecfdf5', bd = '#a7f3d0', col = '#065f46';
    if (m.postHirePctOfRev > 25) {
      statusTag = 'HEAVY PAYROLL LOAD';
      bg = '#fef2f2'; bd = '#fecaca'; col = '#991b1b';
    } else if (m.postHirePctOfRev > 18) {
      statusTag = 'WATCH BAND';
      bg = '#fffbeb'; bd = '#fde68a'; col = '#92400e';
    }
    guardEl.style.background = bg;
    guardEl.style.borderColor = bd;
    guardEl.style.color = col;
    guardEl.innerHTML =
      '<strong>New-Hire Break-Even Monthly Revenue Lift Guard (' + escapeHtml(statusTag) + '):</strong>&nbsp;' +
      'Adding a ' + escapeHtml(stpFmtInr(m.newHireCtc)) + '/mo hire at ' + escapeHtml(String(m.grossMarginPct)) + '% gross margin requires <strong>+' +
      escapeHtml(stpFmtInr(m.extraRevNeeded)) + '/mo</strong> in extra revenue (<strong>+' +
      escapeHtml(String(m.extraOrdersNeeded)) + ' orders/mo</strong> at ' + escapeHtml(stpFmtInr(m.aov)) + ' AOV) just to break even, lifting total payroll to ' +
      escapeHtml(m.postHirePctOfRev.toFixed(1) + '%') + ' of current revenue.';
  }

  const compareEl = document.getElementById('spContractorCompareGuard');
  if (compareEl) {
    const retainerSaves = m.ftVsRetainerDelta >= 0;
    const statusLabel = retainerSaves ? 'RETAINER SAVES CASH' : 'FULL-TIME CHEAPER';
    compareEl.style.background = retainerSaves ? '#ecfdf5' : '#fffbeb';
    compareEl.style.borderColor = retainerSaves ? '#a7f3d0' : '#fde68a';
    compareEl.style.color = retainerSaves ? '#065f46' : '#92400e';
    const itcNote = m.gstItc
      ? 'after ' + escapeHtml(stpFmtInr(m.retainerGst)) + ' 18% GST ITC recovery'
      : 'incl. ' + escapeHtml(stpFmtInr(m.retainerGst)) + ' unrecovered 18% GST';
    const deltaText = retainerSaves
      ? 'Retainer saves <strong>' + escapeHtml(stpFmtInr(m.ftVsRetainerDelta)) + '/mo</strong> (' + escapeHtml(stpFmtInr(m.ftVsRetainerDelta * 12)) + '/yr)'
      : 'Retainer costs <strong>+' + escapeHtml(stpFmtInr(Math.abs(m.ftVsRetainerDelta))) + '/mo</strong> more than full-time CTC, though with zero statutory lock-in';
    compareEl.innerHTML =
      '<strong>Full-Time vs GST/TDS Retainer Cost Guard (' + escapeHtml(statusLabel) + '):</strong>&nbsp;' +
      'Full-time loaded CTC <strong>' + escapeHtml(stpFmtInr(m.newHireCtc)) + '/mo</strong> (plus ~' + escapeHtml(stpFmtInr(m.annualGratuityReserve)) + '/yr Gratuity reserve @ 4.81%) vs Sec 194J consultant net cash cost <strong>' +
      escapeHtml(stpFmtInr(m.retainerNetCost)) + '/mo</strong> (' + itcNote + '; pay vendor ' + escapeHtml(stpFmtInr(m.retainerCashToConsultant)) + ' + deposit ' +
      escapeHtml(stpFmtInr(m.retainerTds)) + ' 10% TDS). ' + deltaText + '.';
  }

  const otEl = document.getElementById('spOvertimeBonusGuard');
  if (otEl) {
    const payBonus = m.otVsTempDelta >= 0;
    otEl.style.background = payBonus ? '#ecfdf5' : '#fffbeb';
    otEl.style.borderColor = payBonus ? '#a7f3d0' : '#fde68a';
    otEl.style.color = payBonus ? '#065f46' : '#92400e';
    const beTxt = m.incentivePerOrder > 0
      ? escapeHtml(String(m.tempBreakEvenOrders.toLocaleString('en-IN'))) + ' orders/mo'
      : 'N/A (0/order incentive)';
    const saveTxt = payBonus
      ? 'Paying per-order bonus + overtime saves <strong>' + escapeHtml(stpFmtInr(m.otVsTempDelta)) + '/mo</strong> vs hiring a temp packer'
      : 'Hiring a temp packer saves <strong>' + escapeHtml(stpFmtInr(Math.abs(m.otVsTempDelta))) + '/mo</strong> vs current overtime + per-order bonus';
    otEl.innerHTML =
      '<strong>Festive Overtime / Per-Order Incentive vs Temp-Staff Guard (' + escapeHtml(m.otVsTempVerdict) + '):</strong>&nbsp;' +
      'Monthly Incentive + OT Cost is <strong>' + escapeHtml(stpFmtInr(m.monthlyIncentiveCost)) + '/mo</strong> (' +
      escapeHtml(stpFmtInr(m.perOrderIncentiveCost)) + ' per-order @ ' + escapeHtml(stpFmtInr(m.incentivePerOrder)) + '/order + ' +
      escapeHtml(stpFmtInr(m.overtimeCost)) + ' OT @ ' + escapeHtml(String(m.overtimePct)) + '%) vs Temp/Gig Packer <strong>' +
      escapeHtml(stpFmtInr(m.tempStaffCost)) + '/mo</strong>. Temp-Staff Break-Even: <strong>' + beTxt + '</strong>. ' + saveTxt + '.';
  }

  const cliffEl = document.getElementById('spStatutoryCliffGuard');
  if (cliffEl) {
    let cBg = '#ecfdf5', cBd = '#a7f3d0', cCol = '#065f46', cHtml = '';
    if (m.headcount >= 20 && m.epfMode === 'exempt_0') {
      cBg = '#fef2f2'; cBd = '#fecaca'; cCol = '#991b1b';
      cHtml = '<strong>10-Staff ESIC &amp; 20-Staff EPF Cliff Guard (COMPLIANCE ALERT):</strong>&nbsp;' +
        'At <strong>' + escapeHtml(String(m.headcount)) + ' staff</strong>, 13% employer EPF is mandatory. Selecting 0% Exempt understates payroll by <strong>' +
        escapeHtml(stpFmtInr(m.projectedEpfJumpAt20)) + '/mo</strong> (' + escapeHtml(stpFmtInr(m.projectedEpfJumpAt20 * 12)) + '/yr), requiring <strong>+' +
        escapeHtml(stpFmtInr(m.cliffRevNeeded)) + '/mo</strong> in extra sales at ' + escapeHtml(String(m.grossMarginPct)) + '% margin.';
    } else if (m.headcount < 10) {
      cBg = m.esicCliffGap <= 2 ? '#fffbeb' : '#eff6ff';
      cBd = m.esicCliffGap <= 2 ? '#fde68a' : '#bfdbfe';
      cCol = m.esicCliffGap <= 2 ? '#92400e' : '#1e3a8a';
      cHtml = '<strong>10-Staff ESIC &amp; 20-Staff EPF Cliff Guard (' + escapeHtml(String(m.esicCliffGap)) + ' hire' + (m.esicCliffGap === 1 ? '' : 's') + ' to ESIC):</strong>&nbsp;' +
        'Crossing 10 staff triggers 3.25% employer ESIC (~<strong>' + escapeHtml(stpFmtInr(m.projectedEsicAt10)) + '/mo</strong> across eligible &le;&#8377;21k staff); crossing 20 staff (' +
        escapeHtml(String(m.epfCliffGap)) + ' hires away) triggers <strong>+' + escapeHtml(stpFmtInr(m.projectedEpfJumpAt20)) + '/mo</strong> (' +
        escapeHtml(stpFmtInr(m.projectedEpfJumpAt20 * 12)) + '/yr) EPF load.';
    } else if (m.headcount < 20 && m.epfMode === 'exempt_0') {
      cBg = m.epfCliffGap <= 2 ? '#fef2f2' : '#fffbeb';
      cBd = m.epfCliffGap <= 2 ? '#fecaca' : '#fde68a';
      cCol = m.epfCliffGap <= 2 ? '#991b1b' : '#92400e';
      cHtml = '<strong>10-Staff ESIC &amp; 20-Staff EPF Cliff Guard (' + escapeHtml(String(m.epfCliffGap)) + ' hire' + (m.epfCliffGap === 1 ? '' : 's') + ' to EPF):</strong>&nbsp;' +
        'Crossing 20 staff triggers mandatory 13% employer EPF across all 20 employees (<strong>+' + escapeHtml(stpFmtInr(m.projectedEpfJumpAt20)) + '/mo</strong> or ' +
        escapeHtml(stpFmtInr(m.projectedEpfJumpAt20 * 12)) + '/yr), needing <strong>+' + escapeHtml(stpFmtInr(m.cliffRevNeeded)) + '/mo</strong> extra revenue at ' +
        escapeHtml(String(m.grossMarginPct)) + '% margin.';
    } else {
      const totalStat = m.epfMonthly + m.esicMonthly;
      cHtml = '<strong>10-Staff ESIC &amp; 20-Staff EPF Cliff Guard (STATUTORY COVERED):</strong>&nbsp;' +
        'Employer EPF + ESIC are budgeted at <strong>' + escapeHtml(stpFmtInr(totalStat)) + '/mo</strong> (' +
        escapeHtml(stpFmtInr(totalStat * 12)) + '/yr, or ' + escapeHtml(stpFmtInr(totalStat / m.headcount)) + '/staff/mo).';
    }
    cliffEl.style.background = cBg;
    cliffEl.style.borderColor = cBd;
    cliffEl.style.color = cCol;
    cliffEl.innerHTML = cHtml;
  }
}

function getSavedStaffPulseScenarios() {
  try {
    const raw = localStorage.getItem(STP_SAVED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.slice(0, 6);
    }
  } catch (e) {}
  return [];
}

function renderSavedStaffPulseBar() {
  const listEl = document.getElementById('stpSavedList');
  const clearBtn = document.getElementById('stpClearSavedBtn');
  if (!listEl) return;
  const list = getSavedStaffPulseScenarios();
  if (clearBtn) clearBtn.style.display = list.length ? 'inline-flex' : 'none';
  if (!list.length) {
    listEl.innerHTML = '<span class="muted" style="font-size:0.76rem;">No saved team scenarios yet. Click "+ Save Scenario" to compare up to 6 teams.</span>';
    return;
  }
  listEl.innerHTML = list.map((item, idx) => {
    const safeLabel = escapeHtml((item.label || ('Team ' + (idx + 1))).slice(0, 28));
    const safePct = escapeHtml((Number(item.payrollPctOfRev) || 0).toFixed(1) + '%');
    return '<button type="button" class="bf-saved-chip" onclick="loadStaffPulseScenario(' + idx + ')">' + safeLabel + ' &middot; ' + safePct + '</button>';
  }).join('');
}

function saveStaffPulseScenario() {
  const m = computeStaffPulseMetrics();
  const list = getSavedStaffPulseScenarios().filter(it => it.label !== m.label);
  list.unshift({
    label: m.label,
    headcount: m.headcount,
    avgSalary: m.avgSalary,
    epfMode: m.epfMode,
    esicSharePct: m.esicSharePct,
    monthlyRev: m.monthlyRev,
    grossMarginPct: m.grossMarginPct,
    monthlyOrders: m.monthlyOrders,
    newHireCtc: m.newHireCtc,
    retainerFee: m.retainerFee,
    gstItc: m.gstItc ? 'yes' : 'no',
    incentivePerOrder: m.incentivePerOrder,
    overtimePct: m.overtimePct,
    tempStaffCost: m.tempStaffCost,
    payrollPctOfRev: m.payrollPctOfRev
  });
  try {
    localStorage.setItem(STP_SAVED_KEY, JSON.stringify(list.slice(0, 6)));
  } catch (e) {}
  renderSavedStaffPulseBar();
}

function loadStaffPulseScenario(idx) {
  const list = getSavedStaffPulseScenarios();
  const it = list[idx];
  if (!it) return;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('stpLabel', it.label);
  setVal('stpHeadcount', it.headcount);
  setVal('stpAvgSalary', it.avgSalary);
  setVal('stpEpfMode', it.epfMode);
  setVal('stpEsicSharePct', it.esicSharePct);
  setVal('stpMonthlyRev', it.monthlyRev);
  setVal('stpGrossMarginPct', it.grossMarginPct);
  setVal('stpMonthlyOrders', it.monthlyOrders);
  setVal('stpNewHireCtc', it.newHireCtc);
  setVal('stpRetainerFee', it.retainerFee != null ? it.retainerFee : it.newHireCtc);
  setVal('stpGstItc', it.gstItc === 'no' ? 'no' : 'yes');
  setVal('stpIncentivePerOrder', it.incentivePerOrder != null ? it.incentivePerOrder : 12);
  setVal('stpOvertimePct', it.overtimePct != null ? it.overtimePct : 15);
  setVal('stpTempStaffCost', it.tempStaffCost != null ? it.tempStaffCost : 18000);
  calcStaffPulse();
}

function clearStaffPulseSaved() {
  try {
    localStorage.removeItem(STP_SAVED_KEY);
  } catch (e) {}
  renderSavedStaffPulseBar();
}

function exportStaffPulseCsv() {
  const saved = getSavedStaffPulseScenarios();
  const current = computeStaffPulseMetrics();
  const items = saved.length ? saved : [current];
  const headers = [
    'Label', 'Headcount', 'Avg Gross Salary (INR)', 'EPF Mode', 'ESIC Share (%)',
    'Monthly Revenue (INR)', 'Gross Margin (%)', 'Monthly Orders', 'New Hire CTC (INR)',
    'Retainer Fee (INR)', 'GST ITC Eligible', 'Retainer Net Cost (INR)',
    'Full-Time vs Retainer Delta (INR/mo)', 'Annual Gratuity Reserve (INR/yr)',
    'Incentive per Order (INR)', 'Overtime (%)', 'Temp Staff Cost (INR/mo)',
    'Monthly Incentive + OT Cost (INR)', 'Temp-Staff Break-Even Orders/mo', 'OT vs Temp Verdict',
    'Base Payroll (INR)', 'Statutory Burden (INR)', 'Total Loaded Payroll (INR)',
    'Payroll % of Revenue', 'Extra Revenue Needed for Hire (INR)'
  ];
  const rows = [headers.map(escapeCsvCell).join(',')];
  items.forEach(it => {
    const hc = Math.max(1, Math.round(Number(it.headcount) || 1));
    const sal = Math.max(0, Number(it.avgSalary) || 0);
    const base = hc * sal;
    const epf = it.epfMode === 'capped_13' ? hc * Math.min(sal, 15000) * 0.13 : (it.epfMode === 'full_13' ? base * 0.13 : 0);
    const esic = base * ((Number(it.esicSharePct) || 0) / 100) * 0.0325;
    const bonus = base * 0.0833;
    const stat = epf + esic + bonus;
    const loaded = base + stat;
    const rev = Math.max(1, Number(it.monthlyRev) || 1);
    const gm = Math.max(1, Number(it.grossMarginPct) || 55);
    const orders = Math.max(1, Math.round(Number(it.monthlyOrders) || 1));
    const hire = Math.max(0, Number(it.newHireCtc) || 0);
    const retFee = Math.max(0, Number(it.retainerFee != null ? it.retainerFee : hire) || 0);
    const hasItc = it.gstItc === undefined ? true : (it.gstItc === true || it.gstItc === 'yes');
    const retNet = hasItc ? retFee : retFee * 1.18;
    const delta = hire - retNet;
    const gratYr = hire * 0.0481 * 12;
    const incPerOrd = Math.max(0, Number(it.incentivePerOrder != null ? it.incentivePerOrder : 12) || 0);
    const otPct = Math.max(0, Math.min(100, Number(it.overtimePct != null ? it.overtimePct : 15) || 0));
    const tmpCost = Math.max(0, Number(it.tempStaffCost != null ? it.tempStaffCost : 18000) || 0);
    const incOtCost = (orders * incPerOrd) + (base * (otPct / 100));
    const tmpBeOrders = incPerOrd > 0 ? Math.ceil(tmpCost / incPerOrd) : 0;
    const otVerdict = tmpCost >= incOtCost ? 'PAY PER-ORDER BONUS' : 'HIRE TEMP STAFF';
    const lift = hire / (gm / 100);
    rows.push([
      it.label, hc, Math.round(sal), it.epfMode, Number(it.esicSharePct) || 0,
      Math.round(rev), gm, orders, Math.round(hire),
      Math.round(retFee), hasItc ? 'Yes' : 'No', Math.round(retNet),
      Math.round(delta), Math.round(gratYr),
      Math.round(incPerOrd), otPct, Math.round(tmpCost),
      Math.round(incOtCost), tmpBeOrders, otVerdict,
      Math.round(base), Math.round(stat), Math.round(loaded),
      ((loaded / rev) * 100).toFixed(1) + '%', Math.round(lift)
    ].map(escapeCsvCell).join(','));
  });
  const csvContent = '\uFEFF' + rows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kitedesk-staffpulse-scenarios.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function buildStaffPulseBriefText(m) {
  const retDeltaTxt = m.ftVsRetainerDelta >= 0
    ? 'Retainer saves ' + stpFmtInr(m.ftVsRetainerDelta) + '/mo'
    : 'Retainer costs +' + stpFmtInr(Math.abs(m.ftVsRetainerDelta)) + '/mo more';
  const beOrdersTxt = m.incentivePerOrder > 0 ? m.tempBreakEvenOrders + ' orders/mo' : 'N/A';
  return [
    'SMB & D2C Payroll Brief — ' + m.label + ' (StaffPulse by KiteDesk)',
    'Headcount: ' + m.headcount + ' staff @ ' + stpFmtInr(m.avgSalary) + ' avg gross',
    'Monthly Base Payroll: ' + stpFmtInr(m.basePayroll),
    'Employer Statutory Burden (EPF + ESIC + 8.33% Bonus/Grat): ' + stpFmtInr(m.statutoryBurden),
    'Total Loaded Monthly Payroll: ' + stpFmtInr(m.totalLoadedPayroll) + ' (' + m.payrollPctOfRev.toFixed(1) + '% of revenue · ' + stpFmtInr(m.payrollPerOrder) + '/order)',
    'Revenue per Employee: ' + stpFmtInr(m.revPerEmployee) + '/mo',
    'New-Hire Break-Even (' + stpFmtInr(m.newHireCtc) + '/mo CTC @ ' + m.grossMarginPct + '% GM): +' + stpFmtInr(m.extraRevNeeded) + '/mo (+' + m.extraOrdersNeeded + ' orders/mo)',
    'FT vs Retainer (Sec 194J 10% TDS / 18% GST): FT ' + stpFmtInr(m.newHireCtc) + '/mo (+~' + stpFmtInr(m.annualGratuityReserve) + '/yr Gratuity) vs Retainer ' + stpFmtInr(m.retainerNetCost) + '/mo (' + (m.gstItc ? 'GST ITC recovered' : 'no GST ITC') + ') -> ' + retDeltaTxt,
    'Overtime / Per-Order Bonus vs Temp Packer: ' + stpFmtInr(m.monthlyIncentiveCost) + '/mo (' + stpFmtInr(m.perOrderIncentiveCost) + ' @ ' + stpFmtInr(m.incentivePerOrder) + '/order + ' + stpFmtInr(m.overtimeCost) + ' OT @ ' + m.overtimePct + '%) vs Temp ' + stpFmtInr(m.tempStaffCost) + '/mo (Break-even ' + beOrdersTxt + ') -> ' + m.otVsTempVerdict,
    '10-Staff ESIC / 20-Staff EPF Cliff: ' + (m.headcount < 10 ? m.esicCliffGap + ' hires to ESIC; ' + m.epfCliffGap + ' to EPF (+' + stpFmtInr(m.projectedEpfJumpAt20) + '/mo)' : (m.headcount < 20 && m.epfMode === 'exempt_0' ? m.epfCliffGap + ' hires to 20-staff EPF cliff (+' + stpFmtInr(m.projectedEpfJumpAt20) + '/mo)' : 'EPF+ESIC budgeted @ ' + stpFmtInr(m.epfMonthly + m.esicMonthly) + '/mo'))
  ].join('\n');
}

function copyStaffPulseBrief(btn) {
  const m = computeStaffPulseMetrics();
  copyWithFallback(buildStaffPulseBriefText(m), btn);
}

function openStaffPulseWhatsAppBrief() {
  const m = computeStaffPulseMetrics();
  const url = 'https://wa.me/?text=' + encodeURIComponent(buildStaffPulseBriefText(m));
  window.open(url, '_blank', 'noopener,noreferrer');
}


/* === PackPulse: Indian D2C Packaging Cost, 3-Ply vs 5-Ply Box Damage & Unboxing-Insert ROI Engine === */
const PK_SAVED_KEY = 'pk_saved_specs';
const PK_PRESETS = {
  glass_serum: {
    label: 'Glass Serum Jar (5-Ply + Honeycomb)',
    orders: 1200,
    boxCost: 22,
    cushionCost: 11,
    insertCost: 4,
    aov: 899,
    damageRate: 3.8,
    replaceCost: 360,
    upgradeCost: 6,
    qrReorderPct: 4.5,
    repeatMargin: 240,
    slabPenalty: 0,
    ecoExtraCost: 3.5,
    bulkDiscPct: 18,
    gstPct: 12,
    itcPct: 100
  },
  kurta_apparel: {
    label: 'Kurta / Apparel (Tamper Polybag)',
    orders: 1800,
    boxCost: 7,
    cushionCost: 2,
    insertCost: 3,
    aov: 1299,
    damageRate: 1.2,
    replaceCost: 520,
    upgradeCost: 8,
    qrReorderPct: 3.2,
    repeatMargin: 310,
    slabPenalty: 0,
    ecoExtraCost: 2,
    bulkDiscPct: 15,
    gstPct: 18,
    itcPct: 100
  },
  ceramic_mug: {
    label: 'Ceramic Mug / Homeware (5-Ply + Foam)',
    orders: 850,
    boxCost: 28,
    cushionCost: 16,
    insertCost: 5,
    aov: 749,
    damageRate: 6.4,
    replaceCost: 340,
    upgradeCost: 9,
    qrReorderPct: 2.8,
    repeatMargin: 190,
    slabPenalty: 32,
    ecoExtraCost: 4,
    bulkDiscPct: 20,
    gstPct: 12,
    itcPct: 100
  }
};

function pkFmtInr(num) {
  const n = Number(num) || 0;
  const sign = n < 0 ? '-' : '';
  return sign + '₹' + Math.round(Math.abs(n)).toLocaleString('en-IN');
}

function applyPackPulsePreset(key, btn) {
  const p = PK_PRESETS[key];
  if (!p) return;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('pkLabel', p.label);
  setVal('pkOrders', p.orders);
  setVal('pkBoxCost', p.boxCost);
  setVal('pkCushionCost', p.cushionCost);
  setVal('pkInsertCost', p.insertCost);
  setVal('pkAov', p.aov);
  setVal('pkDamageRate', p.damageRate);
  setVal('pkReplaceCost', p.replaceCost);
  setVal('pkUpgradeCost', p.upgradeCost);
  setVal('pkQrReorderPct', p.qrReorderPct);
  setVal('pkRepeatMargin', p.repeatMargin);
  setVal('pkSlabPenalty', p.slabPenalty);
  setVal('pkEcoExtraCost', p.ecoExtraCost ?? 3.5);
  setVal('pkBulkDiscPct', p.bulkDiscPct ?? 18);
  setVal('pkGstPct', p.gstPct ?? 12);
  setVal('pkItcPct', p.itcPct ?? 100);
  document.querySelectorAll('.pk-preset-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  calcPackPulse();
}

function computePackPulseMetrics() {
  const g = (id, fb) => {
    const el = document.getElementById(id);
    return el ? el.value : fb;
  };
  const label = (g('pkLabel', 'Glass Serum Jar (5-Ply + Honeycomb)') || 'Packaging Spec').trim();
  const orders = Math.max(1, Math.round(Number(g('pkOrders', 1200)) || 1));
  const boxCost = Math.max(0, Number(g('pkBoxCost', 22)) || 0);
  const cushionCost = Math.max(0, Number(g('pkCushionCost', 11)) || 0);
  const insertCost = Math.max(0, Number(g('pkInsertCost', 4)) || 0);
  const aov = Math.max(1, Number(g('pkAov', 899)) || 1);
  const damageRate = Math.max(0, Math.min(100, Number(g('pkDamageRate', 3.8)) || 0));
  const replaceCost = Math.max(0, Number(g('pkReplaceCost', 360)) || 0);
  const upgradeCost = Math.max(0, Number(g('pkUpgradeCost', 6)) || 0);
  const qrReorderPct = Math.max(0, Math.min(100, Number(g('pkQrReorderPct', 4.5)) || 0));
  const repeatMargin = Math.max(0, Number(g('pkRepeatMargin', 240)) || 0);
  const slabPenalty = Math.max(0, Number(g('pkSlabPenalty', 0)) || 0);
  const ecoExtraCost = Math.max(0, Number(g('pkEcoExtraCost', 3.5)) || 0);
  const bulkDiscPct = Math.max(0, Math.min(60, Number(g('pkBulkDiscPct', 18)) || 0));
  const gstPct = Math.max(0, Math.min(28, Number(g('pkGstPct', 12)) || 0));
  const itcPct = Math.max(0, Math.min(100, Number(g('pkItcPct', 100)) || 0));

  const packCostPerOrder = boxCost + cushionCost + insertCost;
  const packPctOfAov = (packCostPerOrder / aov) * 100;
  const monthlyPackSpend = packCostPerOrder * orders;

  const damagedOrders = orders * (damageRate / 100);
  const damageLossMonthly = damagedOrders * replaceCost;
  const damagePerOrder = damageLossMonthly / orders;

  const totalBurdenPerOrder = packCostPerOrder + damagePerOrder;
  const totalBurdenMonthly = monthlyPackSpend + damageLossMonthly;

  const insertMonthly = insertCost * orders;
  const insertSharePct = monthlyPackSpend > 0 ? (insertMonthly / monthlyPackSpend) * 100 : 0;

  const upgradeSpendMonthly = upgradeCost * orders;
  const breakEvenDropPct = replaceCost > 0 ? (upgradeCost / replaceCost) * 100 : 0;
  const damageSaved50 = damageLossMonthly * 0.5;
  const netUpgradeSavingsMonthly = damageSaved50 - upgradeSpendMonthly;
  const netUpgradeSavingsAnnual = netUpgradeSavingsMonthly * 12;

  const qrRepeatOrders = orders * (qrReorderPct / 100);
  const qrRepeatProfitMonthly = qrRepeatOrders * repeatMargin;
  const qrNetRoiMonthly = qrRepeatProfitMonthly - insertMonthly;
  const qrRoiMultiple = insertMonthly > 0 ? (qrRepeatProfitMonthly / insertMonthly) : 0;

  const slabPenaltyMonthly = slabPenalty * orders;
  const trueUpgradePerOrder = upgradeCost + slabPenalty;
  const trueBreakEvenDropPct = replaceCost > 0 ? (trueUpgradePerOrder / replaceCost) * 100 : 0;
  const netUpgradeWithSlabMonthly = damageSaved50 - upgradeSpendMonthly - slabPenaltyMonthly;

  const ecoExtraMonthly = ecoExtraCost * orders;
  const bulkBoxSavingsPerOrder = boxCost * (bulkDiscPct / 100);
  const bulkBoxSavingsMonthly = bulkBoxSavingsPerOrder * orders;
  const netEcoBulkDeltaMonthly = bulkBoxSavingsMonthly - ecoExtraMonthly;
  const netEcoBulkDeltaAnnual = netEcoBulkDeltaMonthly * 12;
  const netEcoBulkPerOrder = bulkBoxSavingsPerOrder - ecoExtraCost;
  const ecoBreakEvenBulkPct = boxCost > 0 ? (ecoExtraCost / boxCost) * 100 : 0;

  const gstPerOrder = packCostPerOrder * (gstPct / 100);
  const grossCashPerOrder = packCostPerOrder + gstPerOrder;
  const itcRecoveredPerOrder = gstPerOrder * (itcPct / 100);
  const unrecoveredGstPerOrder = gstPerOrder - itcRecoveredPerOrder;
  const netAfterItcPerOrder = grossCashPerOrder - itcRecoveredPerOrder;
  const itcRecoveredMonthly = itcRecoveredPerOrder * orders;
  const unrecoveredGstMonthly = unrecoveredGstPerOrder * orders;
  const unrecoveredGstAnnual = unrecoveredGstMonthly * 12;
  const unregBreakEvenDiscPct = (100 + gstPct) > 0 ? (gstPct / (100 + gstPct)) * 100 : 0;

  return {
    label, orders, boxCost, cushionCost, insertCost, aov,
    damageRate, replaceCost, upgradeCost,
    qrReorderPct, repeatMargin, slabPenalty,
    ecoExtraCost, bulkDiscPct, gstPct, itcPct,
    gstPerOrder, grossCashPerOrder, itcRecoveredPerOrder, unrecoveredGstPerOrder,
    netAfterItcPerOrder, itcRecoveredMonthly, unrecoveredGstMonthly, unrecoveredGstAnnual,
    unregBreakEvenDiscPct,
    packCostPerOrder, packPctOfAov, monthlyPackSpend,
    damagedOrders, damageLossMonthly, damagePerOrder,
    totalBurdenPerOrder, totalBurdenMonthly,
    insertMonthly, insertSharePct,
    upgradeSpendMonthly, breakEvenDropPct,
    damageSaved50, netUpgradeSavingsMonthly, netUpgradeSavingsAnnual,
    qrRepeatOrders, qrRepeatProfitMonthly, qrNetRoiMonthly, qrRoiMultiple,
    slabPenaltyMonthly, trueUpgradePerOrder, trueBreakEvenDropPct, netUpgradeWithSlabMonthly,
    ecoExtraMonthly, bulkBoxSavingsPerOrder, bulkBoxSavingsMonthly,
    netEcoBulkDeltaMonthly, netEcoBulkDeltaAnnual, netEcoBulkPerOrder, ecoBreakEvenBulkPct
  };
}

function calcPackPulse() {
  if (!document.getElementById('pkOrders')) return;
  const m = computePackPulseMetrics();
  const setText = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

  setText('pkCostPerOrder', pkFmtInr(m.packCostPerOrder) + ' · ' + m.packPctOfAov.toFixed(1) + '% AOV');
  setText('pkMonthlySpend', pkFmtInr(m.monthlyPackSpend));
  setText('pkDamageLoss', pkFmtInr(m.damageLossMonthly) + '/mo');
  setText('pkTotalBurden', pkFmtInr(m.totalBurdenPerOrder) + ' · ' + pkFmtInr(m.totalBurdenMonthly) + '/mo');
  setText('pkDamageBreakdown', m.damagedOrders.toFixed(1) + ' orders · ' + pkFmtInr(m.damagePerOrder) + '/order');
  setText('pkInsertShare', pkFmtInr(m.insertMonthly) + '/mo (' + m.insertSharePct.toFixed(1) + '% of pack)');
  setText('pkUpgradeSpend', pkFmtInr(m.upgradeSpendMonthly) + '/mo');

  const guardEl = document.getElementById('pkUpgradeGuard');
  if (guardEl) {
    const netPositive = m.netUpgradeSavingsMonthly >= 0;
    const statusTag = m.upgradeCost === 0
      ? 'NO UPGRADE COST'
      : (netPositive ? 'UPGRADE PAYS FOR ITSELF' : 'WATCH UPGRADE COST');
    guardEl.style.background = netPositive ? '#ecfdf5' : '#fffbeb';
    guardEl.style.borderColor = netPositive ? '#a7f3d0' : '#fde68a';
    guardEl.style.color = netPositive ? '#065f46' : '#92400e';

    const savingsPhrase = netPositive
      ? 'Net gain at 50% damage drop: <strong>+' + escapeHtml(pkFmtInr(m.netUpgradeSavingsMonthly)) + '/mo</strong> (<strong>+' + escapeHtml(pkFmtInr(m.netUpgradeSavingsAnnual)) + '/yr</strong>).'
      : 'At 50% damage drop, net impact is <strong>' + escapeHtml(pkFmtInr(m.netUpgradeSavingsMonthly)) + '/mo</strong> (' + escapeHtml(pkFmtInr(m.netUpgradeSavingsAnnual)) + '/yr); negotiate box rate or target higher breakage SKUs.';

    guardEl.innerHTML =
      '<strong>5-Ply Box Upgrade vs Damage-Drop Break-Even Guard (' + escapeHtml(statusTag) + '):</strong>&nbsp;' +
      'Spending +' + escapeHtml(pkFmtInr(m.upgradeCost)) + '/order (' + escapeHtml(pkFmtInr(m.upgradeSpendMonthly)) + '/mo) breaks even if transit damage drops by <strong>' +
      escapeHtml(m.breakEvenDropPct.toFixed(2) + '%') + '</strong> percentage points (from ' + escapeHtml(m.damageRate.toFixed(1) + '%') + ' to ' +
      escapeHtml(Math.max(0, m.damageRate - m.breakEvenDropPct).toFixed(2) + '%') + '). ' + savingsPhrase;
  }

  const roiGuardEl = document.getElementById('pkInsertRoiGuard');
  if (roiGuardEl) {
    const qrPositive = m.qrNetRoiMonthly >= 0;
    const slabSafe = m.slabPenalty === 0 || m.netUpgradeWithSlabMonthly >= 0;
    const allGreen = qrPositive && slabSafe;
    roiGuardEl.style.background = allGreen ? '#ecfdf5' : '#fffbeb';
    roiGuardEl.style.borderColor = allGreen ? '#a7f3d0' : '#fde68a';
    roiGuardEl.style.color = allGreen ? '#065f46' : '#92400e';

    const qrStatus = m.insertCost === 0
      ? 'No QR insert cost'
      : (qrPositive
        ? 'Net <strong>+' + escapeHtml(pkFmtInr(m.qrNetRoiMonthly)) + '/mo</strong> (' + escapeHtml(m.qrRoiMultiple.toFixed(1) + 'x') + ' return on ' + escapeHtml(pkFmtInr(m.insertMonthly)) + ' print spend)'
        : 'Net <strong>' + escapeHtml(pkFmtInr(m.qrNetRoiMonthly)) + '/mo</strong> — raise reorder offer or cut print cost');

    const slabText = m.slabPenalty > 0
      ? ' <strong>500g Slab-Jump Penalty:</strong> +' + escapeHtml(pkFmtInr(m.slabPenalty)) + '/order (' + escapeHtml(pkFmtInr(m.slabPenaltyMonthly)) + '/mo) pushes true upgrade cost to <strong>' + escapeHtml(pkFmtInr(m.trueUpgradePerOrder)) + '/order</strong> (break-even drop: <strong>' + escapeHtml(m.trueBreakEvenDropPct.toFixed(2) + '%') + '</strong>; net at 50% damage drop: <strong>' + escapeHtml(pkFmtInr(m.netUpgradeWithSlabMonthly)) + '/mo</strong>).'
      : ' <strong>500g Slab-Jump Guard:</strong> ₹0/order penalty (stays within current courier weight slab; add ₹28–₹45 if 5-ply box pushes parcel past 500g).';

    roiGuardEl.innerHTML =
      '<strong>QR Insert Repeat-Order ROI &amp; 500g Slab-Jump Penalty Guard:</strong>&nbsp;' +
      escapeHtml(m.qrRepeatOrders.toFixed(1)) + ' repeat orders/mo (' + escapeHtml(pkFmtInr(m.qrRepeatProfitMonthly)) + '/mo margin) &rarr; ' +
      qrStatus + '.' + slabText;
  }

  const ecoGuardEl = document.getElementById('pkEcoSwapGuard');
  if (ecoGuardEl) {
    const ecoNetOk = m.netEcoBulkDeltaMonthly >= 0;
    const ecoTag = (m.ecoExtraCost === 0 && m.bulkDiscPct === 0)
      ? 'BASELINE'
      : (ecoNetOk ? 'BULK MOQ FULL OFFSET' : 'PARTIAL OFFSET');
    ecoGuardEl.style.background = ecoNetOk ? '#ecfdf5' : '#fffbeb';
    ecoGuardEl.style.borderColor = ecoNetOk ? '#a7f3d0' : '#fde68a';
    ecoGuardEl.style.color = ecoNetOk ? '#065f46' : '#92400e';

    const deltaSign = m.netEcoBulkDeltaMonthly >= 0 ? '+' : '';
    const verdictLine = (m.ecoExtraCost === 0 && m.bulkDiscPct === 0)
      ? 'Enter honeycomb kraft extra cost and 1,000-MOQ box discount % to model plastic-free swap net savings.'
      : (ecoNetOk
        ? '1,000-MOQ bulk box discount (' + escapeHtml(m.bulkDiscPct.toFixed(0) + '%') + ' = ' + escapeHtml(pkFmtInr(m.bulkBoxSavingsMonthly)) + '/mo saved) fully offsets honeycomb kraft extra (+' + escapeHtml('₹' + m.ecoExtraCost.toFixed(1)) + '/order = ' + escapeHtml(pkFmtInr(m.ecoExtraMonthly)) + '/mo) &rarr; Net Savings: <strong>' + escapeHtml(deltaSign + pkFmtInr(m.netEcoBulkDeltaMonthly)) + '/mo</strong> (<strong>' + escapeHtml(deltaSign + pkFmtInr(m.netEcoBulkDeltaAnnual)) + '/yr</strong>).'
        : 'Honeycomb kraft switch (+' + escapeHtml('₹' + m.ecoExtraCost.toFixed(1)) + '/order = ' + escapeHtml(pkFmtInr(m.ecoExtraMonthly)) + '/mo) exceeds ' + escapeHtml(m.bulkDiscPct.toFixed(0) + '%') + ' bulk box discount (' + escapeHtml(pkFmtInr(m.bulkBoxSavingsMonthly)) + '/mo) &rarr; Net Cost Delta: <strong>' + escapeHtml(pkFmtInr(m.netEcoBulkDeltaMonthly)) + '/mo</strong> (' + escapeHtml(pkFmtInr(m.netEcoBulkDeltaAnnual)) + '/yr). Need <strong>' + escapeHtml(m.ecoBreakEvenBulkPct.toFixed(1) + '%') + '</strong> bulk MOQ discount to break even.');

    ecoGuardEl.innerHTML =
      '<strong>Honeycomb Kraft vs Bubble-Wrap &amp; Bulk-Reel Savings Guard (' + escapeHtml(ecoTag) + '):</strong>&nbsp;' +
      verdictLine;
  }

  const gstGuardEl = document.getElementById('pkGstItcGuard');
  if (gstGuardEl) {
    if (m.gstPct <= 0) {
      gstGuardEl.style.background = '#fffbeb';
      gstGuardEl.style.borderColor = '#fde68a';
      gstGuardEl.style.color = '#92400e';
      gstGuardEl.innerHTML =
        '<strong>Packaging GST ITC &amp; Unregistered Vendor Guard (0% GST / NO TAX INVOICE):</strong>&nbsp;' +
        'Buying without a GST tax invoice yields &#8377;0 GSTR-3B Input Tax Credit. Compare against a GST-registered vendor (12% HSN 4819 boxes or 18% HSN 3923 polybags) where 100% ITC lowers effective cost by 10.7%–15.3%.';
    } else if (m.itcPct >= 99.9) {
      gstGuardEl.style.background = '#ecfdf5';
      gstGuardEl.style.borderColor = '#a7f3d0';
      gstGuardEl.style.color = '#065f46';
      gstGuardEl.innerHTML =
        '<strong>Packaging GST ITC &amp; Unregistered Vendor Guard (100% ITC CLAIMED):</strong>&nbsp;' +
        'Gross billed outlay is <strong>' + escapeHtml(pkFmtInr(m.grossCashPerOrder)) + '/order</strong> (incl. ' + escapeHtml(m.gstPct.toFixed(0) + '% GST = ₹' + m.gstPerOrder.toFixed(2)) + '), ' +
        'and GSTR-3B reclaims <strong>+' + escapeHtml(pkFmtInr(m.itcRecoveredMonthly)) + '/mo</strong>. ' +
        'An unregistered cash vendor must beat this quote by <strong>&gt;' + escapeHtml(m.unregBreakEvenDiscPct.toFixed(1) + '%') + '</strong> to be cheaper net of ITC.';
    } else {
      gstGuardEl.style.background = '#fef2f2';
      gstGuardEl.style.borderColor = '#fecaca';
      gstGuardEl.style.color = '#991b1b';
      gstGuardEl.innerHTML =
        '<strong>Packaging GST ITC &amp; Unregistered Vendor Guard (ITC LEAK ALERT):</strong>&nbsp;' +
        'At ' + escapeHtml(m.itcPct.toFixed(0) + '% ITC recovery') + ' on ' + escapeHtml(m.gstPct.toFixed(0) + '% GST') + ', ' +
        'unclaimed tax adds <strong>+₹' + escapeHtml(m.unrecoveredGstPerOrder.toFixed(2)) + '/order</strong> (<strong>' + escapeHtml(pkFmtInr(m.unrecoveredGstMonthly)) + '/mo</strong> &middot; <strong>' + escapeHtml(pkFmtInr(m.unrecoveredGstAnnual)) + '/yr</strong>) ' +
        'pushing true net pack cost to <strong>' + escapeHtml('₹' + m.netAfterItcPerOrder.toFixed(1)) + '/order</strong>.';
    }
  }
}

function getSavedPackPulseSpecs() {
  try {
    const raw = localStorage.getItem(PK_SAVED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.slice(0, 6);
    }
  } catch (e) {}
  return [];
}

function renderSavedPackPulseBar() {
  const listEl = document.getElementById('pkSavedList');
  const clearBtn = document.getElementById('pkClearSavedBtn');
  if (!listEl) return;
  const list = getSavedPackPulseSpecs();
  if (clearBtn) clearBtn.style.display = list.length ? 'inline-flex' : 'none';
  if (!list.length) {
    listEl.innerHTML = '<span class="muted" style="font-size:0.76rem;">No saved packaging specs yet. Click "+ Save Spec" to compare up to 6 SKUs.</span>';
    return;
  }
  listEl.innerHTML = list.map((item, idx) => {
    const safeLabel = escapeHtml((item.label || ('Spec ' + (idx + 1))).slice(0, 28));
    const safePack = escapeHtml(pkFmtInr(item.packCostPerOrder || 0));
    return '<button type="button" class="bf-saved-chip" onclick="loadPackPulseSpec(' + idx + ')">' + safeLabel + ' &middot; ' + safePack + '</button>';
  }).join('');
}

function savePackPulseSpec() {
  const m = computePackPulseMetrics();
  const list = getSavedPackPulseSpecs().filter(it => it.label !== m.label);
  list.unshift({
    label: m.label,
    orders: m.orders,
    boxCost: m.boxCost,
    cushionCost: m.cushionCost,
    insertCost: m.insertCost,
    aov: m.aov,
    damageRate: m.damageRate,
    replaceCost: m.replaceCost,
    upgradeCost: m.upgradeCost,
    qrReorderPct: m.qrReorderPct,
    repeatMargin: m.repeatMargin,
    slabPenalty: m.slabPenalty,
    ecoExtraCost: m.ecoExtraCost,
    bulkDiscPct: m.bulkDiscPct,
    gstPct: m.gstPct,
    itcPct: m.itcPct,
    packCostPerOrder: m.packCostPerOrder
  });
  try {
    localStorage.setItem(PK_SAVED_KEY, JSON.stringify(list.slice(0, 6)));
  } catch (e) {}
  renderSavedPackPulseBar();
}

function loadPackPulseSpec(idx) {
  const list = getSavedPackPulseSpecs();
  const item = list[idx];
  if (!item) return;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('pkLabel', item.label || 'Packaging Spec');
  setVal('pkOrders', item.orders || 1200);
  setVal('pkBoxCost', item.boxCost ?? 22);
  setVal('pkCushionCost', item.cushionCost ?? 11);
  setVal('pkInsertCost', item.insertCost ?? 4);
  setVal('pkAov', item.aov || 899);
  setVal('pkDamageRate', item.damageRate ?? 3.8);
  setVal('pkReplaceCost', item.replaceCost ?? 360);
  setVal('pkUpgradeCost', item.upgradeCost ?? 6);
  setVal('pkQrReorderPct', item.qrReorderPct ?? 4.5);
  setVal('pkRepeatMargin', item.repeatMargin ?? 240);
  setVal('pkSlabPenalty', item.slabPenalty ?? 0);
  setVal('pkEcoExtraCost', item.ecoExtraCost ?? 3.5);
  setVal('pkBulkDiscPct', item.bulkDiscPct ?? 18);
  setVal('pkGstPct', item.gstPct ?? 12);
  setVal('pkItcPct', item.itcPct ?? 100);
  document.querySelectorAll('.pk-preset-btn').forEach(b => b.classList.remove('active'));
  calcPackPulse();
}

function clearPackPulseSaved() {
  try {
    localStorage.removeItem(PK_SAVED_KEY);
  } catch (e) {}
  renderSavedPackPulseBar();
}

function exportPackPulseCsv() {
  const saved = getSavedPackPulseSpecs();
  const current = computePackPulseMetrics();
  const rows = saved.length ? saved : [current];
  const headers = [
    'Label', 'Monthly_Orders', 'Box_Cost_INR', 'Cushion_Tape_INR', 'QR_Insert_INR',
    'AOV_INR', 'Damage_Rate_Pct', 'Replacement_Cost_INR', 'Upgrade_Extra_INR',
    'QR_Reorder_Pct', 'Repeat_Margin_INR', 'Slab_Jump_Penalty_INR',
    'Pack_Cost_Per_Order_INR', 'Monthly_Pack_Spend_INR', 'Monthly_Damage_Loss_INR',
    'Total_Burden_Monthly_INR', 'BreakEven_Drop_Pct', 'Net_Savings_50Pct_Drop_Monthly_INR',
    'QR_Insert_Net_ROI_Monthly_INR', 'Net_Upgrade_With_Slab_Monthly_INR', 'Eco_Kraft_Extra_INR', 'Bulk_1000_MOQ_Disc_Pct', 'Net_Eco_Bulk_Savings_Monthly_INR', 'GST_Rate_Pct', 'ITC_Claimable_Pct', 'ITC_Recovered_Monthly_INR', 'Unrecovered_GST_Monthly_INR'
  ];
  const csvEscape = (v) => '"' + String(v).replace(/"/g, '""') + '"';
  const lines = [headers.join(',')];
  rows.forEach(r => {
    const orders = Math.max(1, Number(r.orders) || 1);
    const pack = (Number(r.boxCost) || 0) + (Number(r.cushionCost) || 0) + (Number(r.insertCost) || 0);
    const monthlyPack = pack * orders;
    const dmgLoss = orders * ((Number(r.damageRate) || 0) / 100) * (Number(r.replaceCost) || 0);
    const upgSpend = (Number(r.upgradeCost) || 0) * orders;
    const slabPen = (Number(r.slabPenalty) || 0) * orders;
    const beDrop = (Number(r.replaceCost) || 0) > 0 ? ((Number(r.upgradeCost) || 0) / Number(r.replaceCost)) * 100 : 0;
    const net50 = (dmgLoss * 0.5) - upgSpend;
    const qrNet = (orders * ((Number(r.qrReorderPct) || 0) / 100) * (Number(r.repeatMargin) || 0)) - ((Number(r.insertCost) || 0) * orders);
    const netWithSlab = net50 - slabPen;
    const ecoExtra = Number(r.ecoExtraCost ?? 3.5) || 0;
    const bulkDisc = Number(r.bulkDiscPct ?? 18) || 0;
    const netEcoBulk = ((Number(r.boxCost) || 0) * (bulkDisc / 100) * orders) - (ecoExtra * orders);
    const rGst = Number(r.gstPct ?? 12) || 0;
    const rItc = Number(r.itcPct ?? 100) || 0;
    const rGstOrd = pack * (rGst / 100);
    const rItcMo = rGstOrd * (rItc / 100) * orders;
    const rUnrecMo = (rGstOrd * orders) - rItcMo;
    lines.push([
      r.label || 'Packaging Spec',
      orders,
      r.boxCost || 0,
      r.cushionCost || 0,
      r.insertCost || 0,
      r.aov || 0,
      r.damageRate || 0,
      r.replaceCost || 0,
      r.upgradeCost || 0,
      r.qrReorderPct ?? 4.5,
      r.repeatMargin ?? 240,
      r.slabPenalty ?? 0,
      pack.toFixed(2),
      Math.round(monthlyPack),
      Math.round(dmgLoss),
      Math.round(monthlyPack + dmgLoss),
      beDrop.toFixed(2),
      Math.round(net50),
      Math.round(qrNet),
      Math.round(netWithSlab),
      ecoExtra.toFixed(1),
      bulkDisc.toFixed(0),
      Math.round(netEcoBulk),
      rGst.toFixed(0),
      rItc.toFixed(0),
      Math.round(rItcMo),
      Math.round(rUnrecMo)
    ].map(csvEscape).join(','));
  });
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kitedesk-packpulse-specs.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function buildPackPulseBriefText(m) {
  return [
    'D2C Packaging, QR Insert & 5-Ply ROI Brief — ' + m.label + ' (PackPulse by KiteDesk)',
    'Orders/mo: ' + m.orders + ' | AOV: ' + pkFmtInr(m.aov),
    'Pack Cost/Order: ' + pkFmtInr(m.packCostPerOrder) + ' (' + m.packPctOfAov.toFixed(1) + '% AOV) | Monthly Spend: ' + pkFmtInr(m.monthlyPackSpend),
    'Transit Damage (' + m.damageRate.toFixed(1) + '%): ' + pkFmtInr(m.damageLossMonthly) + '/mo | Total Burden: ' + pkFmtInr(m.totalBurdenMonthly) + '/mo',
    '5-Ply Upgrade (+' + pkFmtInr(m.upgradeCost) + '/order): Breaks even at -' + m.breakEvenDropPct.toFixed(2) + '% damage drop | Net @ 50% drop: ' + pkFmtInr(m.netUpgradeSavingsMonthly) + '/mo',
    'QR Insert ROI (' + m.qrReorderPct.toFixed(1) + '% reorder @ ' + pkFmtInr(m.repeatMargin) + '): Net ' + pkFmtInr(m.qrNetRoiMonthly) + '/mo | 500g Slab Penalty: ' + pkFmtInr(m.slabPenalty) + '/order (Net w/ slab: ' + pkFmtInr(m.netUpgradeWithSlabMonthly) + '/mo)',
    'Eco Honeycomb (+₹' + m.ecoExtraCost.toFixed(1) + '/order) vs ' + m.bulkDiscPct.toFixed(0) + '% Bulk 1,000-MOQ Box Disc: Net ' + (m.netEcoBulkDeltaMonthly >= 0 ? '+' : '') + pkFmtInr(m.netEcoBulkDeltaMonthly) + '/mo (' + (m.netEcoBulkDeltaAnnual >= 0 ? '+' : '') + pkFmtInr(m.netEcoBulkDeltaAnnual) + '/yr)',
    'GST ITC (' + m.gstPct.toFixed(0) + '% GST, ' + m.itcPct.toFixed(0) + '% ITC): Reclaimed +' + pkFmtInr(m.itcRecoveredMonthly) + '/mo | Unrecovered Drag: ' + pkFmtInr(m.unrecoveredGstMonthly) + '/mo (Unreg Vendor Break-Even: >' + m.unregBreakEvenDiscPct.toFixed(1) + '% off)',
    'Run live: https://srivastavt37-sys.github.io/kitedesk-web/packpulse.html'
  ].join('\n');
}

function copyPackPulseBrief(btn) {
  const m = computePackPulseMetrics();
  copyWithFallback(buildPackPulseBriefText(m), btn);
}

function openPackPulseWhatsAppBrief() {
  const m = computePackPulseMetrics();
  const url = 'https://wa.me/?text=' + encodeURIComponent(buildPackPulseBriefText(m));
  window.open(url, '_blank', 'noopener,noreferrer');
}


/* === CreditPulse: B2B Trade Credit, OD/CC Interest & MSME Sec 43B(h) Calculator === */
const CR_SAVED_KEY = 'cr_saved_deals';
const CR_PRESETS = {
  distributor_net60: {
    label: 'Distributor Net-60 (₹4.5L Order)',
    creditSales: 450000,
    creditDays: 60,
    grossMargin: 34,
    odRate: 11.5,
    earlyPayPct: 2.5,
    badDebtPct: 1.2,
    msmeSharePct: 65,
    supplierPayDays: 52,
    factorRate: 8.5,
    overduePct: 25
  },
  modern_trade_45: {
    label: 'Modern Trade / Retail Net-45 (₹2.8L)',
    creditSales: 280000,
    creditDays: 45,
    grossMargin: 38,
    odRate: 11.0,
    earlyPayPct: 2.0,
    badDebtPct: 0.8,
    msmeSharePct: 55,
    supplierPayDays: 40,
    factorRate: 8.25,
    overduePct: 18
  },
  corp_gifting_50adv: {
    label: 'Corporate Gifting 50% Adv (₹1.8L)',
    creditSales: 180000,
    creditDays: 22,
    grossMargin: 42,
    odRate: 10.5,
    earlyPayPct: 1.5,
    badDebtPct: 0.3,
    msmeSharePct: 70,
    supplierPayDays: 35,
    factorRate: 9.0,
    overduePct: 5
  }
};

function crFmtInr(n) {
  const v = Number.isFinite(n) ? Math.round(n) : 0;
  const sign = v < 0 ? '-' : '';
  return sign + '₹' + Math.abs(v).toLocaleString('en-IN');
}

function applyCreditPulsePreset(key, btnEl) {
  const p = CR_PRESETS[key];
  if (!p) return;
  const map = {
    crLabel: p.label,
    crCreditSales: p.creditSales,
    crCreditDays: p.creditDays,
    crGrossMargin: p.grossMargin,
    crOdRate: p.odRate,
    crEarlyPayPct: p.earlyPayPct,
    crBadDebtPct: p.badDebtPct,
    crMsmeSharePct: p.msmeSharePct,
    crSupplierPayDays: p.supplierPayDays,
    crFactorRate: p.factorRate ?? 8.5,
    crOverduePct: p.overduePct ?? 25,
    crGstPct: p.gstPct ?? 18
  };
  Object.keys(map).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = map[id];
  });
  document.querySelectorAll('.cr-preset-btn').forEach((b) => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  calcCreditPulse();
}

function computeCreditPulseMetrics() {
  const label = (document.getElementById('crLabel')?.value || 'B2B Credit Deal').trim();
  const creditSales = Math.max(0, parseFloat(document.getElementById('crCreditSales')?.value) || 0);
  const creditDays = Math.max(0, parseFloat(document.getElementById('crCreditDays')?.value) || 0);
  const grossMargin = Math.max(0, Math.min(100, parseFloat(document.getElementById('crGrossMargin')?.value) || 0));
  const odRate = Math.max(0, parseFloat(document.getElementById('crOdRate')?.value) || 0);
  const earlyPayPct = Math.max(0, parseFloat(document.getElementById('crEarlyPayPct')?.value) || 0);
  const badDebtPct = Math.max(0, Math.min(100, parseFloat(document.getElementById('crBadDebtPct')?.value) || 0));
  const msmeSharePct = Math.max(0, Math.min(100, parseFloat(document.getElementById('crMsmeSharePct')?.value) || 0));
  const supplierPayDays = Math.max(0, parseFloat(document.getElementById('crSupplierPayDays')?.value) || 0);
  const factorRate = Math.max(0, Math.min(36, parseFloat(document.getElementById('crFactorRate')?.value) || 0));
  const overduePct = Math.max(0, Math.min(100, parseFloat(document.getElementById('crOverduePct')?.value) || 0));

  const workingCapLocked = (creditSales * 12 * creditDays) / 365;
  const monthlyOdCost = workingCapLocked * (odRate / 100) / 12;
  const odDragPctPts = creditSales > 0 ? (monthlyOdCost / creditSales) * 100 : 0;

  const grossProfitMonthly = creditSales * (grossMargin / 100);
  const badDebtMonthly = creditSales * (badDebtPct / 100);
  const netCreditProfit = grossProfitMonthly - monthlyOdCost - badDebtMonthly;
  const netCreditPct = creditSales > 0 ? (netCreditProfit / creditSales) * 100 : 0;

  const savedDays = Math.max(0, creditDays - 5);
  const odSavedPct = (savedDays / 365) * odRate;
  const breakEvenEarlyPayPct = odSavedPct + badDebtPct;
  const cashFreed = (creditSales * 12 * savedDays) / 365;
  const earlyPayCostMonthly = creditSales * (earlyPayPct / 100);
  const earlyPayOdAndRiskSaved = (cashFreed * (odRate / 100) / 12) + badDebtMonthly;
  const earlyPayNetGainMonthly = earlyPayOdAndRiskSaved - earlyPayCostMonthly;

  const monthlyCogs = creditSales * (1 - grossMargin / 100);
  const msmeMonthlySpend = monthlyCogs * (msmeSharePct / 100);
  const msmeOverdueDays = Math.max(0, supplierPayDays - 45);
  const msmeDisallowedBase = msmeOverdueDays > 0 ? msmeMonthlySpend * (msmeOverdueDays / 30) : 0;
  const msmeTaxRisk = msmeDisallowedBase * 0.2517;

  const monthlyFactorCost = workingCapLocked * (factorRate / 100) / 12;
  const tredsMonthlySaved = monthlyOdCost - monthlyFactorCost;
  const tredsAnnualSaved = tredsMonthlySaved * 12;
  const overdueReceivables = workingCapLocked * (overduePct / 100);
  const sec16MonthlyRate = 0.195 / 12;
  const sec16MonthlyInterest = overdueReceivables * sec16MonthlyRate;
  const sec16AnnualCompound = overdueReceivables * (Math.pow(1 + sec16MonthlyRate, 12) - 1);

  const rawGstEl = document.getElementById('crGstPct');
  const gstPct = (rawGstEl && rawGstEl.value !== '') ? Math.max(0, Math.min(28, parseFloat(rawGstEl.value) || 0)) : 18;
  const monthlyOutputGst = creditSales * (gstPct / 100);
  const gstAdvanceDays = Math.max(0, creditDays - 35);
  const gstAdvanceLocked = (monthlyOutputGst * 12 * gstAdvanceDays) / 365;
  const gstAdvanceOdMonthly = gstAdvanceLocked * (odRate / 100) / 12;
  const monthlyInputGst = monthlyCogs * (gstPct / 100);
  const rule37DaysLeft = Math.max(0, 180 - supplierPayDays);
  const rule37OverdueDays = Math.max(0, supplierPayDays - 180);
  const rule37InterestAnnual = monthlyInputGst * 0.18;

  return {
    gstPct,
    monthlyOutputGst,
    gstAdvanceDays,
    gstAdvanceLocked,
    gstAdvanceOdMonthly,
    monthlyInputGst,
    rule37DaysLeft,
    rule37OverdueDays,
    rule37InterestAnnual,
    factorRate,
    overduePct,
    monthlyFactorCost,
    tredsMonthlySaved,
    tredsAnnualSaved,
    overdueReceivables,
    sec16MonthlyInterest,
    sec16AnnualCompound,
    label,
    creditSales,
    creditDays,
    grossMargin,
    odRate,
    earlyPayPct,
    badDebtPct,
    msmeSharePct,
    supplierPayDays,
    workingCapLocked,
    monthlyOdCost,
    odDragPctPts,
    grossProfitMonthly,
    badDebtMonthly,
    netCreditProfit,
    netCreditPct,
    savedDays,
    odSavedPct,
    breakEvenEarlyPayPct,
    cashFreed,
    earlyPayCostMonthly,
    earlyPayOdAndRiskSaved,
    earlyPayNetGainMonthly,
    msmeMonthlySpend,
    msmeOverdueDays,
    msmeDisallowedBase,
    msmeTaxRisk
  };
}

function calcCreditPulse() {
  if (!document.getElementById('crCreditSales')) return;
  const m = computeCreditPulseMetrics();

  const wcEl = document.getElementById('crWorkingCap');
  if (wcEl) wcEl.textContent = crFmtInr(m.workingCapLocked);

  const odEl = document.getElementById('crOdCost');
  if (odEl) odEl.textContent = `${crFmtInr(m.monthlyOdCost)}/mo · ${m.odDragPctPts.toFixed(2)}% pts`;

  const npEl = document.getElementById('crNetProfit');
  if (npEl) npEl.textContent = `${crFmtInr(m.netCreditProfit)}/mo · ${m.netCreditPct.toFixed(1)}%`;

  const beEl = document.getElementById('crBreakEvenRate');
  if (beEl) beEl.textContent = `${m.breakEvenEarlyPayPct.toFixed(2)}% max discount`;

  const gbEl = document.getElementById('crGrossVsBadDebt');
  if (gbEl) gbEl.textContent = `${crFmtInr(m.grossProfitMonthly)} gross · -${crFmtInr(m.badDebtMonthly)} bad debt`;

  const cfEl = document.getElementById('crCashFreed');
  if (cfEl) cfEl.textContent = `${crFmtInr(m.cashFreed)} freed (5d pay)`;

  const msEl = document.getElementById('crMsmeSpend');
  if (msEl) msEl.textContent = `${crFmtInr(m.msmeMonthlySpend)}/mo (${Math.round(m.supplierPayDays)}d pay)`;

  const guardEl = document.getElementById('crEarlyPayGuard');
  if (guardEl) {
    const epBeats = m.earlyPayNetGainMonthly >= 0;
    const epVerdict = epBeats
      ? `GO (${m.earlyPayPct.toFixed(1)}% <= ${m.breakEvenEarlyPayPct.toFixed(2)}% break-even): Offering ${m.earlyPayPct.toFixed(1)}% early-pay saves ${crFmtInr(m.earlyPayNetGainMonthly)}/mo net vs OD + bad-debt drag and frees ${crFmtInr(m.cashFreed)} working capital.`
      : `HOLD (${m.earlyPayPct.toFixed(1)}% > ${m.breakEvenEarlyPayPct.toFixed(2)}% break-even): A ${m.earlyPayPct.toFixed(1)}% cash discount costs ${crFmtInr(Math.abs(m.earlyPayNetGainMonthly))}/mo more than financing on ${m.odRate.toFixed(1)}% OD + bad-debt risk. Cap discount at ${m.breakEvenEarlyPayPct.toFixed(2)}%.`;

    const sec43Status = m.msmeOverdueDays > 0
      ? `MSME Sec 43B(h) RISK (+${Math.round(m.msmeOverdueDays)}d over 45d cap): ${crFmtInr(m.msmeDisallowedBase)} overdue MSME purchases risk ~${crFmtInr(m.msmeTaxRisk)} extra FY tax disallowance (25.17% slab) plus 3x RBI bank rate interest.`
      : `MSME Sec 43B(h) COMPLIANT (${Math.round(m.supplierPayDays)}d <= 45d): Zero Sec 43B(h) tax disallowance on ${crFmtInr(m.msmeMonthlySpend)}/mo MSME supplier spend.`;

    guardEl.style.background = (epBeats && m.msmeOverdueDays === 0) ? '#ecfdf5' : '#fffbeb';
    guardEl.style.borderColor = (epBeats && m.msmeOverdueDays === 0) ? '#a7f3d0' : '#fde68a';
    guardEl.style.color = (epBeats && m.msmeOverdueDays === 0) ? '#065f46' : '#92400e';
    guardEl.innerHTML = `<div style="width:100%;margin-bottom:6px;"><strong>Early-Pay Discount Break-Even Guard:</strong> ${escapeHtml(epVerdict)}</div><div style="width:100%;"><strong>MSME Sec 43B(h) 45-Day Guard:</strong> ${escapeHtml(sec43Status)}</div>`;
  }

  const tredsEl = document.getElementById('crTredsArbitrageGuard');
  if (tredsEl) {
    const tredsBeatsOd = m.tredsMonthlySaved >= 0;
    const tredsText = tredsBeatsOd
      ? `TReDS / Factoring @ ${m.factorRate.toFixed(2)}% p.a. (${crFmtInr(m.monthlyFactorCost)}/mo) beats ${m.odRate.toFixed(2)}% Bank OD by ${crFmtInr(m.tredsMonthlySaved)}/mo (${crFmtInr(m.tredsAnnualSaved)}/yr saved).`
      : `Bank OD @ ${m.odRate.toFixed(2)}% p.a. beats ${m.factorRate.toFixed(2)}% TReDS / Factoring by ${crFmtInr(Math.abs(m.tredsMonthlySaved))}/mo (${crFmtInr(Math.abs(m.tredsAnnualSaved))}/yr cheaper).`;
    const sec16Text = m.overdueReceivables > 0
      ? `${m.overduePct.toFixed(0)}% overdue >45d (${crFmtInr(m.overdueReceivables)}) carries 19.5% p.a. (3x RBI 6.5% bank rate) Sec 16 compound-interest exposure: ${crFmtInr(m.sec16MonthlyInterest)}/mo (${crFmtInr(m.sec16AnnualCompound)}/yr compounded monthly).`
      : `0% overdue >45d: Zero MSME Sec 16 19.5% p.a. compound-interest penalty exposure.`;
    tredsEl.style.background = tredsBeatsOd ? '#eff6ff' : '#fffbeb';
    tredsEl.style.borderColor = tredsBeatsOd ? '#bfdbfe' : '#fde68a';
    tredsEl.style.color = tredsBeatsOd ? '#1e3a8a' : '#92400e';
    tredsEl.innerHTML = `<div style="width:100%;margin-bottom:6px;"><strong>TReDS / Factoring vs Bank OD Arbitrage:</strong> ${escapeHtml(tredsText)}</div><div style="width:100%;"><strong>MSME Sec 16 Compound-Interest Guard (19.5% p.a.):</strong> ${escapeHtml(sec16Text)}</div>`;
  }

  const gstEl = document.getElementById('crGstAdvanceGuard');
  if (gstEl) {
    const gstAdvText = m.gstPct > 0
      ? (m.gstAdvanceDays > 0
          ? `${crFmtInr(m.monthlyOutputGst)}/mo output GST (${m.gstPct}%) due by 20th GSTR-3B sits ${Math.round(m.gstAdvanceDays)}d ahead of buyer cash, locking ${crFmtInr(m.gstAdvanceLocked)} extra capital (+${crFmtInr(m.gstAdvanceOdMonthly)}/mo OD drag).`
          : `${crFmtInr(m.monthlyOutputGst)}/mo output GST (${m.gstPct}%) is collected within the 35-day GSTR-3B window: ₹0 extra GST cash-advance drag.`)
      : `0% GST slab selected: ₹0 output GST cash-advance lockup.`;
    const r37Text = m.gstPct > 0
      ? (m.rule37OverdueDays > 0
          ? `RULE 37 REVERSAL (+${Math.round(m.rule37OverdueDays)}d past 180d): ${crFmtInr(m.monthlyInputGst)}/mo supplier ITC must be reversed with 18% p.a. interest (${crFmtInr(m.rule37InterestAnnual)}/yr penalty).`
          : (m.rule37DaysLeft <= 30
              ? `NEAR 180d LIMIT (${Math.round(m.rule37DaysLeft)}d left): Pay vendor invoices before day 180 to avoid reversing ${crFmtInr(m.monthlyInputGst)}/mo ITC + 18% p.a. interest.`
              : `COMPLIANT (${Math.round(m.supplierPayDays)}d / 180d cap, ${Math.round(m.rule37DaysLeft)}d buffer): ${crFmtInr(m.monthlyInputGst)}/mo input GST credit stays safe.`))
      : `0% GST slab: Rule 37 ITC reversal check not applicable.`;
    const isWarn = m.rule37OverdueDays > 0 || (m.gstPct > 0 && m.rule37DaysLeft <= 30);
    gstEl.style.background = isWarn ? '#fef2f2' : '#f0fdfa';
    gstEl.style.borderColor = isWarn ? '#fecaca' : '#99f6e4';
    gstEl.style.color = isWarn ? '#991b1b' : '#0f4c5c';
    gstEl.innerHTML = `<div style="width:100%;margin-bottom:6px;"><strong>20th GSTR-3B GST Cash-Advance Guard:</strong> ${escapeHtml(gstAdvText)}</div><div style="width:100%;"><strong>CGST Rule 37 (180-Day ITC Reversal Guard):</strong> ${escapeHtml(r37Text)}</div>`;
  }
}

function getSavedCreditPulseDeals() {
  try {
    const raw = localStorage.getItem(CR_SAVED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (e) {}
  return [];
}

function setSavedCreditPulseDeals(list) {
  try {
    localStorage.setItem(CR_SAVED_KEY, JSON.stringify(list));
  } catch (e) {}
}

function renderSavedCreditPulseBar() {
  const container = document.getElementById('crSavedList');
  const clearBtn = document.getElementById('crClearSavedBtn');
  if (!container) return;
  const list = getSavedCreditPulseDeals();
  if (clearBtn) clearBtn.style.display = list.length ? 'inline-flex' : 'none';
  if (!list.length) {
    container.innerHTML = '<span class="muted" style="font-size:0.76rem;">No saved deals yet. Click "+ Save Deal" to compare terms.</span>';
    return;
  }
  container.innerHTML = list.map((item, idx) => {
    const lbl = escapeHtml(item.label || 'Deal');
    const netPct = Number(item.netCreditPct || 0).toFixed(1);
    return `<span class="bf-saved-chip"><button type="button" class="bf-chip-load" onclick="loadCreditPulseDeal(${idx})">${lbl} · ${escapeHtml(netPct)}% net</button><button type="button" class="bf-chip-del" aria-label="Delete saved deal" onclick="deleteCreditPulseDeal(${idx})">&times;</button></span>`;
  }).join('');
}

function saveCreditPulseDeal() {
  const m = computeCreditPulseMetrics();
  const list = getSavedCreditPulseDeals();
  const entry = {
    label: m.label,
    creditSales: m.creditSales,
    creditDays: m.creditDays,
    grossMargin: m.grossMargin,
    odRate: m.odRate,
    earlyPayPct: m.earlyPayPct,
    badDebtPct: m.badDebtPct,
    msmeSharePct: m.msmeSharePct,
    supplierPayDays: m.supplierPayDays,
    factorRate: m.factorRate,
    overduePct: m.overduePct,
    gstPct: m.gstPct,
    netCreditPct: m.netCreditPct
  };
  const next = [entry, ...list.filter((x) => x.label !== entry.label)].slice(0, 6);
  setSavedCreditPulseDeals(next);
  renderSavedCreditPulseBar();
}

function loadCreditPulseDeal(idx) {
  const list = getSavedCreditPulseDeals();
  const d = list[idx];
  if (!d) return;
  const map = {
    crLabel: d.label || 'B2B Credit Deal',
    crCreditSales: d.creditSales ?? 450000,
    crCreditDays: d.creditDays ?? 60,
    crGrossMargin: d.grossMargin ?? 34,
    crOdRate: d.odRate ?? 11.5,
    crEarlyPayPct: d.earlyPayPct ?? 2.5,
    crBadDebtPct: d.badDebtPct ?? 1.2,
    crMsmeSharePct: d.msmeSharePct ?? 65,
    crSupplierPayDays: d.supplierPayDays ?? 52,
    crFactorRate: d.factorRate ?? 8.5,
    crOverduePct: d.overduePct ?? 25,
    crGstPct: d.gstPct ?? 18
  };
  Object.keys(map).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = map[id];
  });
  calcCreditPulse();
}

function deleteCreditPulseDeal(idx) {
  const list = getSavedCreditPulseDeals();
  list.splice(idx, 1);
  setSavedCreditPulseDeals(list);
  renderSavedCreditPulseBar();
}

function clearCreditPulseSaved() {
  setSavedCreditPulseDeals([]);
  renderSavedCreditPulseBar();
}

function exportCreditPulseCsv() {
  const m = computeCreditPulseMetrics();
  const saved = getSavedCreditPulseDeals();
  const rows = saved.length ? saved : [m];
  const headers = [
    'Deal Label', 'Monthly Credit Sales (INR)', 'Credit Terms (Days)', 'Gross Margin (%)',
    'OD/CC Rate (% p.a.)', 'Early-Pay Discount (%)', 'Bad Debt (%)', 'MSME Share (%)',
    'Supplier Pay Days', 'TReDS / Factoring Rate (% p.a.)', 'Overdue Buyer Share > 45d (%)',
    'Working Capital Locked (INR)', 'Monthly OD Cost (INR)', 'TReDS Monthly Savings (INR)',
    'Sec 16 Monthly Claimable Interest (INR)', 'Net Credit Profit (INR)', 'Net Credit Margin (%)', 'Early-Pay Break-Even (%)'
  ];
  const csvEscape = (v) => '"' + String(v).replace(/"/g, '""') + '"';
  const lines = [headers.map(csvEscape).join(',')];
  rows.forEach((r) => {
    const cs = Number(r.creditSales) || 0;
    const cd = Number(r.creditDays) || 0;
    const gm = Number(r.grossMargin) || 0;
    const od = Number(r.odRate) || 0;
    const ep = Number(r.earlyPayPct) || 0;
    const bd = Number(r.badDebtPct) || 0;
    const wc = (cs * 12 * cd) / 365;
    const odCost = wc * (od / 100) / 12;
    const gp = cs * (gm / 100);
    const bdCost = cs * (bd / 100);
    const netP = gp - odCost - bdCost;
    const netPct = cs > 0 ? (netP / cs) * 100 : 0;
    const bePct = (Math.max(0, cd - 5) / 365) * od + bd;
    const fr = Number(r.factorRate ?? 8.5) || 0;
    const ov = Number(r.overduePct ?? 25) || 0;
    const factorCost = wc * (fr / 100) / 12;
    const tredsSaved = odCost - factorCost;
    const sec16Mo = (wc * (ov / 100)) * (0.195 / 12);
    lines.push([
      r.label || 'B2B Credit Deal', cs, cd, gm, od, ep, bd, r.msmeSharePct ?? 65, r.supplierPayDays ?? 52,
      fr.toFixed(2), ov.toFixed(0), Math.round(wc), Math.round(odCost), Math.round(tredsSaved),
      Math.round(sec16Mo), Math.round(netP), netPct.toFixed(2), bePct.toFixed(2)
    ].map(csvEscape).join(','));
  });
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kitedesk-creditpulse-deals.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function buildCreditPulseBriefText(m) {
  return [
    'B2B Trade Credit & Sec 43B(h) Brief — ' + m.label + ' (CreditPulse by KiteDesk)',
    'Credit Sales: ' + crFmtInr(m.creditSales) + '/mo @ Net-' + Math.round(m.creditDays) + 'd | Gross Margin: ' + m.grossMargin.toFixed(1) + '%',
    'GSTR-3B Output GST Advance (' + m.gstPct + '%): ' + crFmtInr(m.gstAdvanceLocked) + ' locked (+' + crFmtInr(m.gstAdvanceOdMonthly) + '/mo OD) | Rule 37: ' + Math.round(m.rule37DaysLeft) + 'd to 180d cap',
    'Working Cap Locked: ' + crFmtInr(m.workingCapLocked) + ' | OD Cost (' + m.odRate.toFixed(1) + '%): ' + crFmtInr(m.monthlyOdCost) + '/mo (' + m.odDragPctPts.toFixed(2) + '% pts)',
    'Net Credit-Adjusted Profit: ' + crFmtInr(m.netCreditProfit) + '/mo (' + m.netCreditPct.toFixed(1) + '%)',
    'Early-Pay Break-Even: ' + m.breakEvenEarlyPayPct.toFixed(2) + '% max discount | Net @ ' + m.earlyPayPct.toFixed(1) + '%: ' + crFmtInr(m.earlyPayNetGainMonthly) + '/mo',
    'MSME Sec 43B(h): ' + Math.round(m.supplierPayDays) + 'd supplier pay (' + (m.msmeOverdueDays > 0 ? Math.round(m.msmeOverdueDays) + 'd OVERDUE — ~' + crFmtInr(m.msmeTaxRisk) + ' tax risk' : 'COMPLIANT <= 45d') + ')',
    'TReDS Arbitrage (' + m.factorRate.toFixed(2) + '% vs ' + m.odRate.toFixed(2) + '% OD): ' + (m.tredsMonthlySaved >= 0 ? 'Saves ' + crFmtInr(m.tredsMonthlySaved) + '/mo' : 'OD cheaper by ' + crFmtInr(Math.abs(m.tredsMonthlySaved)) + '/mo') + ' | Sec 16 (19.5%): ' + crFmtInr(m.sec16MonthlyInterest) + '/mo on ' + m.overduePct.toFixed(0) + '% overdue',
    'Run live: https://srivastavt37-sys.github.io/kitedesk-web/creditpulse.html'
  ].join('\n');
}

function copyCreditPulseBrief(btn) {
  const m = computeCreditPulseMetrics();
  copyWithFallback(buildCreditPulseBriefText(m), btn);
}

function openCreditPulseWhatsAppBrief() {
  const m = computeCreditPulseMetrics();
  const url = 'https://wa.me/?text=' + encodeURIComponent(buildCreditPulseBriefText(m));
  window.open(url, '_blank', 'noopener,noreferrer');
}


/* === CreatorPulse: Indian D2C Influencer, Barter UGC & Affiliate Creator ROI Calculator === */
const CRP_SAVED_KEY = 'crp_saved_campaigns';

function crpFmtInr(n) {
  const num = Number(n) || 0;
  const sign = num < 0 ? '-' : '';
  return sign + '\u20b9' + Math.round(Math.abs(num)).toLocaleString('en-IN');
}

function getCreatorPulseTaxRates(taxMode) {
  switch (taxMode) {
    case '194j_18gst':
      return { tdsRate: 0.10, gstRate: 0.18, section: 'Sec 194J + 18% GST', isBarter: false };
    case '194c_18gst':
      return { tdsRate: 0.02, gstRate: 0.18, section: 'Sec 194C + 18% GST', isBarter: false };
    case '194r_barter':
      return { tdsRate: 0.10, gstRate: 0, section: 'Sec 194R Barter', isBarter: true };
    case 'exempt_sub30k':
      return { tdsRate: 0, gstRate: 0, section: 'Exempt (< ₹30k FY)', isBarter: false };
    case '194j_nogst':
    default:
      return { tdsRate: 0.10, gstRate: 0, section: 'Sec 194J (10% TDS)', isBarter: false };
  }
}

function getCreatorPulseInputs() {
  const g = (id, def) => {
    const el = document.getElementById(id);
    if (!el) return def;
    const v = parseFloat(el.value);
    return Number.isFinite(v) ? v : def;
  };
  const labelEl = document.getElementById('crpLabel');
  const taxEl = document.getElementById('crpTaxMode');
  return {
    label: (labelEl && labelEl.value.trim()) ? labelEl.value.trim() : 'Creator Campaign',
    fee: Math.max(0, g('crpFee', 12000)),
    samples: Math.max(0, g('crpSamples', 2)),
    aov: Math.max(1, g('crpAov', 1499)),
    grossMargin: Math.min(99, Math.max(1, g('crpGrossMargin', 62))),
    orders: Math.max(0, g('crpOrders', 38)),
    affiliatePct: Math.min(80, Math.max(0, g('crpAffiliatePct', 10))),
    discountPct: Math.min(80, Math.max(0, g('crpDiscountPct', 10))),
    whitelistSpend: Math.max(0, g('crpWhitelistSpend', 0)),
    usageFeePct: Math.min(200, Math.max(0, g('crpUsageFeePct', 0))),
    usageMonths: Math.min(12, Math.max(1, Math.round(g('crpUsageMonths', 3)))),
    taxMode: taxEl ? taxEl.value : '194j_nogst'
  };
}

function computeCreatorPulseMetrics() {
  const inp = getCreatorPulseInputs();
  const sampleShipping = inp.samples * 90;
  const grossSales = inp.orders * inp.aov;
  const netSales = grossSales * (1 - inp.discountPct / 100);
  const unitCogs = inp.aov * (1 - inp.grossMargin / 100);
  const totalCogs = inp.orders * unitCogs;
  const grossContrib = netSales - totalCogs;
  const affiliatePayout = netSales * (inp.affiliatePct / 100);
  const usageRightsFee = Math.round(inp.fee * (inp.usageFeePct / 100));
  const usageCostPerMonth = inp.usageMonths > 0 ? Math.round(usageRightsFee / inp.usageMonths) : usageRightsFee;
  const totalSpend = inp.fee + usageRightsFee + sampleShipping + affiliatePayout + inp.whitelistSpend;
  const netProfit = grossContrib - totalSpend;
  const effectiveCpa = inp.orders > 0 ? totalSpend / inp.orders : 0;
  const mer = totalSpend > 0 ? netSales / totalSpend : 0;

  const contribPerOrderAfterAff = (inp.aov * (1 - inp.discountPct / 100) * (1 - inp.affiliatePct / 100)) - unitCogs;
  const fixedSpend = inp.fee + usageRightsFee + sampleShipping + inp.whitelistSpend;
  const breakEvenOrders = contribPerOrderAfterAff > 0 ? Math.ceil(fixedSpend / contribPerOrderAfterAff) : 999999;
  const maxSafeFlatFee = Math.max(0, (inp.orders * contribPerOrderAfterAff) - usageRightsFee - sampleShipping - inp.whitelistSpend);
  const verdict = netProfit > 0 ? 'PROFITABLE CREATOR' : 'SWITCH TO AFFILIATE-ONLY';

  const taxInfo = getCreatorPulseTaxRates(inp.taxMode);
  const taxableCreatorFee = inp.fee + usageRightsFee;
  const creatorGst = taxableCreatorFee * taxInfo.gstRate;
  const creatorTds = taxableCreatorFee * taxInfo.tdsRate;
  const netBankPayout = taxInfo.isBarter
    ? 0
    : Math.max(0, taxableCreatorFee + creatorGst - creatorTds);
  const grossCashOutlay = taxableCreatorFee + creatorGst;

  return {
    ...inp,
    sampleShipping,
    grossSales,
    netSales,
    totalCogs,
    grossContrib,
    affiliatePayout,
    totalSpend,
    netProfit,
    effectiveCpa,
    mer,
    contribPerOrderAfterAff,
    breakEvenOrders,
    maxSafeFlatFee,
    verdict,
    taxSection: taxInfo.section,
    tdsRate: taxInfo.tdsRate,
    gstRate: taxInfo.gstRate,
    isBarter: taxInfo.isBarter,
    usageRightsFee,
    usageCostPerMonth,
    creatorGst,
    creatorTds,
    netBankPayout,
    grossCashOutlay
  };
}

function calcCreatorPulse() {
  if (!document.getElementById('crpFee')) return;
  const m = computeCreatorPulseMetrics();
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText('crpEffectiveCpa', m.orders > 0 ? crpFmtInr(m.effectiveCpa) + '/order' : '\u20b90/order');
  setText('crpTotalSpend', crpFmtInr(m.totalSpend));
  setText('crpNetProfit', crpFmtInr(m.netProfit));
  setText('crpMer', m.mer.toFixed(2) + '\u00d7');
  setText('crpNetSales', crpFmtInr(m.netSales));
  setText('crpAffAndShip', crpFmtInr(m.affiliatePayout) + ' aff \u00b7 ' + crpFmtInr(m.sampleShipping) + ' ship');
  setText('crpGrossContrib', crpFmtInr(m.grossContrib));

  const guardEl = document.getElementById('crpWhitelistingGuard');
  if (guardEl) {
    const isProfitable = m.netProfit > 0;
    guardEl.style.background = isProfitable ? '#ecfdf5' : '#fef2f2';
    guardEl.style.borderColor = isProfitable ? '#a7f3d0' : '#fecaca';
    guardEl.style.color = isProfitable ? '#065f46' : '#991b1b';
    const beStr = m.contribPerOrderAfterAff > 0 ? (m.breakEvenOrders + ' orders') : 'Unprofitable per order';
    const modeNote = m.whitelistSpend > 0
      ? 'Paid Whitelisting (' + crpFmtInr(m.whitelistSpend) + ' ads)'
      : 'Organic Reel / Seeding';
    guardEl.innerHTML =
      '<div style="width:100%;margin-bottom:4px;"><strong>Paid Whitelisting vs Raw Reel Break-Even Guard (' + escapeHtml(m.verdict) + '):</strong></div>' +
      '<span>' + escapeHtml(modeNote) + ' &middot; Break-Even: <strong>' + escapeHtml(beStr) + '</strong> &middot; Max Safe Flat Fee: <strong>' + escapeHtml(crpFmtInr(m.maxSafeFlatFee)) + '</strong></span>';
  }

  const taxGuardEl = document.getElementById('crpTdsGstGuard');
  if (taxGuardEl) {
    const itcNote = m.creatorGst > 0
      ? ' &middot; 18% GST ITC: <strong>' + escapeHtml(crpFmtInr(m.creatorGst)) + '</strong> (Total Outlay ' + escapeHtml(crpFmtInr(m.grossCashOutlay)) + ')'
      : '';
    const payoutLabel = m.isBarter
      ? 'Barter Perquisite (Cash Transfer: <strong>&#8377;0</strong>)'
      : 'Net Bank Transfer: <strong>' + escapeHtml(crpFmtInr(m.netBankPayout)) + '</strong>';
    const tdsNote = m.creatorTds > 0
      ? 'Challan 281 TDS (' + escapeHtml(Math.round(m.tdsRate * 100) + '%') + '): <strong>' + escapeHtml(crpFmtInr(m.creatorTds)) + '</strong>'
      : 'TDS Payable: <strong>&#8377;0</strong>';
    taxGuardEl.innerHTML =
      '<div style="width:100%;margin-bottom:4px;"><strong>Creator Payout, TDS &amp; GST Guard (' + escapeHtml(m.taxSection) + '):</strong></div>' +
      '<span>' + payoutLabel + ' &middot; ' + tdsNote + itcNote + '</span>';
  }

  const usageEl = document.getElementById('crpUsageRightsGuard');
  if (usageEl) {
    if (m.usageRightsFee <= 0) {
      usageEl.style.background = '#f8fafc';
      usageEl.style.borderColor = '#cbd5e1';
      usageEl.style.color = '#334155';
      usageEl.innerHTML = '<strong>Usage Rights &amp; Whitelisting License Guard (ORGANIC ONLY):</strong> 0% paid usage license entered. Before running Meta Partnership Ads, cap 90-day usage rights at <strong>&le; 30% (' + escapeHtml(crpFmtInr(Math.round(m.fee * 0.3))) + ')</strong>.';
    } else {
      const paidTotal = m.whitelistSpend + m.usageRightsFee;
      const paidRoas = paidTotal > 0 ? (m.netSales / paidTotal) : 0;
      const isSafe = m.netProfit > 0;
      usageEl.style.background = isSafe ? '#f5f3ff' : '#fef2f2';
      usageEl.style.borderColor = isSafe ? '#ddd6fe' : '#fecaca';
      usageEl.style.color = isSafe ? '#4c1d95' : '#991b1b';
      usageEl.innerHTML = '<strong>Usage Rights &amp; Whitelisting License Guard (' + escapeHtml(String(m.usageFeePct)) + '% / ' + escapeHtml(String(m.usageMonths)) + ' MO):</strong> License adds <strong>' +
        escapeHtml(crpFmtInr(m.usageRightsFee)) + '</strong> (' + escapeHtml(crpFmtInr(m.usageCostPerMonth)) + '/mo) to creator payout &mdash; All-in Paid Ad + License ROAS: <strong>' +
        escapeHtml(paidRoas.toFixed(2)) + '&times;</strong> &middot; Net Profit: <strong>' + escapeHtml(crpFmtInr(m.netProfit)) + '</strong>.';
    }
  }
}

function applyCreatorPulsePreset(presetKey, btnEl) {
  const presets = {
    micro_reel_10: {
      label: 'Micro Reel + 10% Code (₹12k)',
      fee: 12000, samples: 2, aov: 1499, grossMargin: 62, orders: 38, affiliatePct: 10, discountPct: 10, whitelistSpend: 0, usageFeePct: 0, usageMonths: 3, taxMode: '194j_nogst'
    },
    barter_ugc_20: {
      label: '20x Barter UGC Seeding (₹450 COGS)',
      fee: 9000, samples: 20, aov: 1299, grossMargin: 65, orders: 28, affiliatePct: 10, discountPct: 10, whitelistSpend: 0, usageFeePct: 0, usageMonths: 3, taxMode: '194r_barter'
    },
    macro_whitelist_65k: {
      label: 'Macro Creator + Whitelisting (₹65k)',
      fee: 65000, samples: 3, aov: 1799, grossMargin: 64, orders: 140, affiliatePct: 8, discountPct: 10, whitelistSpend: 45000, usageFeePct: 30, usageMonths: 3, taxMode: '194j_18gst'
    }
  };
  const p = presets[presetKey];
  if (!p) return;
  const map = {
    crpLabel: p.label,
    crpFee: p.fee,
    crpSamples: p.samples,
    crpAov: p.aov,
    crpGrossMargin: p.grossMargin,
    crpOrders: p.orders,
    crpAffiliatePct: p.affiliatePct,
    crpDiscountPct: p.discountPct,
    crpWhitelistSpend: p.whitelistSpend,
    crpUsageFeePct: p.usageFeePct !== undefined ? p.usageFeePct : 0,
    crpUsageMonths: p.usageMonths !== undefined ? p.usageMonths : 3,
    crpTaxMode: p.taxMode
  };
  Object.keys(map).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = map[id];
  });
  document.querySelectorAll('.crp-preset-btn').forEach((b) => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  calcCreatorPulse();
}

function getSavedCreatorPulseCampaigns() {
  try {
    const raw = localStorage.getItem(CRP_SAVED_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function setSavedCreatorPulseCampaigns(list) {
  try {
    localStorage.setItem(CRP_SAVED_KEY, JSON.stringify(list.slice(0, 6)));
  } catch (e) {}
}

function renderSavedCreatorPulseBar() {
  const container = document.getElementById('crpSavedList');
  const clearBtn = document.getElementById('crpClearSavedBtn');
  if (!container) return;
  const list = getSavedCreatorPulseCampaigns();
  if (clearBtn) clearBtn.style.display = list.length ? 'inline-flex' : 'none';
  if (!list.length) {
    container.innerHTML = '<span class="muted" style="font-size:0.76rem;">No saved campaigns yet. Click "+ Save Campaign" to compare creators.</span>';
    return;
  }
  container.innerHTML = list.map((item, idx) => {
    const merStr = Number(item.mer || 0).toFixed(2) + 'x';
    return '<span class="bf-saved-chip" style="display:inline-flex;align-items:center;gap:4px;">' +
      '<button type="button" class="chip" style="padding:4px 10px;font-size:0.76rem;" onclick="loadCreatorPulseCampaign(' + idx + ')">' +
      escapeHtml(item.label || 'Campaign') + ' (' + escapeHtml(merStr) + ')</button>' +
      '<button type="button" class="chip" aria-label="Delete saved campaign" style="padding:4px 7px;font-size:0.74rem;" onclick="deleteCreatorPulseCampaign(' + idx + ')">&times;</button>' +
      '</span>';
  }).join('');
}

function saveCreatorPulseCampaign() {
  const m = computeCreatorPulseMetrics();
  const list = getSavedCreatorPulseCampaigns();
  const entry = {
    label: m.label,
    fee: m.fee,
    samples: m.samples,
    aov: m.aov,
    grossMargin: m.grossMargin,
    orders: m.orders,
    affiliatePct: m.affiliatePct,
    discountPct: m.discountPct,
    whitelistSpend: m.whitelistSpend,
    taxMode: m.taxMode,
    mer: m.mer
  };
  const next = [entry, ...list.filter((x) => x.label !== entry.label)].slice(0, 6);
  setSavedCreatorPulseCampaigns(next);
  renderSavedCreatorPulseBar();
}

function loadCreatorPulseCampaign(idx) {
  const list = getSavedCreatorPulseCampaigns();
  const c = list[idx];
  if (!c) return;
  const map = {
    crpLabel: c.label || 'Creator Campaign',
    crpFee: c.fee ?? 12000,
    crpSamples: c.samples ?? 2,
    crpAov: c.aov ?? 1499,
    crpGrossMargin: c.grossMargin ?? 62,
    crpOrders: c.orders ?? 38,
    crpAffiliatePct: c.affiliatePct ?? 10,
    crpDiscountPct: c.discountPct ?? 10,
    crpWhitelistSpend: c.whitelistSpend ?? 0,
    crpTaxMode: c.taxMode || '194j_nogst'
  };
  Object.keys(map).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = map[id];
  });
  calcCreatorPulse();
}

function deleteCreatorPulseCampaign(idx) {
  const list = getSavedCreatorPulseCampaigns();
  list.splice(idx, 1);
  setSavedCreatorPulseCampaigns(list);
  renderSavedCreatorPulseBar();
}

function clearCreatorPulseSaved() {
  setSavedCreatorPulseCampaigns([]);
  renderSavedCreatorPulseBar();
}

function exportCreatorPulseCsv() {
  const m = computeCreatorPulseMetrics();
  const saved = getSavedCreatorPulseCampaigns();
  const rows = saved.length ? saved : [m];
  const headers = [
    'Campaign Label', 'Creator Fee/Barter (INR)', 'Tax Mode', 'TDS Payable (INR)', '18% GST (INR)', 'Net Bank Transfer (INR)',
    'Sample Shipments', 'AOV (INR)', 'Gross Margin (%)', 'Orders', 'Affiliate (%)', 'Promo Discount (%)',
    'Whitelisting Spend (INR)', 'Total Campaign Spend (INR)', 'Effective CPA (INR)', 'Net Contribution Profit (INR)', 'Campaign MER (x)'
  ];
  const csvEscape = (v) => '"' + String(v).replace(/"/g, '""') + '"';
  const lines = [headers.map(csvEscape).join(',')];
  rows.forEach((r) => {
    const fee = Number(r.fee) || 0;
    const smp = Number(r.samples) || 0;
    const aov = Number(r.aov) || 0;
    const gm = Number(r.grossMargin) || 0;
    const ord = Number(r.orders) || 0;
    const aff = Number(r.affiliatePct) || 0;
    const disc = Number(r.discountPct) || 0;
    const wl = Number(r.whitelistSpend) || 0;
    const taxInfo = getCreatorPulseTaxRates(r.taxMode || '194j_nogst');
    const tds = fee * taxInfo.tdsRate;
    const gst = fee * taxInfo.gstRate;
    const netBank = taxInfo.isBarter ? 0 : Math.max(0, fee + gst - tds);
    const netS = ord * aov * (1 - disc / 100);
    const cogs = ord * aov * (1 - gm / 100);
    const affPay = netS * (aff / 100);
    const totSpend = fee + smp * 90 + affPay + wl;
    const netP = (netS - cogs) - totSpend;
    const cpa = ord > 0 ? totSpend / ord : 0;
    const mer = totSpend > 0 ? netS / totSpend : 0;
    lines.push([
      r.label || 'Creator Campaign', fee, taxInfo.section, Math.round(tds), Math.round(gst), Math.round(netBank),
      smp, aov, gm, ord, aff, disc, wl,
      Math.round(totSpend), Math.round(cpa), Math.round(netP), mer.toFixed(2)
    ].map(csvEscape).join(','));
  });
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kitedesk-creatorpulse-campaigns.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function buildCreatorPulseBriefText(m) {
  return [
    'Influencer & UGC ROI Brief — ' + m.label + ' (CreatorPulse by KiteDesk)',
    'Fee/Barter: ' + crpFmtInr(m.fee) + ' (' + m.taxSection + ') | Net Bank Transfer: ' + crpFmtInr(m.netBankPayout) + ' | TDS: ' + crpFmtInr(m.creatorTds) + (m.creatorGst > 0 ? ' | GST ITC: ' + crpFmtInr(m.creatorGst) : ''),
    'Samples: ' + Math.round(m.samples) + ' (' + crpFmtInr(m.sampleShipping) + ' ship) | Usage License: ' + crpFmtInr(m.usageRightsFee) + ' (' + m.usageFeePct + '% / ' + m.usageMonths + 'mo) | Whitelisting: ' + crpFmtInr(m.whitelistSpend),
    'Orders: ' + Math.round(m.orders) + ' @ ' + crpFmtInr(m.aov) + ' AOV | ' + m.discountPct.toFixed(1) + '% Promo | ' + m.affiliatePct.toFixed(1) + '% Affiliate',
    'Total Spend: ' + crpFmtInr(m.totalSpend) + ' | Effective CPA: ' + crpFmtInr(m.effectiveCpa) + '/order | MER: ' + m.mer.toFixed(2) + 'x',
    'Net Contribution Profit: ' + crpFmtInr(m.netProfit) + ' | Max Safe Flat Fee: ' + crpFmtInr(m.maxSafeFlatFee) + ' (' + m.verdict + ')',
    'Run live: https://srivastavt37-sys.github.io/kitedesk-web/creatorpulse.html'
  ].join('\n');
}

function copyCreatorPulseBrief(btn) {
  const m = computeCreatorPulseMetrics();
  copyWithFallback(buildCreatorPulseBriefText(m), btn);
}

function openCreatorPulseWhatsAppBrief() {
  const m = computeCreatorPulseMetrics();
  const url = 'https://wa.me/?text=' + encodeURIComponent(buildCreatorPulseBriefText(m));
  window.open(url, '_blank', 'noopener,noreferrer');
}


/* =========================================================
   17. MarketPulse — Marketplace Commission & Settlement Lab
   ========================================================= */
const MARKETPULSE_PRESETS = {
  amazon_apparel: {
    label: "Amazon.in (₹999 Apparel)",
    channel: "amazon",
    price: 999,
    gstSlab: 12,
    cogs: 310,
    referralPct: 16,
    closingFee: 45,
    shipFee: 68,
    returnPct: 14,
    reverseFee: 85,
    adSpend: 65,
    storageFee: 8
  },
  flipkart_skincare: {
    label: "Flipkart (₹799 Skincare)",
    channel: "flipkart",
    price: 799,
    gstSlab: 18,
    cogs: 210,
    referralPct: 14,
    closingFee: 40,
    shipFee: 62,
    returnPct: 10,
    reverseFee: 78,
    adSpend: 55,
    storageFee: 10
  },
  meesho_home: {
    label: "Meesho (₹499 Home)",
    channel: "meesho",
    price: 499,
    gstSlab: 12,
    cogs: 165,
    referralPct: 0,
    closingFee: 0,
    shipFee: 72,
    returnPct: 18,
    reverseFee: 90,
    adSpend: 25,
    storageFee: 0
  },
  qcom_snack: {
    label: "Quick Commerce (₹599 Snack)",
    channel: "qcom",
    price: 599,
    gstSlab: 12,
    cogs: 195,
    referralPct: 26,
    closingFee: 25,
    shipFee: 30,
    returnPct: 2,
    reverseFee: 40,
    adSpend: 45,
    storageFee: 22
  },
  d2c_shopify: {
    label: "Own D2C (₹999 Shopify)",
    channel: "d2c",
    price: 999,
    gstSlab: 12,
    cogs: 310,
    referralPct: 2,
    closingFee: 0,
    shipFee: 75,
    returnPct: 8,
    reverseFee: 75,
    adSpend: 180,
    storageFee: 0
  }
};

function mpFmtInr(v) {
  const n = Number.isFinite(v) ? v : 0;
  const sign = n < 0 ? "-" : "";
  return sign + "₹" + Math.abs(Math.round(n)).toLocaleString("en-IN");
}

function mpComputeChannel(price, gstSlab, cogs, channel, referralPct, closingFee, shipFee, returnPct, reverseFee, adSpend, dealDiscountPct = 0, reserveHoldPct = 0, storageFee = 0, itcClaim = true) {
  const mrp = Math.max(1, Number(price) || 0);
  const discPct = Math.min(80, Math.max(0, Number(dealDiscountPct) || 0));
  const safePrice = Math.max(1, mrp * (1 - discPct / 100));
  const safeGst = Math.max(0, Number(gstSlab) || 0);
  const taxableVal = safePrice / (1 + safeGst / 100);
  const outputGst = safePrice - taxableVal;

  const refFee = safePrice * (Math.max(0, Number(referralPct) || 0) / 100);
  const fixedFee = Math.max(0, Number(closingFee) || 0);
  const fwdShip = Math.max(0, Number(shipFee) || 0);
  const storFee = Math.max(0, Number(storageFee) || 0);
  const baseFees = refFee + fixedFee + fwdShip + storFee;
  const feeGst = baseFees * 0.18;

  const isMarketplace = channel !== "d2c";
  const gstTcs = isMarketplace ? taxableVal * 0.005 : 0;
  const tds194o = isMarketplace ? taxableVal * 0.001 : 0;

  const bankSettlement = safePrice - baseFees - feeGst - gstTcs - tds194o;
  const holdPct = isMarketplace ? Math.min(60, Math.max(0, Number(reserveHoldPct) || 0)) : 0;
  const reserveLocked = Math.max(0, bankSettlement * (holdPct / 100));
  const immediateCash = bankSettlement - reserveLocked;

  const rRate = Math.min(90, Math.max(0, Number(returnPct) || 0)) / 100;
  const revFee = Math.max(0, Number(reverseFee) || 0);
  const returnDrag = rRate > 0 ? (rRate / Math.max(0.1, 1 - rRate)) * (fwdShip + revFee) : 0;

  const ads = Math.max(0, Number(adSpend) || 0);
  const cogsVal = Math.max(0, Number(cogs) || 0);

  const sunkFeeGst = itcClaim ? 0 : feeGst;
  const netProfit = taxableVal - cogsVal - baseFees - sunkFeeGst - returnDrag - ads;
  const netMarginPct = (netProfit / safePrice) * 100;
  const totalFeeLoad = baseFees + feeGst;

  const feeMult = itcClaim ? 1 : 1.18;
  const varCostRatio = ((Math.max(0, Number(referralPct) || 0) / 100) * feeMult) + (safeGst / (100 + safeGst));
  const fixedCosts = cogsVal + ((fixedFee + fwdShip + storFee) * feeMult) + returnDrag + ads;
  const denom = Math.max(0.05, 1 - varCostRatio);
  const breakEvenPrice = fixedCosts / denom;

  return {
    mrp,
    price: safePrice,
    discPct,
    taxableVal,
    outputGst,
    refFee,
    fixedFee,
    fwdShip,
    storFee,
    baseFees,
    feeGst,
    sunkFeeGst,
    itcClaim,
    gstTcs,
    tds194o,
    bankSettlement,
    reserveLocked,
    immediateCash,
    holdPct,
    settlementPct: (bankSettlement / safePrice) * 100,
    returnDrag,
    ads,
    cogsVal,
    netProfit,
    netMarginPct,
    totalFeeLoad,
    feeLoadPct: (totalFeeLoad / safePrice) * 100,
    breakEvenPrice
  };
}

function getMarketPulseInputs() {
  return {
    label: (document.getElementById("mpLabel")?.value || "Marketplace SKU").trim(),
    channel: document.getElementById("mpChannel")?.value || "amazon",
    price: parseFloat(document.getElementById("mpPrice")?.value) || 0,
    gstSlab: parseFloat(document.getElementById("mpGstSlab")?.value) || 0,
    cogs: parseFloat(document.getElementById("mpCogs")?.value) || 0,
    referralPct: parseFloat(document.getElementById("mpReferralPct")?.value) || 0,
    closingFee: parseFloat(document.getElementById("mpClosingFee")?.value) || 0,
    shipFee: parseFloat(document.getElementById("mpShipFee")?.value) || 0,
    returnPct: parseFloat(document.getElementById("mpReturnPct")?.value) || 0,
    reverseFee: parseFloat(document.getElementById("mpReverseFee")?.value) || 0,
    adSpend: parseFloat(document.getElementById("mpAdSpend")?.value) || 0,
    dealDiscountPct: parseFloat(document.getElementById("mpDealDiscountPct")?.value) || 0,
    reserveHoldPct: parseFloat(document.getElementById("mpReserveHoldPct")?.value) || 0,
    storageFee: parseFloat(document.getElementById("mpStorageFee")?.value) || 0,
    itcClaim: (document.getElementById("mpItcMode")?.value || "regular") === "regular"
  };
}

function calcMarketPulse() {
  const inp = getMarketPulseInputs();
  const m = mpComputeChannel(
    inp.price, inp.gstSlab, inp.cogs, inp.channel,
    inp.referralPct, inp.closingFee, inp.shipFee,
    inp.returnPct, inp.reverseFee, inp.adSpend,
    inp.dealDiscountPct, inp.reserveHoldPct, inp.storageFee, inp.itcClaim
  );

  const setTxt = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };
  setTxt("mpNetSettlement", mpFmtInr(m.bankSettlement));
  setTxt("mpSettlementPct", m.holdPct > 0 ? `${mpFmtInr(m.immediateCash)} cash now (${m.holdPct}% reserve)` : `${m.settlementPct.toFixed(1)}% of net price`);
  setTxt("mpNetProfit", mpFmtInr(m.netProfit));
  setTxt("mpNetMargin", m.netMarginPct.toFixed(1) + "% net margin");
  setTxt("mpTotalFeeLoad", mpFmtInr(m.totalFeeLoad));
  setTxt("mpFeePctSub", m.feeLoadPct.toFixed(1) + "% of net price");
  setTxt("mpReturnDrag", mpFmtInr(m.returnDrag));
  setTxt("mpBreakEvenPrice", "Break-even: " + mpFmtInr(m.breakEvenPrice));

  const box = document.getElementById("mpBreakdownBox");
  if (box) {
    box.innerHTML = [
      `<div><span>Effective Selling Price${m.discPct > 0 ? ` (After ${escapeHtml(String(m.discPct))}% Deal)` : ""}</span><strong class="mono-text">${escapeHtml(mpFmtInr(m.price))}</strong></div>`,
      `<div><span>Taxable Revenue (Excl. ${escapeHtml(String(inp.gstSlab))}% GST)</span><strong class="mono-text">${escapeHtml(mpFmtInr(m.taxableVal))}</strong></div>`,
      `<div><span>Output GST Payable</span><strong class="mono-text">${escapeHtml(mpFmtInr(m.outputGst))}</strong></div>`,
      `<div><span>Referral + Closing + Ship${m.storFee > 0 ? ` + Storage (${escapeHtml(mpFmtInr(m.storFee))})` : ""}</span><strong class="mono-text">${escapeHtml(mpFmtInr(m.baseFees))}</strong></div>`,
      `<div><span>18% GST on Platform Fees (${m.itcClaim ? "ITC Eligible" : "Sunk Cost — Non-ITC"})</span><strong class="mono-text">${escapeHtml(mpFmtInr(m.feeGst))}</strong></div>`,
      `<div><span>0.5% GST TCS + 0.1% Sec 194-O TDS</span><strong class="mono-text">${escapeHtml(mpFmtInr(m.gstTcs + m.tds194o))}</strong></div>`,
      m.holdPct > 0 ? `<div><span>Reserve Holdback (${escapeHtml(String(m.holdPct))}% Locked 14–21d)</span><strong class="mono-text">${escapeHtml(mpFmtInr(m.reserveLocked))}</strong></div>` : "",
      `<div><span>COGS + Ads + Return Drag</span><strong class="mono-text">${escapeHtml(mpFmtInr(m.cogsVal + m.ads + m.returnDrag))}</strong></div>`
    ].filter(Boolean).join("");
  }

  const verdictEl = document.getElementById("mpVerdictBox");
  if (verdictEl) {
    const cls = m.netProfit >= 80 ? "ok" : (m.netProfit > 0 ? "warn" : "danger");
    const msg = m.netProfit >= 80
      ? `Healthy Unit Economics: ${mpFmtInr(m.netProfit)} net profit (${m.netMarginPct.toFixed(1)}%) after GST, fees, return drag, and ads.`
      : m.netProfit > 0
        ? `Thin Margin Alert: Only ${mpFmtInr(m.netProfit)} (${m.netMarginPct.toFixed(1)}%) left per order. Raise price above ${mpFmtInr(m.breakEvenPrice * 1.15)} or trim deal/ACoS.`
        : `Loss-Making SKU: Losing ${mpFmtInr(Math.abs(m.netProfit))} per delivered order. Minimum break-even net price is ${mpFmtInr(m.breakEvenPrice)}.`;
    const holdPill = m.holdPct > 0
      ? `<div class="bf-guard-pill warn">Reserve Holdback Guard: ${mpFmtInr(m.reserveLocked)}/order (${m.holdPct}%) is held back in marketplace reserve; immediate cash payout is ${mpFmtInr(m.immediateCash)}/order.</div>`
      : "";
    const itcPill = m.feeGst > 0
      ? `<div class="bf-guard-pill ${m.itcClaim ? "ok" : "warn"}">${m.itcClaim ? `ITC Shield: ${mpFmtInr(m.feeGst)}/order (18% GST on fees) is recoverable against Output GST—${mpFmtInr(m.feeGst * 500)}/mo across 500 orders.` : `Non-ITC Sunk Drag: Without GST ITC, ${mpFmtInr(m.feeGst)}/order (18% fee GST) comes straight out of profit—${mpFmtInr(m.feeGst * 500)}/mo across 500 orders.`}</div>`
      : "";
    verdictEl.innerHTML = `<div class="bf-guard-pill ${cls}">${escapeHtml(msg)}</div>${holdPill}${itcPill}`;
  }

  const cmpBody = document.getElementById("mpCompareBody");
  if (cmpBody) {
    const benchmarks = [
      { name: "Amazon.in", ch: "amazon", ref: 16, fix: 45, ship: 68, ret: 14, rev: 85, ads: inp.adSpend },
      { name: "Flipkart", ch: "flipkart", ref: 14, fix: 40, ship: 62, ret: 12, rev: 78, ads: inp.adSpend },
      { name: "Meesho (0% Comm)", ch: "meesho", ref: 0, fix: 0, ship: 72, ret: 18, rev: 90, ads: inp.adSpend },
      { name: "Quick Commerce", ch: "qcom", ref: 26, fix: 25, ship: 30, ret: 2, rev: 40, ads: inp.adSpend },
      { name: "Own D2C Site", ch: "d2c", ref: 2, fix: 0, ship: 75, ret: 8, rev: 75, ads: inp.adSpend }
    ];
    cmpBody.innerHTML = benchmarks.map(b => {
      const bm = mpComputeChannel(inp.price, inp.gstSlab, inp.cogs, b.ch, b.ref, b.fix, b.ship, b.ret, b.rev, b.ads, inp.dealDiscountPct, inp.reserveHoldPct);
      const isCur = b.ch === inp.channel;
      return `<tr${isCur ? ' class="row-highlight"' : ""}>
        <td><strong>${escapeHtml(b.name)}</strong>${isCur ? ' <span class="mini-badge">Selected</span>' : ""}</td>
        <td class="mono-text">${escapeHtml(mpFmtInr(bm.baseFees))}</td>
        <td class="mono-text">${escapeHtml(mpFmtInr(bm.feeGst))}</td>
        <td class="mono-text">${escapeHtml(mpFmtInr(bm.gstTcs + bm.tds194o))}</td>
        <td class="mono-text">${escapeHtml(mpFmtInr(bm.bankSettlement))}</td>
        <td class="mono-text"><strong>${escapeHtml(mpFmtInr(bm.netProfit))}</strong> (${bm.netMarginPct.toFixed(1)}%)</td>
      </tr>`;
    }).join("");
  }
}

function applyMarketPulsePreset(key, btn) {
  const p = MARKETPULSE_PRESETS[key];
  if (!p) return;
  document.querySelectorAll(".mp-preset-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = String(v); };
  setVal("mpLabel", p.label);
  setVal("mpChannel", p.channel);
  setVal("mpPrice", p.price);
  setVal("mpGstSlab", p.gstSlab);
  setVal("mpCogs", p.cogs);
  setVal("mpReferralPct", p.referralPct);
  setVal("mpClosingFee", p.closingFee);
  setVal("mpShipFee", p.shipFee);
  setVal("mpReturnPct", p.returnPct);
  setVal("mpReverseFee", p.reverseFee);
  setVal("mpAdSpend", p.adSpend);
  setVal("mpDealDiscountPct", p.dealDiscountPct || 0);
  setVal("mpReserveHoldPct", p.reserveHoldPct || 0);
  setVal("mpStorageFee", p.storageFee || 0);
  calcMarketPulse();
}

function getMarketPulseSaved() {
  try {
    return JSON.parse(localStorage.getItem("kitedesk_marketpulse_v1") || "[]");
  } catch (e) {
    return [];
  }
}

function renderSavedMarketPulseBar() {
  const listEl = document.getElementById("mpSavedList");
  const clearBtn = document.getElementById("mpClearSavedBtn");
  if (!listEl) return;
  const saved = getMarketPulseSaved();
  if (clearBtn) clearBtn.style.display = saved.length ? "inline-flex" : "none";
  if (!saved.length) {
    listEl.innerHTML = '<span class="muted" style="font-size:12px;">No saved SKUs yet.</span>';
    return;
  }
  listEl.innerHTML = saved.map((s, idx) =>
    `<button type="button" class="chip" onclick="loadMarketPulseScenario(${idx})">${escapeHtml(s.label || "SKU")} (${escapeHtml(mpFmtInr(s.price))})</button>`
  ).join("");
}

function saveMarketPulseScenario() {
  const inp = getMarketPulseInputs();
  const saved = getMarketPulseSaved().filter(s => s.label !== inp.label);
  saved.unshift(inp);
  localStorage.setItem("kitedesk_marketpulse_v1", JSON.stringify(saved.slice(0, 6)));
  renderSavedMarketPulseBar();
}

function loadMarketPulseScenario(idx) {
  const saved = getMarketPulseSaved();
  const s = saved[idx];
  if (!s) return;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = String(v); };
  setVal("mpLabel", s.label);
  setVal("mpChannel", s.channel);
  setVal("mpPrice", s.price);
  setVal("mpGstSlab", s.gstSlab);
  setVal("mpCogs", s.cogs);
  setVal("mpReferralPct", s.referralPct);
  setVal("mpClosingFee", s.closingFee);
  setVal("mpShipFee", s.shipFee);
  setVal("mpReturnPct", s.returnPct);
  setVal("mpReverseFee", s.reverseFee);
  setVal("mpAdSpend", s.adSpend);
  setVal("mpDealDiscountPct", s.dealDiscountPct || 0);
  setVal("mpReserveHoldPct", s.reserveHoldPct || 0);
  calcMarketPulse();
}

function clearMarketPulseSaved() {
  localStorage.removeItem("kitedesk_marketpulse_v1");
  renderSavedMarketPulseBar();
}

function buildMarketPulseBriefText() {
  const inp = getMarketPulseInputs();
  const m = mpComputeChannel(
    inp.price, inp.gstSlab, inp.cogs, inp.channel,
    inp.referralPct, inp.closingFee, inp.shipFee,
    inp.returnPct, inp.reverseFee, inp.adSpend,
    inp.dealDiscountPct, inp.reserveHoldPct
  );
  return [
    `Marketplace Settlement Brief — ${inp.label} (MarketPulse by KiteDesk)`,
    `Net Price: ${mpFmtInr(m.price)}${m.discPct > 0 ? ` (${m.discPct}% Deal off ${mpFmtInr(m.mrp)})` : ""} | COGS: ${mpFmtInr(m.cogsVal)} | Ads: ${mpFmtInr(m.ads)}`,
    `Fees (Ref + Fixed + Ship): ${mpFmtInr(m.baseFees)} + 18% GST ${mpFmtInr(m.feeGst)} | TCS+194O: ${mpFmtInr(m.gstTcs + m.tds194o)}`,
    `Net Bank Settlement: ${mpFmtInr(m.bankSettlement)}${m.holdPct > 0 ? ` (${mpFmtInr(m.immediateCash)} immediate, ${mpFmtInr(m.reserveLocked)} held)` : ""}`,
    `Blended Return Drag: ${mpFmtInr(m.returnDrag)} | True Net Profit: ${mpFmtInr(m.netProfit)} (${m.netMarginPct.toFixed(1)}%)`,
    `Run live: https://srivastavt37-sys.github.io/kitedesk-web/marketpulse.html`
  ].join("\n");
}

function copyMarketPulseBrief(btn) {
  copyWithFallback(buildMarketPulseBriefText(), btn);
}

function openMarketPulseWhatsAppBrief() {
  const url = "https://wa.me/?text=" + encodeURIComponent(buildMarketPulseBriefText());
  window.open(url, "_blank", "noopener,noreferrer");
}

function exportMarketPulseCsv() {
  const saved = getMarketPulseSaved();
  const rows = saved.length ? saved : [getMarketPulseInputs()];
  const headers = ["Label", "Channel", "MRP", "Deal%", "GST%", "COGS", "Referral%", "ClosingFee", "ForwardShip", "Return%", "ReverseFee", "Ads", "Reserve%", "BankSettlement", "ImmediateCash", "TrueNetProfit", "NetMargin%"];
  const lines = [headers.join(",")];
  rows.forEach(r => {
    const m = mpComputeChannel(r.price, r.gstSlab, r.cogs, r.channel, r.referralPct, r.closingFee, r.shipFee, r.returnPct, r.reverseFee, r.adSpend, r.dealDiscountPct || 0, r.reserveHoldPct || 0);
    lines.push([
      r.label, r.channel, r.price, r.dealDiscountPct || 0, r.gstSlab, r.cogs, r.referralPct, r.closingFee, r.shipFee, r.returnPct, r.reverseFee, r.adSpend, r.reserveHoldPct || 0,
      Math.round(m.bankSettlement), Math.round(m.immediateCash), Math.round(m.netProfit), m.netMarginPct.toFixed(1)
    ].map(csvEscape).join(","));
  });
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "kitedesk-marketpulse-settlement.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}


function calcTapPingCodSwitch() {
  const ordEl = document.getElementById('tpCodOrders');
  const rtoEl = document.getElementById('tpCodRtoPct');
  const swEl = document.getElementById('tpCodSwitchPct');
  const incEl = document.getElementById('tpCodIncentiveInr');
  if (!ordEl) return;

  const orders = Math.max(1, parseFloat(ordEl.value) || 0);
  const rtoPct = Math.min(80, Math.max(0, parseFloat(rtoEl?.value) || 0));
  const switchPct = Math.min(80, Math.max(0, parseFloat(swEl?.value) || 0));
  const incentive = Math.max(0, parseFloat(incEl?.value) || 0);

  // Meta utility/marketing confirmation message incl. 18% GST (~₹0.14 utility + ₹0.92 fallback -> ₹0.9204 blended)
  const msgCost = Math.round(orders * 0.9204);
  const switchedOrders = Math.round(orders * (switchPct / 100));
  // Avoided RTOs among switched orders + ₹38 COD collection fee saved on all switched orders
  const avoidedRtos = switchedOrders * (rtoPct / 100);
  const rtoFreightSaved = Math.round(avoidedRtos * 145);
  const codFeeSaved = Math.round(switchedOrders * 38);
  const incentiveCost = Math.round(switchedOrders * incentive);
  const netSaved = (rtoFreightSaved + codFeeSaved) - incentiveCost - msgCost;

  const fmt = (n) => Math.abs(Math.round(n)).toLocaleString('en-IN');
  const swOut = document.getElementById('tpCodSwitchedOut');
  if (swOut) swOut.textContent = `${switchedOrders} orders`;
  const rtoOut = document.getElementById('tpCodRtoSavedOut');
  if (rtoOut) rtoOut.textContent = `₹${fmt(rtoFreightSaved + codFeeSaved)}`;
  const netOut = document.getElementById('tpCodNetSavedOut');
  if (netOut) {
    netOut.textContent = `${netSaved >= 0 ? '+' : '-'}₹${fmt(netSaved)}`;
    netOut.style.color = netSaved >= 0 ? '#15803d' : '#b91c1c';
  }
  const badge = document.getElementById('tpCodSwitchBadge');
  if (badge) {
    badge.textContent = netSaved >= 0 ? 'Net Positive' : 'Incentive Too High';
    badge.style.background = netSaved >= 0 ? '#dcfce7' : '#fee2e2';
    badge.style.color = netSaved >= 0 ? '#166534' : '#991b1b';
  }
  const note = document.getElementById('tpCodSwitchNote');
  if (note) {
    const breakEvenInc = Math.round((rtoPct / 100) * 145 + 38);
    note.textContent = `Avoids ~${avoidedRtos.toFixed(1)} RTOs (₹145/RTO) + ₹${fmt(codFeeSaved)} COD fees minus ₹${fmt(incentiveCost)} incentives & ₹${fmt(msgCost)} WhatsApp cost. Max safe UPI incentive: ₹${breakEvenInc}/order.`;
  }
}
window.calcTapPingCodSwitch = calcTapPingCodSwitch;

function copyTapPingCodSwitchBrief(btn) {
  const inc = Math.max(0, parseFloat(document.getElementById('tpCodIncentiveInr')?.value) || 50);
  const msg = `Hi! Your COD order is confirmed. Pay via UPI right now to get an instant ₹${Math.round(inc)} discount + priority same-day dispatch. Reply YES for your UPI payment link!`;
  copyWithFallback(msg, btn);
}
window.copyTapPingCodSwitchBrief = copyTapPingCodSwitchBrief;


/* ================= BUNDLEPULSE (18TH SUB-BRAND: D2C COMBO & CGST SEC 8 MARGIN) ================= */
const BP_SAVED_KEY = 'kitedesk_bundlepulse_saved_v1';
const BP_PRESETS = {
  skincare_3step: {
    label: 'Skincare 3-Step (₹1,199)',
    comboPrice: 1199,
    supplyMode: 'mixed_single_sku',
    packCost: 32,
    ship500: 68,
    shipExtra500: 34,
    feePct: 2.5,
    mrpA: 349, cogsA: 95, gstA: 18, wtA: 180,
    mrpB: 599, cogsB: 155, gstB: 18, wtB: 120,
    mrpC: 249, cogsC: 60, gstC: 18, wtC: 80
  },
  coffee_mug_box: {
    label: 'Coffee + Mug Box (₹899)',
    comboPrice: 899,
    supplyMode: 'mixed_single_sku',
    packCost: 48,
    ship500: 68,
    shipExtra500: 34,
    feePct: 2.5,
    mrpA: 549, cogsA: 195, gstA: 5, wtA: 280,
    mrpB: 449, cogsB: 135, gstB: 18, wtB: 380,
    mrpC: 0, cogsC: 0, gstC: 0, wtC: 0
  },
  kurta_dupatta: {
    label: 'Kurta + Dupatta (₹1,899)',
    comboPrice: 1899,
    supplyMode: 'mixed_single_sku',
    packCost: 36,
    ship500: 72,
    shipExtra500: 36,
    feePct: 2.8,
    mrpA: 1499, cogsA: 520, gstA: 12, wtA: 350,
    mrpB: 599, cogsB: 185, gstB: 5, wtB: 180,
    mrpC: 0, cogsC: 0, gstC: 0, wtC: 0
  },
  b2g1_serum: {
    label: 'Buy 2 Get 1 Serum (₹1,198)',
    comboPrice: 1198,
    supplyMode: 'separate_line_items',
    packCost: 30,
    ship500: 68,
    shipExtra500: 34,
    feePct: 2.5,
    mrpA: 599, cogsA: 145, gstA: 18, wtA: 120,
    mrpB: 599, cogsB: 145, gstB: 18, wtB: 120,
    mrpC: 599, cogsC: 145, gstC: 18, wtC: 120
  }
};

function bpFmtInr(n) {
  const r = Math.round(n);
  const sign = r < 0 ? '-' : '';
  return sign + '\u20b9' + Math.abs(r).toLocaleString('en-IN');
}

function applyBundlePulsePreset(key, btn) {
  const p = BP_PRESETS[key];
  if (!p) return;
  document.querySelectorAll('.bp-preset-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val;
  };
  setVal('bpLabel', p.label);
  setVal('bpComboPrice', p.comboPrice);
  setVal('bpSupplyMode', p.supplyMode);
  setVal('bpPackCost', p.packCost);
  setVal('bpShip500', p.ship500);
  setVal('bpShipExtra500', p.shipExtra500);
  setVal('bpFeePct', p.feePct);
  setVal('bpMrpA', p.mrpA); setVal('bpCogsA', p.cogsA); setVal('bpGstA', p.gstA); setVal('bpWtA', p.wtA);
  setVal('bpMrpB', p.mrpB); setVal('bpCogsB', p.cogsB); setVal('bpGstB', p.gstB); setVal('bpWtB', p.wtB);
  setVal('bpMrpC', p.mrpC); setVal('bpCogsC', p.cogsC); setVal('bpGstC', p.gstC); setVal('bpWtC', p.wtC);
  calcBundlePulse();
}
window.applyBundlePulsePreset = applyBundlePulsePreset;

function computeBundlePulseMetrics() {
  const num = (id, fb) => {
    const el = document.getElementById(id);
    const v = el ? parseFloat(el.value) : NaN;
    return Number.isFinite(v) && v >= 0 ? v : fb;
  };
  const label = (document.getElementById('bpLabel')?.value || 'Custom Combo').trim();
  const comboPrice = Math.max(1, num('bpComboPrice', 1199));
  const supplyMode = document.getElementById('bpSupplyMode')?.value || 'mixed_single_sku';
  const packCost = num('bpPackCost', 32);
  const ship500 = num('bpShip500', 68);
  const shipExtra500 = num('bpShipExtra500', 34);
  const feePct = Math.min(25, num('bpFeePct', 2.5));

  const items = [
    { mrp: num('bpMrpA', 349), cogs: num('bpCogsA', 95), gst: num('bpGstA', 18), wt: num('bpWtA', 180) },
    { mrp: num('bpMrpB', 599), cogs: num('bpCogsB', 155), gst: num('bpGstB', 18), wt: num('bpWtB', 120) },
    { mrp: num('bpMrpC', 249), cogs: num('bpCogsC', 60), gst: num('bpGstC', 18), wt: num('bpWtC', 80) }
  ];

  const totalMrp = items.reduce((s, x) => s + x.mrp, 0);
  const totalCogs = items.reduce((s, x) => s + x.cogs, 0);
  const tareWeight = 70;
  const totalWeight = items.reduce((s, x) => s + x.wt, 0) + tareWeight;
  const slabs = Math.max(1, Math.ceil(totalWeight / 500));
  const courierCost = ship500 + (slabs - 1) * shipExtra500;
  const gatewayFee = comboPrice * (feePct / 100);

  const activeRates = items.filter(x => x.mrp > 0 || x.cogs > 0).map(x => x.gst);
  const maxGstRate = activeRates.length ? Math.max(...activeRates) : 18;
  const minGstRate = activeRates.length ? Math.min(...activeRates) : maxGstRate;
  const hasMixedRates = maxGstRate > minGstRate;

  const mixedGstPayable = comboPrice * (maxGstRate / (100 + maxGstRate));
  let splitGstPayable = 0;
  if (totalMrp > 0) {
    items.forEach(x => {
      if (x.mrp > 0) {
        const allocPrice = comboPrice * (x.mrp / totalMrp);
        splitGstPayable += allocPrice * (x.gst / (100 + x.gst));
      }
    });
  } else {
    splitGstPayable = mixedGstPayable;
  }

  const gstPayable = supplyMode === 'mixed_single_sku' ? mixedGstPayable : splitGstPayable;
  const gstDelta = Math.max(0, mixedGstPayable - splitGstPayable);
  const effectiveGstRate = gstPayable > 0 && (comboPrice - gstPayable) > 0
    ? (gstPayable / (comboPrice - gstPayable)) * 100
    : 0;

  const netProfit = comboPrice - gstPayable - totalCogs - packCost - courierCost - gatewayFee;
  const marginPct = (netProfit / comboPrice) * 100;
  const discountPct = totalMrp > comboPrice ? ((totalMrp - comboPrice) / totalMrp) * 100 : 0;

  // Minimum price to keep 20% net margin after inclusive GST + feePct
  const effGstFrac = effectiveGstRate / (100 + effectiveGstRate);
  const denom = Math.max(0.1, 1 - effGstFrac - (feePct / 100) - 0.20);
  const minSafePrice = (totalCogs + packCost + courierCost) / denom;

  return {
    label, comboPrice, supplyMode, packCost, ship500, shipExtra500, feePct,
    totalMrp, totalCogs, totalWeight, slabs, courierCost, gatewayFee,
    maxGstRate, hasMixedRates, gstPayable, mixedGstPayable, splitGstPayable, gstDelta,
    netProfit, marginPct, discountPct, minSafePrice
  };
}

function calcBundlePulse() {
  if (!document.getElementById('bpComboPrice')) return;
  const m = computeBundlePulseMetrics();
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText('bpNetProfit', bpFmtInr(m.netProfit));
  setText('bpMarginPct', m.marginPct.toFixed(1) + '%');
  setText('bpGstPayable', bpFmtInr(m.gstPayable));
  setText('bpCourierCost', Math.round(m.totalWeight) + 'g · ' + bpFmtInr(m.courierCost));
  setText('bpDiscountLine', bpFmtInr(m.totalMrp) + ' MRP · ' + m.discountPct.toFixed(1) + '% off');
  setText('bpCostLine', bpFmtInr(m.totalCogs) + ' COGS · ' + bpFmtInr(m.packCost) + ' pack · ' + bpFmtInr(m.gatewayFee) + ' fee');
  setText('bpMinPrice', bpFmtInr(m.minSafePrice));

  const gstEl = document.getElementById('bpGstGuard');
  if (gstEl) {
    const isTrap = m.hasMixedRates && m.supplyMode === 'mixed_single_sku' && m.gstDelta >= 5;
    gstEl.style.background = isTrap ? '#fef2f2' : '#ecfdf5';
    gstEl.style.borderColor = isTrap ? '#fecaca' : '#a7f3d0';
    gstEl.style.color = isTrap ? '#991b1b' : '#065f46';
    if (m.hasMixedRates && m.supplyMode === 'mixed_single_sku') {
      gstEl.innerHTML =
        '<div style="width:100%;margin-bottom:3px;"><strong>CGST Sec 8 Mixed-Supply Trap (' + m.maxGstRate + '% Applied to All):</strong></div>' +
        '<span>Single-SKU billing costs <strong>' + escapeHtml(bpFmtInr(m.gstDelta)) + '/order</strong> extra GST (<strong>' + escapeHtml(bpFmtInr(m.gstDelta * 200)) + '/mo</strong> on 200 combos). Switch to Separate Invoice Line Items.</span>';
    } else if (m.hasMixedRates) {
      gstEl.innerHTML =
        '<div style="width:100%;margin-bottom:3px;"><strong>Separate Line-Item GST Split Active:</strong></div>' +
        '<span>Saving <strong>' + escapeHtml(bpFmtInr(m.gstDelta)) + '/order</strong> (<strong>' + escapeHtml(bpFmtInr(m.gstDelta * 200)) + '/mo</strong> on 200 combos) vs single-SKU mixed supply.</span>';
    } else {
      gstEl.innerHTML =
        '<div style="width:100%;margin-bottom:3px;"><strong>Uniform GST Slab (' + m.maxGstRate + '%):</strong></div>' +
        '<span>All SKUs share the same ' + m.maxGstRate + '% GST rate &mdash; zero CGST Sec 8 mixed-supply tax leakage.</span>';
    }
  }

  const wtEl = document.getElementById('bpWeightGuard');
  if (wtEl) {
    const jumped = m.slabs > 1;
    wtEl.style.background = jumped ? '#fffbeb' : '#eff6ff';
    wtEl.style.borderColor = jumped ? '#fde68a' : '#bfdbfe';
    wtEl.style.color = jumped ? '#92400e' : '#1e3a8a';
    if (jumped) {
      const overBy = Math.round(m.totalWeight - 500);
      wtEl.innerHTML =
        '<div style="width:100%;margin-bottom:3px;"><strong>Courier Slab Jump (' + m.slabs + ' &times; 500g Slabs):</strong></div>' +
        '<span>Parcel is <strong>' + overBy + 'g</strong> over 500g, adding <strong>' + escapeHtml(bpFmtInr((m.slabs - 1) * m.shipExtra500)) + '/order</strong> extra freight. Min 20% margin floor: <strong>' + escapeHtml(bpFmtInr(m.minSafePrice)) + '</strong>.</span>';
    } else {
      wtEl.innerHTML =
        '<div style="width:100%;margin-bottom:3px;"><strong>Single 500g Slab Clear (' + Math.round(m.totalWeight) + 'g):</strong></div>' +
        '<span>Fits inside 500g base courier (' + escapeHtml(bpFmtInr(m.ship500)) + '). Headroom: <strong>' + Math.round(500 - m.totalWeight) + 'g</strong>.</span>';
    }
  }
}
window.calcBundlePulse = calcBundlePulse;

function buildBundlePulseBriefText() {
  const m = computeBundlePulseMetrics();
  return [
    'BundlePulse Combo Audit — ' + m.label,
    'Combo Price: ' + bpFmtInr(m.comboPrice) + ' (Combined MRP: ' + bpFmtInr(m.totalMrp) + ', ' + m.discountPct.toFixed(1) + '% off)',
    'GST Mode: ' + (m.supplyMode === 'mixed_single_sku' ? 'Single Combo SKU (Mixed Supply)' : 'Separate Line Items') + ' -> GST ' + bpFmtInr(m.gstPayable),
    'Parcel Weight: ' + Math.round(m.totalWeight) + 'g (' + m.slabs + 'x 500g slab) -> Courier ' + bpFmtInr(m.courierCost),
    'Net Combo Profit: ' + bpFmtInr(m.netProfit) + ' (' + m.marginPct.toFixed(1) + '% margin) | Min 20% Floor: ' + bpFmtInr(m.minSafePrice)
  ].join('\n');
}

function copyBundlePulseBrief(btn) {
  copyWithFallback(buildBundlePulseBriefText(), btn);
}
window.copyBundlePulseBrief = copyBundlePulseBrief;

function loadBundlePulseSaved() {
  try {
    const raw = localStorage.getItem(BP_SAVED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) { return []; }
}

function renderBundlePulseSaved() {
  const listEl = document.getElementById('bpSavedList');
  const clearBtn = document.getElementById('bpClearSavedBtn');
  if (!listEl) return;
  const saved = loadBundlePulseSaved();
  if (clearBtn) clearBtn.style.display = saved.length ? 'inline-flex' : 'none';
  if (!saved.length) {
    listEl.innerHTML = '<span class="muted" style="font-size:0.82rem;">No saved combos yet.</span>';
    return;
  }
  listEl.innerHTML = saved.map((s, idx) =>
    '<button type="button" class="chip" onclick="loadBundlePulseScenario(' + idx + ')">' +
    escapeHtml(s.label) + ' (' + escapeHtml(bpFmtInr(s.netProfit)) + ')</button>'
  ).join('');
}

function saveBundlePulseScenario() {
  const m = computeBundlePulseMetrics();
  const saved = loadBundlePulseSaved();
  saved.unshift({
    label: m.label,
    comboPrice: m.comboPrice,
    supplyMode: m.supplyMode,
    packCost: m.packCost,
    ship500: m.ship500,
    shipExtra500: m.shipExtra500,
    feePct: m.feePct,
    mrpA: parseFloat(document.getElementById('bpMrpA')?.value) || 0,
    cogsA: parseFloat(document.getElementById('bpCogsA')?.value) || 0,
    gstA: parseFloat(document.getElementById('bpGstA')?.value) || 0,
    wtA: parseFloat(document.getElementById('bpWtA')?.value) || 0,
    mrpB: parseFloat(document.getElementById('bpMrpB')?.value) || 0,
    cogsB: parseFloat(document.getElementById('bpCogsB')?.value) || 0,
    gstB: parseFloat(document.getElementById('bpGstB')?.value) || 0,
    wtB: parseFloat(document.getElementById('bpWtB')?.value) || 0,
    mrpC: parseFloat(document.getElementById('bpMrpC')?.value) || 0,
    cogsC: parseFloat(document.getElementById('bpCogsC')?.value) || 0,
    gstC: parseFloat(document.getElementById('bpGstC')?.value) || 0,
    wtC: parseFloat(document.getElementById('bpWtC')?.value) || 0,
    netProfit: Math.round(m.netProfit)
  });
  try { localStorage.setItem(BP_SAVED_KEY, JSON.stringify(saved.slice(0, 8))); } catch (e) {}
  renderBundlePulseSaved();
}
window.saveBundlePulseScenario = saveBundlePulseScenario;

function loadBundlePulseScenario(idx) {
  const saved = loadBundlePulseSaved();
  const s = saved[idx];
  if (!s) return;
  const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
  setVal('bpLabel', s.label);
  setVal('bpComboPrice', s.comboPrice);
  setVal('bpSupplyMode', s.supplyMode);
  setVal('bpPackCost', s.packCost);
  setVal('bpShip500', s.ship500);
  setVal('bpShipExtra500', s.shipExtra500);
  setVal('bpFeePct', s.feePct);
  setVal('bpMrpA', s.mrpA); setVal('bpCogsA', s.cogsA); setVal('bpGstA', s.gstA); setVal('bpWtA', s.wtA);
  setVal('bpMrpB', s.mrpB); setVal('bpCogsB', s.cogsB); setVal('bpGstB', s.gstB); setVal('bpWtB', s.wtB);
  setVal('bpMrpC', s.mrpC); setVal('bpCogsC', s.cogsC); setVal('bpGstC', s.gstC); setVal('bpWtC', s.wtC);
  calcBundlePulse();
}
window.loadBundlePulseScenario = loadBundlePulseScenario;

function clearBundlePulseSaved() {
  try { localStorage.removeItem(BP_SAVED_KEY); } catch (e) {}
  renderBundlePulseSaved();
}
window.clearBundlePulseSaved = clearBundlePulseSaved;

function exportBundlePulseCsv() {
  const m = computeBundlePulseMetrics();
  const rows = [
    ['Combo', 'Price_INR', 'MRP_INR', 'GST_Mode', 'GST_INR', 'Weight_g', 'Courier_INR', 'Net_Profit_INR', 'Margin_Pct', 'Min_20Pct_Floor_INR'],
    [m.label, Math.round(m.comboPrice), Math.round(m.totalMrp), m.supplyMode, Math.round(m.gstPayable), Math.round(m.totalWeight), Math.round(m.courierCost), Math.round(m.netProfit), m.marginPct.toFixed(1), Math.round(m.minSafePrice)]
  ];
  const csv = rows.map(r => r.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'bundlepulse-combo-audit.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
window.exportBundlePulseCsv = exportBundlePulseCsv;

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('bpComboPrice')) {
      renderBundlePulseSaved();
      calcBundlePulse();
    }
  });
}


/* === RentPulse Commercial Lease & Deposit Lockup Engine === */
const RENTPULSE_STORAGE_KEY = "kitedesk_rentpulse_saved_v1";
const RENTPULSE_PRESETS = {
  warehouse: { label: "D2C Dark Store / Warehouse (1,200 sq ft)", baseRent: 45000, gstMode: "itc", cam: 6500, depositMonths: 6, capitalRate: 12, escalation: 7, revenue: 650000, contribPct: 38, aov: 999 },
  kitchen: { label: "Cloud Kitchen (350 sq ft)", baseRent: 65000, gstMode: "sunk", cam: 9500, depositMonths: 6, capitalRate: 14, escalation: 8, revenue: 520000, contribPct: 48, aov: 449 },
  retail: { label: "Boutique / Salon High-Street", baseRent: 85000, gstMode: "itc", cam: 12000, depositMonths: 8, capitalRate: 12, escalation: 7, revenue: 780000, contribPct: 52, aov: 1799 },
  studio: { label: "Co-Working / Creator Studio", baseRent: 28000, gstMode: "itc", cam: 3500, depositMonths: 3, capitalRate: 10, escalation: 5, revenue: 450000, contribPct: 60, aov: 1499 }
};

function rpFmtInr(n) {
  return "₹" + Math.round(Number(n) || 0).toLocaleString("en-IN");
}

function loadRentPulsePreset(key, btnEl) {
  const p = RENTPULSE_PRESETS[key];
  if (!p) return;
  document.querySelectorAll(".rp-preset-btn").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  const setV = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setV("rpLabel", p.label);
  setV("rpBaseRent", p.baseRent);
  setV("rpGstMode", p.gstMode);
  setV("rpCam", p.cam);
  setV("rpDepositMonths", p.depositMonths);
  setV("rpCapitalRate", p.capitalRate);
  setV("rpEscalation", p.escalation);
  setV("rpRevenue", p.revenue);
  setV("rpContribPct", p.contribPct);
  setV("rpAov", p.aov);
  calcRentPulse();
}

function getRentPulseData() {
  const label = (document.getElementById("rpLabel")?.value || "Commercial Space").trim();
  const baseRent = Math.max(0, parseFloat(document.getElementById("rpBaseRent")?.value) || 0);
  const gstMode = document.getElementById("rpGstMode")?.value || "itc";
  const cam = Math.max(0, parseFloat(document.getElementById("rpCam")?.value) || 0);
  const depositMonths = Math.max(0, parseFloat(document.getElementById("rpDepositMonths")?.value) || 0);
  const capitalRate = Math.max(0, parseFloat(document.getElementById("rpCapitalRate")?.value) || 0);
  const escalation = Math.max(0, parseFloat(document.getElementById("rpEscalation")?.value) || 0);
  const revenue = Math.max(0, parseFloat(document.getElementById("rpRevenue")?.value) || 0);
  const contribPct = Math.min(95, Math.max(1, parseFloat(document.getElementById("rpContribPct")?.value) || 35));
  const aov = Math.max(1, parseFloat(document.getElementById("rpAov")?.value) || 999);

  const gstAmt = gstMode === "none" ? 0 : baseRent * 0.18;
  const sunkGst = gstMode === "sunk" ? gstAmt : 0;
  const cashOutflow = baseRent + gstAmt + cam;
  const depositLocked = baseRent * depositMonths;
  const depositDrag = (depositLocked * (capitalRate / 100)) / 12;
  const trueCost = baseRent + sunkGst + cam + depositDrag;
  const tds194i = baseRent > 50000 ? baseRent * 0.10 : 0;
  const rentRatio = revenue > 0 ? (trueCost / revenue) * 100 : 0;
  const year3Rent = baseRent * Math.pow(1 + escalation / 100, 2);
  const contribPerOrder = aov * (contribPct / 100);
  const ordersMonth = contribPerOrder > 0 ? trueCost / contribPerOrder : 0;
  const ordersDay = ordersMonth / 30;
  const breakEvenRev = trueCost / (contribPct / 100);

  return {
    label, baseRent, gstMode, cam, depositMonths, capitalRate, escalation, revenue, contribPct, aov,
    gstAmt, sunkGst, cashOutflow, depositLocked, depositDrag, trueCost, tds194i,
    rentRatio, year3Rent, ordersDay, breakEvenRev
  };
}

function calcRentPulse() {
  if (!document.getElementById("rpTrueCost")) return;
  const d = getRentPulseData();
  const setT = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  setT("rpTrueCost", rpFmtInr(d.trueCost));
  setT("rpCashOutflowSub", `Cash outflow: ${rpFmtInr(d.cashOutflow)}/mo`);
  setT("rpRentRatio", d.rentRatio.toFixed(1) + "%");
  setT("rpRatioSub", d.rentRatio <= 8 ? "Healthy (<=8%)" : (d.rentRatio <= 12 ? "Watch Zone (8-12%)" : "High Rent Burden (>12%)"));
  setT("rpDepositLocked", rpFmtInr(d.depositLocked));
  setT("rpDepositDragSub", `Interest drag: ${rpFmtInr(d.depositDrag)}/mo`);
  setT("rpOrdersPerDay", d.ordersDay.toFixed(1) + " / day");
  setT("rpYear3Sub", `Year-3 Base: ${rpFmtInr(d.year3Rent)}/mo`);

  const box = document.getElementById("rpBreakdownBox");
  if (box) {
    box.innerHTML = [
      `<div><span>Monthly Base Rent</span><strong class="mono-text">${escapeHtml(rpFmtInr(d.baseRent))}</strong></div>`,
      `<div><span>18% Commercial Rent GST (${d.gstMode === "itc" ? "ITC Claimable" : (d.gstMode === "sunk" ? "Sunk Cost" : "0% Unregistered")})</span><strong class="mono-text">${escapeHtml(rpFmtInr(d.gstAmt))}</strong></div>`,
      `<div><span>CAM / Maintenance + Fixed Power</span><strong class="mono-text">${escapeHtml(rpFmtInr(d.cam))}</strong></div>`,
      `<div><span>Security Deposit Drag (${escapeHtml(String(d.depositMonths))}m @ ${escapeHtml(String(d.capitalRate))}%)</span><strong class="mono-text">${escapeHtml(rpFmtInr(d.depositDrag))}</strong></div>`,
      `<div><span>Sec 194-I TDS Check (&gt;₹50k/mo @ 10%)</span><strong class="mono-text">${d.tds194i > 0 ? escapeHtml(rpFmtInr(d.tds194i)) + "/mo deduct" : "Exempt (<=₹50k)"}</strong></div>`,
      `<div><span>Monthly Sales Needed Just for Rent</span><strong class="mono-text">${escapeHtml(rpFmtInr(d.breakEvenRev))}</strong></div>`
    ].join("");
  }

  const verdict = document.getElementById("rpVerdictBox");
  if (verdict) {
    const cls = d.rentRatio <= 8 ? "ok" : (d.rentRatio <= 12 ? "warn" : "danger");
    const msg = d.rentRatio <= 8
      ? `Healthy Lease Ratio (${d.rentRatio.toFixed(1)}%): True occupancy cost is ${rpFmtInr(d.trueCost)}/mo (${d.ordersDay.toFixed(1)} orders/day to cover rent).`
      : d.rentRatio <= 12
        ? `Watch Zone (${d.rentRatio.toFixed(1)}%): Rent + deposit drag absorbs ${rpFmtInr(d.trueCost)}/mo. Cap escalation at 5% or negotiate 3-month deposit.`
        : `Over-Leased Alert (${d.rentRatio.toFixed(1)}%): True rent exceeds 12% of revenue. You need ${rpFmtInr(d.breakEvenRev)}/mo in sales just to break even on space.`;
    const escPill = `<div class="bf-guard-pill warn">Year-3 Escalation Check (${d.escalation}%/yr): Base rent rises from ${rpFmtInr(d.baseRent)} to ${rpFmtInr(d.year3Rent)}/mo (+${rpFmtInr(d.year3Rent - d.baseRent)}/mo).</div>`;
    verdict.innerHTML = `<div class="bf-guard-pill ${cls}">${escapeHtml(msg)}</div>${escPill}`;
  }
}

function getSavedRentPulse() {
  try { return JSON.parse(localStorage.getItem(RENTPULSE_STORAGE_KEY) || "[]"); } catch { return []; }
}

function renderSavedRentPulse() {
  const wrap = document.getElementById("rpSavedList");
  const cnt = document.getElementById("rpSavedCount");
  if (!wrap || !cnt) return;
  const list = getSavedRentPulse();
  cnt.textContent = list.length ? `${list.length} saved lease(s)` : "No saved leases yet.";
  wrap.innerHTML = list.map((item, idx) =>
    `<span class="saved-pill"><button type="button" class="saved-pill-load" onclick="loadSavedRentPulse(${idx})">${escapeHtml(item.label)} (${escapeHtml(rpFmtInr(item.baseRent))})</button><button type="button" class="saved-pill-del" onclick="deleteSavedRentPulse(${idx})" aria-label="Delete">&times;</button></span>`
  ).join("");
}

function saveRentPulseScenario() {
  const d = getRentPulseData();
  const list = getSavedRentPulse();
  list.unshift({ label: d.label, baseRent: d.baseRent, gstMode: d.gstMode, cam: d.cam, depositMonths: d.depositMonths, capitalRate: d.capitalRate, escalation: d.escalation, revenue: d.revenue, contribPct: d.contribPct, aov: d.aov });
  localStorage.setItem(RENTPULSE_STORAGE_KEY, JSON.stringify(list.slice(0, 8)));
  renderSavedRentPulse();
}

function loadSavedRentPulse(idx) {
  const item = getSavedRentPulse()[idx];
  if (!item) return;
  const setV = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setV("rpLabel", item.label); setV("rpBaseRent", item.baseRent); setV("rpGstMode", item.gstMode);
  setV("rpCam", item.cam); setV("rpDepositMonths", item.depositMonths); setV("rpCapitalRate", item.capitalRate);
  setV("rpEscalation", item.escalation); setV("rpRevenue", item.revenue); setV("rpContribPct", item.contribPct); setV("rpAov", item.aov);
  calcRentPulse();
}

function deleteSavedRentPulse(idx) {
  const list = getSavedRentPulse();
  list.splice(idx, 1);
  localStorage.setItem(RENTPULSE_STORAGE_KEY, JSON.stringify(list));
  renderSavedRentPulse();
}

function copyRentPulseBrief(btn) {
  const d = getRentPulseData();
  const txt = `RentPulse Brief — ${d.label}\nBase Rent: ${rpFmtInr(d.baseRent)} | 18% GST: ${rpFmtInr(d.gstAmt)} | CAM: ${rpFmtInr(d.cam)}\nDeposit Locked: ${rpFmtInr(d.depositLocked)} (Drag: ${rpFmtInr(d.depositDrag)}/mo)\nTrue Monthly Cost: ${rpFmtInr(d.trueCost)} (${d.rentRatio.toFixed(1)}% of revenue) | Orders/Day for Rent: ${d.ordersDay.toFixed(1)}`;
  navigator.clipboard?.writeText(txt);
  if (btn) { const old = btn.textContent; btn.textContent = "Copied!"; setTimeout(() => { btn.textContent = old; }, 1400); }
}

function exportRentPulseCsv() {
  const d = getRentPulseData();
  const rows = [
    ["Metric", "Value"],
    ["Space", d.label],
    ["Base Rent", Math.round(d.baseRent)],
    ["18% GST", Math.round(d.gstAmt)],
    ["CAM + Power", Math.round(d.cam)],
    ["Deposit Locked", Math.round(d.depositLocked)],
    ["Deposit Opportunity Cost/mo", Math.round(d.depositDrag)],
    ["True Monthly Cost", Math.round(d.trueCost)],
    ["Rent-to-Revenue %", d.rentRatio.toFixed(1) + "%"],
    ["Orders/Day for Rent", d.ordersDay.toFixed(1)],
    ["Year-3 Base Rent", Math.round(d.year3Rent)]
  ];
  const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "rentpulse-lease-audit.csv";
  a.click();
}

function openRentPulseWhatsApp() {
  const d = getRentPulseData();
  const txt = `RentPulse Lease Audit (${d.label}): True Cost ${rpFmtInr(d.trueCost)}/mo (${d.rentRatio.toFixed(1)}% of rev) | Deposit Locked ${rpFmtInr(d.depositLocked)} | Year-3 Base ${rpFmtInr(d.year3Rent)}/mo`;
  window.open("https://wa.me/?text=" + encodeURIComponent(txt), "_blank", "noopener");
}

function shareRentPulseLink(btn) {
  const sp = new URLSearchParams();
  const fields = ["rpLabel", "rpBaseRent", "rpGstMode", "rpCam", "rpDepositMonths", "rpCapitalRate", "rpEscalation", "rpRevenue", "rpContribPct", "rpAov"];
  fields.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.value !== "") sp.set(id, el.value);
  });
  const url = window.location.origin + window.location.pathname + "?" + sp.toString();
  navigator.clipboard.writeText(url).then(() => {
    if (btn) {
      const orig = btn.textContent;
      btn.textContent = "Link Copied!";
      setTimeout(() => { btn.textContent = orig; }, 1800);
    }
  }).catch(() => {});
}

function loadRentPulseFromUrl() {
  if (!document.getElementById("rpTrueCost")) return;
  const sp = new URLSearchParams(window.location.search);
  const numIds = ["rpBaseRent", "rpCam", "rpDepositMonths", "rpCapitalRate", "rpEscalation", "rpRevenue", "rpContribPct", "rpAov"];
  if (sp.has("rpLabel")) {
    const el = document.getElementById("rpLabel");
    if (el) el.value = String(sp.get("rpLabel")).slice(0, 80);
  }
  if (sp.has("rpGstMode")) {
    const m = sp.get("rpGstMode");
    const el = document.getElementById("rpGstMode");
    if (el && ["itc", "sunk", "none"].includes(m)) el.value = m;
  }
  numIds.forEach(id => {
    if (!sp.has(id)) return;
    const el = document.getElementById(id);
    const num = Number(sp.get(id));
    if (el && Number.isFinite(num) && num >= 0) el.value = String(num);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("rpTrueCost")) {
    loadRentPulseFromUrl();
    calcRentPulse();
    renderSavedRentPulse();
  }
});


function copyMarginMintLink() {
  const sp = new URLSearchParams();
  MM_FIELD_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.value !== '') sp.set(id, el.value);
  });
  const url = window.location.origin + window.location.pathname + '?' + sp.toString();
  navigator.clipboard.writeText(url).then(() => {
    const st = document.getElementById('mmCopyStatus');
    if (st) st.textContent = 'Copied shareable SKU scenario link.';
  });
}
function restoreMarginMintFromUrl() {
  if (!document.getElementById('mmSell')) return;
  const sp = new URLSearchParams(window.location.search);
  let changed = false;
  MM_FIELD_IDS.forEach(id => {
    if (!sp.has(id)) return;
    const el = document.getElementById(id);
    if (!el) return;
    const raw = sp.get(id);
    if (id === 'mmCur') {
      if (['₹', '$', '€', '£'].includes(raw)) { el.value = raw; changed = true; }
    } else {
      const num = Number(raw);
      if (Number.isFinite(num) && num >= 0 && num <= 100000000) {
        el.value = String(num);
        changed = true;
      }
    }
  });
  if (changed) calcMargin();
}


function shareStockPulseLink(btn) {
  const sp = new URLSearchParams();
  const ids = [
    "spSkuName", "spDailySales", "spLeadDays", "spSafetyDays", "spDelayBufferDays",
    "spCurrentStock", "spUnitCost", "spMoqUnits", "spMoqDiscountPct",
    "spUnitMargin", "spAirFreightExtra", "spShelfLifeDays"
  ];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.value !== "") sp.set(id, el.value);
  });
  const url = window.location.origin + window.location.pathname + "?" + sp.toString();
  navigator.clipboard.writeText(url).then(() => {
    if (btn) {
      const orig = btn.textContent;
      btn.textContent = "Link Copied!";
      setTimeout(() => { btn.textContent = orig; }, 1800);
    }
  }).catch(() => {});
}

function loadStockPulseFromUrl() {
  if (!document.getElementById("spDailySales")) return;
  const sp = new URLSearchParams(window.location.search);
  if (sp.has("spSkuName")) {
    const el = document.getElementById("spSkuName");
    if (el) el.value = String(sp.get("spSkuName")).slice(0, 48);
  }
  const numIds = [
    "spDailySales", "spLeadDays", "spSafetyDays", "spDelayBufferDays",
    "spCurrentStock", "spUnitCost", "spMoqUnits", "spMoqDiscountPct",
    "spUnitMargin", "spAirFreightExtra", "spShelfLifeDays"
  ];
  numIds.forEach(id => {
    if (!sp.has(id)) return;
    const el = document.getElementById(id);
    const num = Number(sp.get(id));
    if (el && Number.isFinite(num) && num >= 0) el.value = String(num);
  });
}
