import {
  esc,
  resolveCommonContext,
  SHARED_WIDGETS_CSS,
  buildSharedWidgetsHTML,
  buildSharedWidgetsJS,
} from '../sharedBlocks';
import { MINANG_ASSETS } from '../../data/minangAssets';

export function generateMinangTemplate(data, options = { mode: 'preview' }) {
  const ctx = resolveCommonContext(data, options);
  const { font, t, photos, heroPhotoSrc, dateParts, gInit, bInit, ogImageUrl, pageTitle, ogDesc } = ctx;
  const events = Array.isArray(data.events) ? data.events : [];
  const hole = MINANG_ASSETS.frameHole;

  return `<!DOCTYPE html>
<html lang="${data.language === 'en' ? 'en' : 'id'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>${esc(pageTitle)}</title>
  <meta name="description" content="${esc(ogDesc)}" />
  <meta property="og:title" content="${esc(pageTitle)}" />
  <meta property="og:description" content="${esc(ogDesc)}" />
  ${ogImageUrl ? `<meta property="og:image" content="${esc(ogImageUrl)}" />` : ''}
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Great+Vibes&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <link href="${font.googleUrl}" rel="stylesheet" />
  <style>
    :root {
      --primary: #7d1418;
      --primary-dark: #48090c;
      --primary-light: #a2242a;
      --cream: #faf5ef;
      --gold: #c8a24a;
      --gold-light: #f0d794;
      --ink: #3c1618;
      --muted: #6e4e50;
      --font-serif: 'Cormorant Garamond', Georgia, serif;
      --font-script: 'Great Vibes', cursive;
      --font-sans: 'Montserrat', sans-serif;
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
    html, body {
      min-height: 100%; background: var(--primary-dark); color: var(--ink);
      font-family: var(--font-sans); overflow-x: hidden; scroll-behavior: smooth;
    }
    body.locked { overflow: hidden; height: 100svh; }

    /* Subtle Songket Minang gold diamond dotted pattern */
    .songket-bg {
      background-color: var(--primary);
      background-image:
        radial-gradient(rgba(229,199,122,0.22) 1.3px, transparent 1.3px),
        radial-gradient(rgba(229,199,122,0.12) 1px, transparent 1px),
        linear-gradient(180deg, var(--primary) 0%, #610e12 50%, var(--primary-dark) 100%);
      background-size: 22px 22px, 11px 11px, 100% 100%;
      background-position: 0 0, 5.5px 5.5px, 0 0;
    }

    /* Smooth scroll reveal + Staggered text entrance ala video referensi */
    .reveal { opacity: 0; transform: translateY(34px); transition: opacity 1s ease, transform 1s cubic-bezier(0.22, 1, 0.36, 1); }
    .reveal.in { opacity: 1; transform: translateY(0); }

    .st-up {
      opacity: 0; transform: translateY(22px);
      transition: opacity 0.85s ease, transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
      transition-delay: var(--d, 0s);
    }
    .st-zoom {
      opacity: 0; transform: scale(0.84) translateY(10px);
      transition: opacity 0.9s ease, transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
      transition-delay: var(--d, 0s);
    }
    .st-rise {
      opacity: 0; transform: translateX(-50%) translateY(48px);
      transition: opacity 1.1s ease, transform 1.1s cubic-bezier(0.22, 1, 0.36, 1);
      transition-delay: var(--d, 0s);
    }
    .in .st-up, .in .st-zoom,
    body.opened .hero-minang .st-up,
    body.opened .hero-minang .st-zoom {
      opacity: 1; transform: translateY(0) scale(1);
    }
    body.opened .hero-minang .st-rise {
      opacity: 1; transform: translateX(-50%) translateY(0);
    }

    /* Gentle breeze animation for watercolor roses */
    @keyframes roseSwayL { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(3deg); } }
    @keyframes roseSwayR { 0%,100% { transform: scaleX(-1) rotate(0deg); } 50% { transform: scaleX(-1) rotate(-3deg); } }
    @keyframes subtleZoom { from { transform: scale(1); } to { transform: scale(1.06); } }

    /* ===== 1. COVER SCREEN (CREAM OVAL + ROSES + RUMAH GADANG) ===== */
    #minang-cover {
      position: fixed; inset: 0; z-index: 500;
      background:
        radial-gradient(circle at 50% 45%, #fffdf9 0%, #f3e8e2 68%, #e2cbc6 100%);
      display: flex; align-items: center; justify-content: center;
      padding: 20px 18px; overflow: hidden;
      transition: opacity 0.85s ease, transform 0.95s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.85s ease;
    }
    #minang-cover.dismissed { opacity: 0; transform: scale(1.06); visibility: hidden; pointer-events: none; }

    .cover-rose-tl { position: absolute; top: -18px; left: -20px; width: 175px; pointer-events: none; z-index: 3; animation: roseSwayL 7s ease-in-out infinite; transform-origin: top left; }
    .cover-rose-tr { position: absolute; top: -18px; right: -20px; width: 175px; pointer-events: none; z-index: 3; animation: roseSwayR 7.8s ease-in-out infinite; transform-origin: top right; }
    .cover-rumah { position: absolute; bottom: -6px; left: 50%; transform: translateX(-50%); width: min(460px, 118vw); pointer-events: none; z-index: 3; }

    .cover-oval {
      position: relative; z-index: 2;
      width: min(338px, 88vw); height: min(560px, 78svh);
      border-radius: 50% / 44%;
      background: rgba(255, 252, 248, 0.94);
      border: 2px solid var(--primary);
      box-shadow: 0 22px 48px rgba(72,9,12,0.16), inset 0 0 0 5px #fff, inset 0 0 0 6px rgba(200,162,74,0.45);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 36px 26px 86px; text-align: center;
    }
    .cover-emblem { width: 58px; margin-bottom: 10px; }
    .script-sub { font-family: var(--font-script); font-size: 28px; color: var(--primary); line-height: 1.15; }
    .cover-names {
      font-family: var(--font-serif); font-size: clamp(32px, 9.5vw, 42px);
      font-weight: 700; color: var(--primary); letter-spacing: 0.08em; line-height: 1.1; margin: 10px 0 4px;
    }
    .cover-amp { font-family: var(--font-script); font-size: 32px; color: var(--gold); margin: -2px 0; }
    .cover-date { font-size: 12px; letter-spacing: 0.14em; color: var(--muted); margin: 12px 0 18px; }
    .cover-dear { font-family: var(--font-script); font-size: 22px; color: var(--primary); margin-bottom: 4px; }
    .cover-guest-name { font-size: 13.5px; font-weight: 600; color: var(--ink); margin-bottom: 14px; }
    .btn-maroon {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 11px 28px; border-radius: 999px;
      background: linear-gradient(135deg, var(--primary-light), var(--primary));
      color: #fffaf2; border: 1px solid rgba(240,215,148,0.65);
      font-family: var(--font-sans); font-size: 12px; font-weight: 600; letter-spacing: 0.08em;
      cursor: pointer; text-decoration: none;
      box-shadow: 0 8px 20px rgba(72,9,12,0.28);
    }
    .btn-maroon:active { transform: scale(0.96); }

    /* ===== MAIN CONTAINER ===== */
    main { max-width: 480px; margin: 0 auto; overflow-x: hidden; background: var(--primary); }

    /* ===== 2. HERO (GOLD BAROQUE FRAME + TWIN RUMAH GADANG) ===== */
    .hero-minang {
      position: relative; min-height: 100svh;
      background: radial-gradient(circle at 50% 35%, #fff9f5 0%, #f1dad5 62%, #d9b0aa 100%);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 46px 20px 128px; text-align: center; overflow: hidden;
    }
    .hero-rose-tl { position: absolute; top: -18px; left: -24px; width: 155px; pointer-events: none; opacity: 0.92; animation: roseSwayL 7s ease-in-out infinite; }
    .hero-rose-tr { position: absolute; top: -18px; right: -24px; width: 155px; transform: scaleX(-1); pointer-events: none; opacity: 0.92; animation: roseSwayR 8s ease-in-out infinite; }
    .hero-rumah { position: absolute; bottom: -4px; left: 50%; transform: translateX(-50%); width: min(490px, 122vw); pointer-events: none; z-index: 3; }

    .gold-frame-wrap {
      position: relative; z-index: 2;
      width: min(300px, 78vw);
      aspect-ratio: ${hole.aspect};
      filter: drop-shadow(0 18px 30px rgba(72,9,12,0.28));
    }
    .gold-frame-inner {
      position: absolute;
      top: ${hole.top}%; left: ${hole.left}%;
      width: ${hole.width}%; height: ${hole.height}%;
      background: linear-gradient(155deg, #a84846 0%, var(--primary) 55%, var(--primary-dark) 100%);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 16px 10px; color: #fff8eb; text-align: center;
    }
    .gold-frame-inner .script-sub { color: var(--gold-light); font-size: 24px; }
    .gold-frame-inner h1 {
      font-family: var(--font-serif); font-size: 27px; font-weight: 700;
      letter-spacing: 0.08em; color: #fff8eb; margin: 6px 0; line-height: 1.15;
    }
    .gold-frame-inner small { font-size: 10.5px; letter-spacing: 0.14em; color: var(--gold-light); margin-top: 6px; }
    .gold-frame-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: fill; pointer-events: none; z-index: 2; }

    /* ===== 3. QUOTE CARD ON SONGKET MAROON ===== */
    .minang-band {
      position: relative; padding: 54px 20px; text-align: center; overflow: hidden;
    }
    .quote-card {
      position: relative; background: var(--cream);
      border-radius: 22px; padding: 34px 24px;
      border: 1.5px solid var(--gold);
      box-shadow: 0 18px 36px rgba(0,0,0,0.28);
    }
    .quote-card::before {
      content: ''; position: absolute; inset: 7px; border-radius: 16px;
      border: 1px solid rgba(125,20,24,0.22); pointer-events: none;
    }
    .quote-monogram {
      font-family: var(--font-serif); font-size: 46px; font-weight: 700;
      color: var(--primary); letter-spacing: 0.08em; margin: 8px 0 12px;
    }
    .quote-monogram i { font-family: var(--font-script); font-size: 36px; font-weight: 400; color: var(--gold); margin: 0 4px; }
    .quote-body { font-family: var(--font-serif); font-style: italic; font-size: 14.5px; line-height: 1.75; color: var(--ink); }
    .quote-src { margin-top: 12px; font-size: 11px; letter-spacing: 0.18em; font-weight: 700; color: var(--primary); text-transform: uppercase; }

    /* ===== 4. MEMPELAI TALL OVAL CARD ===== */
    .profile-oval {
      position: relative; background: var(--cream);
      border-radius: 190px; padding: 48px 26px 56px;
      border: 2px solid var(--gold);
      box-shadow: 0 22px 44px rgba(0,0,0,0.3), inset 0 0 0 6px #fff, inset 0 0 0 7px rgba(125,20,24,0.22);
      text-align: center;
    }
    .profile-rose-l { position: absolute; top: 8%; left: -46px; width: 110px; pointer-events: none; }
    .profile-rose-r { position: absolute; bottom: 8%; right: -46px; width: 110px; transform: scaleX(-1); pointer-events: none; }
    .person-script { font-family: var(--font-script); font-size: 40px; color: var(--primary); line-height: 1.1; }
    .person-full { font-family: var(--font-serif); font-size: 18px; font-weight: 700; color: var(--ink); margin: 4px 0; }
    .person-parent { font-size: 11.5px; color: var(--muted); line-height: 1.55; max-width: 240px; margin: 0 auto; }
    .person-photo-circle {
      width: 118px; height: 118px; border-radius: 50%; object-fit: cover;
      border: 2px solid var(--gold); padding: 3px; background: #fff; margin: 12px auto 8px; display: block;
    }

    /* ===== 5. EVENT OVAL CARDS ===== */
    .event-oval {
      position: relative; background: var(--cream);
      border-radius: 175px; padding: 44px 26px;
      border: 2px solid var(--gold);
      box-shadow: 0 20px 40px rgba(0,0,0,0.3), inset 0 0 0 5px #fff, inset 0 0 0 6px rgba(125,20,24,0.2);
      margin-bottom: 24px; overflow: hidden;
    }
    .event-watermark {
      position: absolute; bottom: -10px; left: 50%; transform: translateX(-50%);
      width: 110%; opacity: 0.14; pointer-events: none;
    }
    .event-oval > *:not(.event-watermark) { position: relative; z-index: 2; }
    .ev-title { font-family: var(--font-serif); font-size: 20px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--ink); margin-bottom: 8px; }
    .ev-day { font-family: var(--font-script); font-size: 32px; color: var(--primary); }
    .ev-num { font-family: var(--font-serif); font-size: 56px; font-weight: 700; color: var(--primary); line-height: 0.95; }
    .ev-meta { font-size: 12px; color: var(--muted); line-height: 1.65; margin: 8px 0 14px; }

    /* ===== 6. SAVE THE DATE & COUNTDOWN ===== */
    .std-title { font-family: var(--font-script); font-size: 40px; color: #fff8eb; margin: 6px 0 16px; }
    .cd-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 18px; }
    .cd-cell {
      background: rgba(255,255,255,0.09); border: 1px solid rgba(240,215,148,0.38);
      border-radius: 12px; padding: 10px 4px; color: #fff8eb;
    }
    .cd-cell strong { display: block; font-family: var(--font-serif); font-size: 26px; color: var(--gold-light); line-height: 1.05; }
    .cd-cell span { font-size: 9.5px; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.85; }
    .btn-cream {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 10px 22px; border-radius: 999px;
      background: rgba(250,245,239,0.92); color: var(--primary);
      border: 1px solid var(--gold); font-size: 12px; font-weight: 700; cursor: pointer; text-decoration: none;
    }

    /* ===== 7. LOVE STORY & GALLERY ===== */
    .arch-card {
      position: relative; background: var(--cream);
      border-radius: 130px 130px 22px 22px;
      padding: 40px 22px 28px;
      border: 1.5px solid var(--gold);
      box-shadow: 0 18px 36px rgba(0,0,0,0.28);
    }
    .story-item { padding: 14px 0; border-bottom: 1px dashed rgba(125,20,24,0.22); }
    .story-item:last-child { border-bottom: none; }
    .story-item h4 { font-family: var(--font-serif); font-size: 17px; color: var(--primary); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 6px; }
    .story-item p { font-size: 12px; color: var(--muted); line-height: 1.65; }
    .gal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 14px; }
    .gal-grid img { width: 100%; aspect-ratio: 3/4; object-fit: cover; border-radius: 12px; border: 1.5px solid var(--gold); cursor: pointer; display: block; animation: subtleZoom 18s ease-in-out infinite alternate; }

    /* ===== 8. RSVP & AMPLOP ===== */
    .form-card {
      background: var(--cream); border-radius: 20px; padding: 24px 18px;
      border: 1.5px solid var(--gold); text-align: left;
      box-shadow: 0 18px 36px rgba(0,0,0,0.26);
    }
    .form-card label { display: block; font-size: 11px; font-weight: 600; color: var(--primary); margin-bottom: 4px; }
    .form-card input, .form-card select, .form-card textarea {
      width: 100%; padding: 10px 12px; border-radius: 10px;
      border: 1px solid rgba(125,20,24,0.28); background: #fff; color: var(--ink);
      font-family: inherit; font-size: 12.5px; margin-bottom: 12px; outline: none;
    }
    .rsvp-choices { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }
    .rsvp-choice { padding: 9px; border-radius: 10px; border: 1px solid var(--primary); background: #fff; color: var(--primary); font-size: 12px; font-weight: 600; cursor: pointer; }
    .rsvp-choice.active { background: var(--primary); color: #fffaf2; }

    .gift-acc { max-height: 0; overflow: hidden; transition: max-height 0.55s ease; }
    .gift-acc.open { max-height: 600px; margin-top: 16px; }
    .gift-item {
      background: #fff; border: 1px solid rgba(200,162,74,0.55); border-radius: 12px;
      padding: 12px 14px; margin-bottom: 10px;
      display: flex; justify-content: space-between; align-items: center; gap: 10px; text-align: left;
    }

    /* ===== 9. CLOSING CREAM + ROSES + RUMAH GADANG ===== */
    .closing-minang {
      position: relative; background: radial-gradient(circle at 50% 42%, #fffdf9 0%, #f3e5df 100%);
      padding: 72px 24px 168px; text-align: center; overflow: hidden;
    }
    .closing-rose-tl { position: absolute; top: -18px; left: -20px; width: 155px; pointer-events: none; }
    .closing-rose-tr { position: absolute; top: -18px; right: -20px; width: 155px; transform: scaleX(-1); pointer-events: none; }
    .closing-rumah { position: absolute; bottom: -4px; left: 50%; transform: translateX(-50%); width: min(460px, 118vw); pointer-events: none; }
    .closing-thanks { font-family: var(--font-script); font-size: 46px; color: var(--primary); line-height: 1.1; }

    ${SHARED_WIDGETS_CSS}
  </style>
</head>
<body class="locked">
  <!-- 1. COVER SCREEN -->
  <div id="minang-cover">
    <img class="cover-rose-tl" src="${MINANG_ASSETS.roses}" alt="" />
    <img class="cover-rose-tr" src="${MINANG_ASSETS.roses}" alt="" />
    <img class="cover-rumah" src="${MINANG_ASSETS.rumah}" alt="" />

    <div class="cover-oval">
      <img class="cover-emblem" src="${MINANG_ASSETS.emblem}" alt="" />
      <div class="script-sub">The Wedding Of</div>
      <h1 class="cover-names">${esc(data.groomName)}</h1>
      <div class="cover-amp">&amp;</div>
      <h1 class="cover-names" style="margin-top:0;">${esc(data.brideName)}</h1>
      <div class="cover-date">${esc(data.weddingDayLabel)}, ${dateParts.dayNum} / ${dateParts.monthNum} / ${dateParts.year}</div>

      <div data-guest-box style="display:none;">
        <div class="cover-dear">Dear</div>
        <div class="cover-guest-name" data-guest-name></div>
      </div>

      <button type="button" class="btn-maroon" id="minang-open-btn">Buka Undangan</button>
    </div>
  </div>

  <main>
    <!-- 2. HERO GOLD BAROQUE FRAME + TWIN RUMAH GADANG -->
    <section class="hero-minang">
      <img class="hero-rose-tl" src="${MINANG_ASSETS.roses}" alt="" />
      <img class="hero-rose-tr" src="${MINANG_ASSETS.roses}" alt="" />
      <img class="hero-rumah st-rise" style="--d:0.25s" src="${MINANG_ASSETS.rumah}" alt="" />

      <div class="gold-frame-wrap st-zoom" style="--d:0.1s">
        <div class="gold-frame-inner">
          <div class="script-sub st-up" style="--d:0.4s">The Wedding Of</div>
          <h1 class="st-zoom" style="--d:0.62s">${esc(data.groomName)}</h1>
          <div class="cover-amp st-zoom" style="color:var(--gold-light);--d:0.8s">&amp;</div>
          <h1 class="st-zoom" style="--d:0.96s">${esc(data.brideName)}</h1>
          <small class="st-up" style="--d:1.18s">${esc(data.weddingDayLabel)}<br/>${dateParts.dayNum} / ${dateParts.monthNum} / ${dateParts.year}</small>
        </div>
        <img class="gold-frame-img" src="${MINANG_ASSETS.frame}" alt="" />
      </div>
    </section>

    <!-- 3. QUOTE & MONOGRAM -->
    ${data.quoteText ? `
    <section class="minang-band songket-bg">
      <div class="quote-card reveal">
        <img class="st-zoom" style="width:52px;margin-bottom:4px;--d:0.1s" src="${MINANG_ASSETS.emblem}" alt="" />
        <div class="quote-monogram st-zoom" style="--d:0.28s">${esc(gInit)}<i>&amp;</i>${esc(bInit)}</div>
        <p class="quote-body st-up" style="--d:0.48s">“${esc(data.quoteText)}”</p>
        ${data.quoteSource ? `<div class="quote-src st-up" style="--d:0.68s">${esc(data.quoteSource)}</div>` : ''}
      </div>
    </section>` : ''}

    <!-- 4. PROFIL MEMPELAI -->
    <section class="minang-band songket-bg">
      <div class="profile-oval reveal">
        <img class="profile-rose-l" src="${MINANG_ASSETS.roses}" alt="" />
        <img class="profile-rose-r" src="${MINANG_ASSETS.roses}" alt="" />
        <img class="st-zoom" style="width:52px;margin-bottom:10px;--d:0.1s" src="${MINANG_ASSETS.emblem}" alt="" />
        <div class="script-sub st-up" style="font-size:26px;margin-bottom:8px;--d:0.25s">Assalamu’alaikum Wr. Wb.</div>
        <p class="st-up" style="font-size:11.5px;color:var(--muted);line-height:1.6;margin-bottom:18px;--d:0.4s">${esc(t.inviteLine)}</p>

        ${photos[1]?.src ? `<img class="person-photo-circle st-zoom" style="--d:0.52s" src="${photos[1].src}" alt="${esc(data.brideName)}" />` : ''}
        <div class="person-script st-up" style="--d:0.64s">${esc(data.brideName)}</div>
        <div class="person-full st-up" style="--d:0.74s">${esc(data.brideFullName || data.brideName)}</div>
        <p class="person-parent st-up" style="--d:0.84s">${esc(t.daughterOf)} ${esc(data.brideFather)} &amp; ${esc(data.brideMother)}</p>

        <div class="cover-amp st-zoom" style="font-size:38px;margin:14px 0;--d:0.94s">&amp;</div>

        ${photos[0]?.src ? `<img class="person-photo-circle st-zoom" style="--d:1.04s" src="${photos[0].src}" alt="${esc(data.groomName)}" />` : ''}
        <div class="person-script st-up" style="--d:1.14s">${esc(data.groomName)}</div>
        <div class="person-full st-up" style="--d:1.24s">${esc(data.groomFullName || data.groomName)}</div>
        <p class="person-parent st-up" style="--d:1.34s">${esc(t.sonOf)} ${esc(data.groomFather)} &amp; ${esc(data.groomMother)}</p>
      </div>
    </section>

    <!-- 5. RANGKAIAN ACARA (OVAL KARTU) -->
    <section class="minang-band songket-bg">
      ${(events.length > 0 ? events : [
        { name: data.ceremonyName, dayDate: `${data.weddingDayLabel}, ${data.weddingDateDisplay}`, time: data.ceremonyTime, place: `${data.venueName}, ${data.venueAddress}`, dressCode: data.dressCodeReception },
        { name: 'Resepsi', dayDate: data.receptionDayDate, time: data.receptionTime, place: `${data.venueName}, ${data.venueAddress}`, dressCode: data.dressCodeReception },
      ]).map((ev) => `
        <div class="event-oval reveal">
          <img class="event-watermark" src="${MINANG_ASSETS.rumah}" alt="" />
          <div class="ev-title st-up" style="--d:0.15s">${esc(ev.name)}</div>
          <div class="ev-day st-up" style="--d:0.3s">${esc(data.weddingDayLabel)}</div>
          <div class="ev-num st-zoom" style="--d:0.45s">${esc(dateParts.dayNum)}</div>
          <div class="st-up" style="font-family:var(--font-serif);font-size:17px;color:var(--ink);margin-top:2px;--d:0.6s">${esc(dateParts.monthLabel)} ${esc(dateParts.year)}</div>
          <div class="ev-meta st-up" style="--d:0.75s">
            <strong>${esc(ev.time)}</strong><br/>
            <span style="color:var(--primary);font-weight:600;">Lokasi Acara</span><br/>
            ${esc(ev.place)}
            ${ev.dressCode ? `<br/><span style="font-size:11px;color:var(--gold);font-weight:600;">Dress Code: ${esc(ev.dressCode)}</span>` : ''}
          </div>
          <a class="btn-maroon st-zoom" style="--d:0.9s" href="${esc(data.mapsUrl)}" target="_blank" rel="noopener noreferrer">Google Maps</a>
        </div>
      `).join('')}
    </section>

    <!-- 6. SAVE THE DATE & COUNTDOWN -->
    <section class="minang-band songket-bg" style="padding-top:26px;">
      <img src="${MINANG_ASSETS.emblem}" alt="" style="width:52px;margin:0 auto;" />
      <div class="std-title reveal">Save The Date</div>
      <div class="cd-row reveal">
        <div class="cd-cell"><strong id="cd-d">00</strong><span>${esc(t.days)}</span></div>
        <div class="cd-cell"><strong id="cd-h">00</strong><span>${esc(t.hours)}</span></div>
        <div class="cd-cell"><strong id="cd-m">00</strong><span>${esc(t.minutes)}</span></div>
        <div class="cd-cell"><strong id="cd-s">00</strong><span>${esc(t.seconds)}</span></div>
      </div>
      <button type="button" class="btn-cream reveal" id="btn-calendar">📅 Save the Date</button>
      ${data.enableLivestream && data.livestreamUrl ? `<div style="margin-top:12px;"><a class="btn-cream" href="${esc(data.livestreamUrl)}" target="_blank" rel="noopener noreferrer">📺 ${esc(data.livestreamPlatform || 'Live Streaming')}</a></div>` : ''}
    </section>

    <!-- 7. LOVE STORY & GALLERY -->
    ${photos.length > 0 ? `
    <section class="minang-band songket-bg">
      <div class="std-title reveal" style="margin-top:0;">Love Story</div>
      <div class="arch-card reveal">
        <img src="${MINANG_ASSETS.emblem}" alt="" style="width:50px;margin-bottom:8px;" />
        ${photos.map((p, i) => `
          <div class="story-item">
            <h4>Momen 0${i + 1}</h4>
            <p>${esc(p.caption || `${data.groomName} & ${data.brideName}`)}</p>
          </div>
        `).join('')}
        <div class="gal-grid">
          ${photos.map((p) => `<img src="${p.src}" alt="${esc(p.caption || '')}" data-lightbox="${p.src}" data-caption="${esc(p.caption || '')}" loading="lazy" />`).join('')}
        </div>
      </div>
    </section>` : ''}

    <!-- 8. RSVP -->
    ${data.enableRsvp && data.rsvpWhatsapp ? `
    <section class="minang-band songket-bg">
      <div class="std-title reveal" style="margin-top:0;">Rsvp</div>
      <p style="color:rgba(255,248,235,0.9);font-size:12px;margin-bottom:16px;">Konfirmasi kehadiran Anda dengan mengisi form berikut:</p>
      <form class="form-card reveal" id="rsvp-form">
        <label>Nama</label>
        <input id="rsvp-name" type="text" required placeholder="${esc(t.rsvpNamePlaceholder)}" />
        <label>Konfirmasi Kehadiran</label>
        <div class="rsvp-choices">
          <button type="button" class="rsvp-choice active" data-status="${esc(t.rsvpAttendYes)}">✓ ${esc(t.rsvpAttendYes)}</button>
          <button type="button" class="rsvp-choice" data-status="${esc(t.rsvpAttendNo)}">✕ ${esc(t.rsvpAttendNo)}</button>
        </div>
        <label>Jumlah Hadir</label>
        <select id="rsvp-guests"><option value="1">1 orang</option><option value="2" selected>2 orang</option><option value="3">3 orang</option><option value="4">4+ orang</option></select>
        <label>Ucapan &amp; Doa</label>
        <textarea id="rsvp-msg" rows="3" placeholder="${esc(t.rsvpMessagePlaceholder)}"></textarea>
        <button type="submit" class="btn-maroon" style="width:100%;">Kirim RSVP via WhatsApp</button>
      </form>
    </section>` : ''}

    <!-- 9. AMPLOP DIGITAL -->
    ${data.enableGift && (data.giftAccounts?.length > 0 || data.giftAddress) ? `
    <section class="minang-band songket-bg">
      <div class="quote-card reveal">
        <div class="script-sub" style="font-size:36px;margin-bottom:8px;">Amplop Digital</div>
        <p style="font-size:12px;color:var(--muted);line-height:1.65;margin-bottom:16px;">${esc(t.giftSubtitle)}</p>
        <button type="button" class="btn-maroon" id="minang-gift-btn">🎁 Kirim Hadiah</button>
        <div class="gift-acc" id="minang-gift-acc">
          ${(data.giftAccounts || []).map((a) => `
            <div class="gift-item">
              <div><small style="color:var(--gold);font-weight:700;">${esc(a.bank)}</small><div style="font-family:var(--font-serif);font-size:19px;font-weight:700;">${esc(a.accountNumber)}</div><small style="color:var(--muted);">a.n. ${esc(a.accountHolder)}</small></div>
              <button type="button" class="btn-cream" style="padding:7px 12px;font-size:11px;" data-copy="${esc(a.accountNumber)}">Salin</button>
            </div>
          `).join('')}
          ${data.giftAddress ? `<div class="gift-item"><div><small style="color:var(--gold);font-weight:700;">Alamat Kado</small><div style="font-size:11.5px;">${esc(data.giftAddress)}</div></div><button type="button" class="btn-cream" style="padding:7px 12px;font-size:11px;" data-copy="${esc(data.giftAddress)}">Salin</button></div>` : ''}
        </div>
      </div>
    </section>` : ''}

    <!-- 10. CLOSING -->
    <section class="closing-minang">
      <img class="closing-rose-tl" src="${MINANG_ASSETS.roses}" alt="" />
      <img class="closing-rose-tr" src="${MINANG_ASSETS.roses}" alt="" />
      <img class="closing-rumah" src="${MINANG_ASSETS.rumah}" alt="" />

      <div style="position:relative;z-index:4;">
        <img src="${MINANG_ASSETS.emblem}" alt="" style="width:58px;margin-bottom:8px;" />
        <div class="closing-thanks reveal">Terima Kasih</div>
        <p style="font-size:12px;color:var(--muted);line-height:1.65;max-width:290px;margin:10px auto 14px;">Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.</p>
        <div style="font-size:12px;color:var(--ink);margin-bottom:4px;">Kami Yang Berbahagia</div>
        <div style="font-family:var(--font-serif);font-size:28px;font-weight:700;color:var(--primary);letter-spacing:0.08em;">${esc(data.groomName)} &amp; ${esc(data.brideName)}</div>
        ${data.creditText ? `<p style="font-size:10px;color:var(--muted);margin-top:16px;">${esc(data.creditText)}</p>` : ''}
      </div>
    </section>
  </main>

  ${buildSharedWidgetsHTML(data, ctx)}
  <script>
    ${buildSharedWidgetsJS(data, ctx, options.previewGuest)}
    (function() {
      document.getElementById('minang-open-btn')?.addEventListener('click', () => {
        document.getElementById('minang-cover')?.classList.add('dismissed');
        document.body.classList.remove('locked');
        setTimeout(() => { document.body.classList.add('opened'); }, 180);
        window.__startWeddingExperience?.();
      });

      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('in'); });
      }, { threshold: 0.14 });
      document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

      document.getElementById('minang-gift-btn')?.addEventListener('click', () => {
        document.getElementById('minang-gift-acc')?.classList.toggle('open');
      });
    })();
  </script>
</body>
</html>`;
}
