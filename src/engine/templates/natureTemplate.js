import {
  esc,
  resolveCommonContext,
  SHARED_WIDGETS_CSS,
  buildSharedWidgetsHTML,
  buildSharedWidgetsJS,
} from '../sharedBlocks';

const BRANCH_SVG = `<svg viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M210 10 C155 42 108 82 42 162" stroke="#536352" stroke-width="2.4" stroke-linecap="round" opacity="0.72"/>
  <path d="M168 38 C135 28 112 36 96 52" stroke="#5c6d5a" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
  <path d="M124 76 C152 78 176 92 192 114" stroke="#5c6d5a" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
  <ellipse cx="146" cy="28" rx="18" ry="8" fill="#7c8f78" opacity="0.72" transform="rotate(-18 146 28)"/>
  <ellipse cx="114" cy="44" rx="17" ry="7.5" fill="#687c65" opacity="0.72" transform="rotate(-40 114 44)"/>
  <ellipse cx="176" cy="58" rx="20" ry="8.5" fill="#899c85" opacity="0.68" transform="rotate(24 176 58)"/>
  <ellipse cx="92" cy="96" rx="19" ry="8" fill="#70846d" opacity="0.72" transform="rotate(-32 92 96)"/>
  <ellipse cx="148" cy="92" rx="18" ry="8" fill="#92a58e" opacity="0.65" transform="rotate(34 148 92)"/>
  <ellipse cx="64" cy="132" rx="18" ry="7.5" fill="#7d9079" opacity="0.68" transform="rotate(-24 64 132)"/>
  <ellipse cx="116" cy="128" rx="15" ry="6.5" fill="#637660" opacity="0.68" transform="rotate(42 116 128)"/>
  <circle cx="132" cy="64" r="11" fill="#f3d6cc" opacity="0.88"/>
  <circle cx="132" cy="64" r="4.5" fill="#e2b46e"/>
  <circle cx="88" cy="118" r="9.5" fill="#f7eee6" opacity="0.9"/>
  <circle cx="88" cy="118" r="3.8" fill="#d9ae6b"/>
  <circle cx="172" cy="86" r="8" fill="#f5dfd6" opacity="0.85"/>
  <circle cx="172" cy="86" r="3.2" fill="#e2b46e"/>
</svg>`;

const CORNER_FILIGREE = `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
  <path d="M4 60V12C4 7.6 7.6 4 12 4H60"/>
  <path d="M12 52V18C12 14.7 14.7 12 18 12H52" opacity="0.7"/>
  <path d="M4 28H20C24.4 28 28 24.4 28 20V4" opacity="0.55"/>
  <circle cx="20" cy="20" r="2.5" fill="currentColor" opacity="0.85"/>
</svg>`;

const DAMASK_DIVIDER = `<svg viewBox="0 0 180 28" width="140" height="22" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
  <line x1="0" y1="14" x2="62" y2="14" opacity="0.55"/>
  <line x1="118" y1="14" x2="180" y2="14" opacity="0.55"/>
  <path d="M90 3 C96 10 104 12 112 14 C104 16 96 18 90 25 C84 18 76 16 68 14 C76 12 84 10 90 3 Z" fill="currentColor" fill-opacity="0.18"/>
  <circle cx="90" cy="14" r="3" fill="currentColor"/>
</svg>`;

export function generateNatureTemplate(data, options = { mode: 'preview' }) {
  const ctx = resolveCommonContext(data, options);
  const { theme, font, t, photos, heroPhotoSrc, dateParts, gInit, bInit, ogImageUrl, pageTitle, ogDesc } = ctx;
  const events = Array.isArray(data.events) ? data.events : [];

  // Gunakan palet khas Botanical Sage Nature jika user pakai tema default/sage,
  // tetap menghormati tema gelap mewah jika user memilih tema dark (Obsidian / Emerald / Aurora)
  const useCustomTheme = data.themeId && !['wine', 'sage'].includes(data.themeId);
  const sage = useCustomTheme ? theme.primary : '#5f6c5e';
  const sageDark = useCustomTheme ? theme.primaryDark : '#2d352e';
  const stone = useCustomTheme ? (theme.isDark ? theme.ivory : theme.blush) : '#e2dfd8';
  const stoneSoft = useCustomTheme ? theme.ivory : '#eceae4';
  const ink = useCustomTheme && theme.isDark ? theme.textDark : '#232b24';
  const bronze = useCustomTheme ? theme.gold : '#9a8445';
  const amber = useCustomTheme ? theme.gold : '#d9ae6b';

  const photoBg1 = photos[0]?.src || heroPhotoSrc;
  const photoBg2 = photos[1]?.src || photoBg1;
  const photoBg3 = photos[2]?.src || photoBg1;
  const photoBgClose = photos[photos.length - 1]?.src || heroPhotoSrc;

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
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Great+Vibes&family=Raleway:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet" />
  <link href="${font.googleUrl}" rel="stylesheet" />
  <style>
    :root {
      --primary: ${sage};
      --primary-dark: ${sageDark};
      --primary-light: #768574;
      --stone: ${stone};
      --stone-soft: ${stoneSoft};
      --ink: ${ink};
      --gold: ${bronze};
      --gold-light: #f3dfb0;
      --amber: ${amber};
      --font-serif: 'Cormorant Garamond', ${font.serif};
      --font-script: 'Great Vibes', cursive;
      --font-sans: 'Raleway', ${font.sans};
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
    html, body {
      min-height: 100%; background: var(--stone-soft); color: var(--ink);
      font-family: var(--font-sans); overflow-x: hidden; scroll-behavior: smooth;
    }
    body.locked { overflow: hidden; height: 100svh; }

    /* Ambient falling florets overlay */
    #floret-layer {
      position: fixed; inset: 0; pointer-events: none; z-index: 250; overflow: hidden;
    }
    .floret {
      position: absolute; top: -24px; color: rgba(255, 255, 255, 0.7);
      font-size: 13px; animation: floretFall linear infinite; user-select: none;
    }
    @keyframes floretFall {
      0% { transform: translateY(-20px) translateX(0) rotate(0deg); opacity: 0; }
      12% { opacity: 0.75; }
      88% { opacity: 0.65; }
      100% { transform: translateY(108vh) translateX(28px) rotate(180deg); opacity: 0; }
    }

    /* ===== 1. COVER GATE (100svh WATERCOLOR BOTANICAL) ===== */
    #nature-cover {
      position: fixed; inset: 0; z-index: 500;
      background:
        radial-gradient(circle at 20% 25%, rgba(255,255,255,0.7), transparent 55%),
        radial-gradient(circle at 82% 75%, rgba(95,108,94,0.22), transparent 58%),
        linear-gradient(160deg, #eae8e2 0%, #d4d6ce 55%, #bcc2b7 100%);
      display: flex; flex-direction: column; align-items: center; justify-content: space-between;
      padding: 58px 26px 64px; text-align: center; overflow: hidden;
      transition: opacity 0.9s ease, transform 1s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.9s ease;
    }
    #nature-cover.dismissed { opacity: 0; transform: scale(1.06); visibility: hidden; pointer-events: none; }
    .cover-photo-blur {
      position: absolute; inset: -16px; background-size: cover; background-position: center;
      filter: blur(12px) saturate(0.65); opacity: 0.24; pointer-events: none;
    }
    .branch-tr { position: absolute; top: -18px; right: -22px; width: 205px; pointer-events: none; animation: swayBranch 7s ease-in-out infinite; }
    .branch-bl { position: absolute; bottom: -22px; left: -24px; width: 215px; transform: rotate(180deg); pointer-events: none; animation: swayBranch 8s ease-in-out infinite reverse; }
    @keyframes swayBranch {
      0%, 100% { filter: drop-shadow(0 6px 12px rgba(35,43,36,0.1)); }
      50% { filter: drop-shadow(0 10px 16px rgba(35,43,36,0.16)); }
    }

    .cover-monogram {
      position: relative; z-index: 2; margin-top: auto; margin-bottom: auto;
      font-family: var(--font-serif); color: #232b24; line-height: 0.92;
      display: flex; align-items: center; justify-content: center; gap: 6px;
    }
    .cover-monogram span { font-size: clamp(78px, 24vw, 108px); font-weight: 400; letter-spacing: -0.02em; }
    .cover-monogram .slash { font-size: clamp(54px, 16vw, 72px); font-weight: 300; opacity: 0.55; transform: translateY(8px); }
    .cover-subline {
      position: relative; z-index: 2; margin-top: -12px; margin-bottom: 22px;
      font-size: 11px; letter-spacing: 0.34em; text-transform: uppercase; color: #394438; font-weight: 500;
    }

    .cover-guest-wrap { position: relative; z-index: 2; margin-bottom: 18px; }
    .cover-guest-wrap small { display: block; font-family: var(--font-serif); font-style: italic; font-size: 13px; color: #3f4a3f; margin-bottom: 4px; }
    .cover-guest-wrap strong { font-size: 16px; font-weight: 700; color: #1f2720; letter-spacing: 0.04em; }

    .btn-open-nature {
      position: relative; z-index: 2;
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 12px 26px; border-radius: 7px;
      background: var(--amber); color: #ffffff;
      border: 1px solid rgba(255,255,255,0.88);
      font-family: var(--font-sans); font-size: 13px; font-weight: 700; font-style: italic;
      letter-spacing: 0.06em; cursor: pointer;
      box-shadow: 0 10px 24px rgba(35,43,36,0.22);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .btn-open-nature:active { transform: scale(0.96); }

    /* ===== MAIN CONTAINER ===== */
    main {
      max-width: 480px; margin: 0 auto; overflow-x: hidden;
      background: var(--stone-soft); box-shadow: 0 0 50px rgba(0,0,0,0.08);
    }

    /* Scroll reveal transitions */
    .reveal { opacity: 0; transform: translateY(38px); transition: opacity 1.1s ease, transform 1.1s cubic-bezier(0.22, 1, 0.36, 1); }
    .reveal-l { opacity: 0; transform: translateX(-34px); transition: opacity 1.1s ease, transform 1.1s cubic-bezier(0.22, 1, 0.36, 1); }
    .reveal-r { opacity: 0; transform: translateX(34px); transition: opacity 1.1s ease, transform 1.1s cubic-bezier(0.22, 1, 0.36, 1); }
    .reveal.in, .reveal-l.in, .reveal-r.in { opacity: 1; transform: translate(0, 0); }

    /* ===== 2. HERO (CLASSICAL STONE BORDER + BAROQUE FRAME) ===== */
    .hero-nature {
      position: relative; min-height: 100svh; padding: 54px 28px 46px;
      display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
      background:
        linear-gradient(180deg, rgba(226,223,216,0.88) 0%, rgba(210,213,204,0.82) 100%);
      overflow: hidden;
    }
    .hero-stone-border {
      position: absolute; inset: 14px; pointer-events: none;
      border: 6px double rgba(95,108,94,0.34);
      box-shadow: inset 0 0 0 2px rgba(255,255,255,0.45);
    }
    .hero-branch-tr { position: absolute; top: -10px; right: -16px; width: 148px; opacity: 0.85; pointer-events: none; }
    .hero-branch-bl { position: absolute; bottom: -12px; left: -16px; width: 148px; transform: rotate(180deg); opacity: 0.85; pointer-events: none; }

    .hero-kicker {
      position: relative; z-index: 2;
      font-family: var(--font-serif); font-size: 13px; letter-spacing: 0.28em; text-transform: uppercase;
      color: #2f382f; margin-bottom: 18px;
    }
    /* Ornate baroque-inspired sculpted picture frame */
    .baroque-frame {
      position: relative; z-index: 2;
      width: min(246px, 68vw); aspect-ratio: 3 / 4;
      padding: 14px;
      background: linear-gradient(145deg, #c9cec4 0%, #8f988b 45%, #aeb5a8 100%);
      border-radius: 18px;
      box-shadow:
        0 18px 36px rgba(35,43,36,0.24),
        inset 0 2px 4px rgba(255,255,255,0.65),
        inset 0 -3px 8px rgba(35,43,36,0.28);
      border: 1.5px solid #e7e5de;
    }
    .baroque-frame::before {
      content: ''; position: absolute; inset: 5px; border-radius: 13px;
      border: 1px dashed rgba(255,255,255,0.58); pointer-events: none;
    }
    .baroque-frame img {
      width: 100%; height: 100%; object-fit: cover; border-radius: 9px; display: block;
      border: 2px solid #f7f6f2;
    }
    .hero-names {
      position: relative; z-index: 2; margin-top: 22px;
      font-family: var(--font-serif); font-size: clamp(32px, 9.5vw, 42px);
      font-weight: 600; color: var(--gold); letter-spacing: 0.04em; line-height: 1.15;
    }
    .hero-date {
      position: relative; z-index: 2; margin-top: 8px;
      font-size: 12.5px; font-style: italic; letter-spacing: 0.14em; color: #3d473c;
    }

    /* ===== SAGE BAND (Profile, Live/Quote, Gift, Footer) ===== */
    .sage-band {
      position: relative; background: var(--primary); color: #f6f6f1;
      padding: 64px 26px; text-align: center; overflow: hidden;
    }
    .filigree {
      position: absolute; width: 48px; height: 48px; color: rgba(255,255,255,0.55); pointer-events: none;
    }
    .filigree.tl { top: 14px; left: 14px; }
    .filigree.tr { top: 14px; right: 14px; transform: scaleX(-1); }
    .filigree.bl { bottom: 14px; left: 14px; transform: scaleY(-1); }
    .filigree.br { bottom: 14px; right: 14px; transform: scale(-1); }

    .damask-wrap { color: rgba(255,255,255,0.82); display: flex; justify-content: center; margin-bottom: 16px; }
    .sage-intro { font-size: 12px; line-height: 1.75; color: rgba(246,246,241,0.9); max-width: 310px; margin: 0 auto 30px; }

    .profile-block { display: flex; flex-direction: column; align-items: center; }
    .profile-rect {
      width: 196px; aspect-ratio: 3 / 4; padding: 6px;
      border: 1px solid var(--amber); background: rgba(255,255,255,0.08);
      margin-bottom: 14px;
    }
    .profile-rect img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .profile-name { font-family: var(--font-serif); font-size: 28px; font-weight: 500; color: #ffffff; letter-spacing: 0.04em; }
    .profile-parent { font-size: 11.5px; color: rgba(246,246,241,0.85); line-height: 1.6; margin-top: 6px; max-width: 260px; }
    .amp-divider {
      display: flex; align-items: center; justify-content: center; gap: 14px;
      margin: 26px 0; color: var(--amber); font-family: var(--font-serif); font-size: 32px; font-style: italic;
    }
    .amp-divider::before, .amp-divider::after { content: ''; width: 42px; height: 1px; background: var(--amber); opacity: 0.7; }

    /* ===== 3. EVENTS & COUNTDOWN (FULL-BLEED PHOTO + FROSTED GLASS) ===== */
    .photo-band {
      position: relative; padding: 64px 20px; text-align: center; color: #ffffff; overflow: hidden;
    }
    .photo-band-bg {
      position: absolute; inset: 0; background-size: cover; background-position: center;
      filter: brightness(0.58);
    }
    .photo-band-shade {
      position: absolute; inset: 0;
      background: linear-gradient(180deg, rgba(35,43,36,0.48) 0%, rgba(35,43,36,0.62) 100%);
    }
    .photo-band-inner { position: relative; z-index: 2; }

    .glass-event-card {
      background: rgba(95, 108, 94, 0.42);
      backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(255,255,255,0.34);
      border-radius: 10px; overflow: hidden;
      margin-bottom: 18px; text-align: left;
      box-shadow: 0 14px 32px rgba(0,0,0,0.22);
    }
    .gec-body { display: grid; grid-template-columns: 74px 1fr; gap: 12px; padding: 20px 18px; align-items: center; }
    .gec-date-col {
      border-right: 1px solid rgba(255,255,255,0.38); padding-right: 12px;
      text-align: center; font-family: var(--font-serif); line-height: 1.05;
    }
    .gec-date-col strong { display: block; font-size: 30px; font-weight: 600; color: #fff; }
    .gec-date-col span { display: block; font-size: 13px; letter-spacing: 0.14em; color: rgba(255,255,255,0.88); margin-top: 2px; }
    .gec-info h3 { font-family: var(--font-serif); font-size: 20px; letter-spacing: 0.08em; text-transform: uppercase; color: #fff; margin-bottom: 6px; }
    .gec-info p { font-size: 11.5px; line-height: 1.55; color: rgba(255,255,255,0.92); }
    .gec-rule { height: 1px; background: rgba(255,255,255,0.4); margin: 8px 0; }
    .gec-maps-bar {
      display: flex; align-items: center; justify-content: center; gap: 6px;
      padding: 10px; background: var(--primary); color: #fff;
      font-size: 11.5px; font-weight: 600; letter-spacing: 0.08em; text-decoration: none;
    }

    .cd-heading { font-family: var(--font-serif); font-size: 24px; color: #fff; margin: 28px 0 14px; letter-spacing: 0.04em; }
    .cd-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .cd-tile {
      background: rgba(95,108,94,0.48); backdrop-filter: blur(8px);
      border: 1px solid rgba(255,255,255,0.34); border-radius: 8px;
      padding: 12px 4px; text-align: center;
    }
    .cd-tile strong { display: block; font-family: var(--font-serif); font-size: 26px; color: #fff; line-height: 1.05; }
    .cd-tile span { font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(255,255,255,0.88); }

    .btn-amber {
      display: inline-flex; align-items: center; justify-content: center; gap: 7px;
      padding: 10px 20px; border-radius: 6px;
      background: var(--amber); color: #ffffff;
      border: 1px solid rgba(255,255,255,0.7);
      font-size: 12px; font-weight: 600; letter-spacing: 0.05em;
      cursor: pointer; text-decoration: none;
    }

    /* ===== 4. LIVE & QUOTES (SPLIT ALIGNMENT) ===== */
    .split-right { text-align: right; margin-bottom: 36px; }
    .split-left { text-align: left; }
    .split-title { font-family: var(--font-serif); font-size: 30px; color: #fff; margin-bottom: 10px; }
    .split-copy { font-size: 12px; line-height: 1.75; color: rgba(246,246,241,0.9); margin-bottom: 14px; }
    .quote-attr {
      display: inline-flex; align-items: center; gap: 10px;
      font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--amber); font-weight: 600;
    }
    .quote-attr::before, .quote-attr::after { content: ''; width: 22px; height: 1px; background: var(--amber); }

    /* ===== 5. GALLERY CAROUSEL + THUMBNAIL STRIP ===== */
    .gallery-band { background: var(--stone-soft); padding: 48px 0 54px; text-align: center; }
    .gallery-main {
      position: relative; width: 100%; aspect-ratio: 4 / 5; background: #1e241e; overflow: hidden;
    }
    .gallery-main img { width: 100%; height: 100%; object-fit: cover; display: block; cursor: pointer; }
    .gal-arrow {
      position: absolute; top: 50%; transform: translateY(-50%);
      width: 34px; height: 34px; border-radius: 50%; border: none;
      background: rgba(0,0,0,0.42); color: #fff; font-size: 18px; cursor: pointer;
    }
    .gal-arrow.prev { left: 10px; }
    .gal-arrow.next { right: 10px; }
    .gal-cap {
      padding: 10px 18px; font-family: var(--font-serif); font-style: italic; font-size: 13px; color: #3c463b;
    }
    .thumb-strip {
      display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; padding: 0 12px;
    }
    .thumb-strip img {
      width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 4px; cursor: pointer;
      opacity: 0.52; border: 2px solid transparent; transition: all 0.2s ease; display: block;
    }
    .thumb-strip img.active { opacity: 1; border-color: var(--primary); }

    /* ===== 6. RSVP GLASS CARD ===== */
    .mixed-head { margin-bottom: 14px; }
    .mixed-head .serif-word { font-family: var(--font-serif); font-size: 30px; letter-spacing: 0.12em; text-transform: uppercase; color: #fff; }
    .mixed-head .script-word { font-family: var(--font-script); font-size: 38px; color: #f6e7c5; margin-left: 6px; }

    .rsvp-glass {
      background: rgba(255,255,255,0.2); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.38); border-radius: 12px; padding: 20px 16px;
      text-align: left;
    }
    .rsvp-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 14px; }
    .stat-pill {
      border: 1px solid rgba(255,255,255,0.55); border-radius: 6px; padding: 6px 4px;
      text-align: center; font-size: 10px; color: #fff; letter-spacing: 0.04em;
    }
    .rsvp-glass input, .rsvp-glass select, .rsvp-glass textarea {
      width: 100%; padding: 10px 12px; border-radius: 7px; border: none;
      background: rgba(255,255,255,0.95); color: #232b24; font-family: inherit; font-size: 12.5px;
      margin-bottom: 10px; outline: none;
    }
    .rsvp-choices { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px; }
    .rsvp-choice {
      padding: 9px; border-radius: 7px; border: 1px solid rgba(255,255,255,0.65);
      background: rgba(255,255,255,0.16); color: #fff; font-size: 12px; font-weight: 600; cursor: pointer;
    }
    .rsvp-choice.active { background: var(--primary-dark); border-color: #fff; }
    .btn-submit-sage {
      padding: 10px 22px; border-radius: 6px; border: none;
      background: var(--primary-dark); color: #fff; font-size: 12.5px; font-weight: 600; cursor: pointer;
    }

    /* ===== 7. WEDDING GIFT ACCORDION ===== */
    .gift-accordion { max-height: 0; overflow: hidden; transition: max-height 0.55s cubic-bezier(0.22, 1, 0.36, 1); }
    .gift-accordion.open { max-height: 700px; margin-top: 18px; }
    .gift-white-card {
      background: #f8f8f5; color: #2d352e; border-radius: 8px;
      padding: 16px; margin-bottom: 12px; text-align: left;
      box-shadow: 0 8px 20px rgba(0,0,0,0.14);
      display: flex; justify-content: space-between; align-items: center; gap: 12px;
    }
    .gift-white-card small { display: block; font-size: 10.5px; font-weight: 700; color: var(--gold); letter-spacing: 0.14em; text-transform: uppercase; }
    .gift-white-card strong { display: block; font-family: var(--font-serif); font-size: 20px; color: #232b24; margin: 2px 0; }
    .gift-white-card span { font-size: 11px; color: #666; }
    .btn-copy-num {
      padding: 7px 12px; border-radius: 6px; border: 1px solid #bdbdb6;
      background: #fff; color: #2d352e; font-size: 11px; font-weight: 600; cursor: pointer; white-space: nowrap;
    }

    /* ===== 8. CLOSING FADE INTO SAGE ===== */
    .closing-nature {
      position: relative; min-height: 440px; padding: 64px 24px 104px;
      display: flex; flex-direction: column; align-items: center; justify-content: flex-end; text-align: center;
      color: #fff; overflow: hidden;
    }
    .closing-bg {
      position: absolute; inset: 0; background-size: cover; background-position: center;
    }
    .closing-fade {
      position: absolute; inset: 0;
      background: linear-gradient(180deg, rgba(35,43,36,0.18) 0%, rgba(95,108,94,0.72) 62%, var(--primary) 100%);
    }
    .closing-inner { position: relative; z-index: 2; }
    .closing-thanks { font-family: var(--font-serif); font-size: 28px; letter-spacing: 0.08em; margin-bottom: 4px; }
    .closing-script { font-family: var(--font-script); font-size: 42px; color: #f6e7c5; line-height: 1.1; margin-bottom: 8px; }
    .closing-family { font-size: 12px; color: rgba(255,255,255,0.9); max-width: 280px; margin: 0 auto; line-height: 1.6; }

    ${SHARED_WIDGETS_CSS}
  </style>
</head>
<body class="locked">
  <!-- Ambient falling florets -->
  <div id="floret-layer" aria-hidden="true"></div>

  <!-- 1. COVER SCREEN -->
  <div id="nature-cover">
    ${heroPhotoSrc ? `<div class="cover-photo-blur" style="background-image:url('${heroPhotoSrc}')"></div>` : ''}
    <div class="branch-tr">${BRANCH_SVG}</div>
    <div class="branch-bl">${BRANCH_SVG}</div>

    <div class="cover-monogram">
      <span>${esc(gInit)}</span>
      <span class="slash">/</span>
      <span>${esc(bInit)}</span>
    </div>
    <div class="cover-subline">${esc(data.groomName)} &amp; ${esc(data.brideName)}</div>

    <div class="cover-guest-wrap" data-guest-box style="display:none;">
      <small>Kepada yth :</small>
      <strong data-guest-name></strong>
    </div>

    <button type="button" class="btn-open-nature" id="nature-open-btn">
      ✉️ Buka Undangan
    </button>
  </div>

  <main>
    <!-- 2. HERO -->
    <section class="hero-nature">
      <div class="hero-stone-border"></div>
      <div class="hero-branch-tr">${BRANCH_SVG}</div>
      <div class="hero-branch-bl">${BRANCH_SVG}</div>

      <div class="hero-kicker reveal">${esc(t.coverSubtitle)}</div>
      <div class="baroque-frame reveal">
        ${heroPhotoSrc ? `<img src="${heroPhotoSrc}" alt="${esc(data.groomName)} & ${esc(data.brideName)}" />` : ''}
      </div>
      <h1 class="hero-names reveal">${esc(data.groomName)} &amp; ${esc(data.brideName)}</h1>
      <div class="hero-date reveal">${esc(data.weddingDayLabel)}, ${esc(data.weddingDateDisplay)}</div>
    </section>

    <!-- 3. GREETING & PROFILE (SAGE BAND) -->
    <section class="sage-band">
      <div class="filigree tl">${CORNER_FILIGREE}</div>
      <div class="filigree tr">${CORNER_FILIGREE}</div>
      <div class="filigree bl">${CORNER_FILIGREE}</div>
      <div class="filigree br">${CORNER_FILIGREE}</div>

      <div class="damask-wrap reveal">${DAMASK_DIVIDER}</div>
      <p class="sage-intro reveal">${esc(t.inviteLine)}</p>

      <div class="profile-block reveal-r">
        <div class="profile-rect"><img src="${photoBg2}" alt="${esc(data.brideName)}" loading="lazy" /></div>
        <h2 class="profile-name">${esc(data.brideName)}</h2>
        <p class="profile-parent">${esc(t.daughterOf)}<br/>${esc(data.brideFather)} &amp; ${esc(data.brideMother)}</p>
      </div>

      <div class="amp-divider reveal">&amp;</div>

      <div class="profile-block reveal-l">
        <div class="profile-rect"><img src="${photoBg1}" alt="${esc(data.groomName)}" loading="lazy" /></div>
        <h2 class="profile-name">${esc(data.groomName)}</h2>
        <p class="profile-parent">${esc(t.sonOf)}<br/>${esc(data.groomFather)} &amp; ${esc(data.groomMother)}</p>
      </div>
    </section>

    <!-- 4. EVENTS & COUNTDOWN (FULL-BLEED PHOTO + FROSTED GLASS) -->
    <section class="photo-band">
      <div class="photo-band-bg" style="background-image:url('${photoBg3}')"></div>
      <div class="photo-band-shade"></div>
      <div class="photo-band-inner">
        ${(events.length > 0 ? events : [{
          name: data.ceremonyName,
          dayDate: `${data.weddingDayLabel}, ${data.weddingDateDisplay}`,
          time: data.ceremonyTime,
          place: `${data.venueName}, ${data.venueAddress}`,
          dressCode: data.dressCodeReception,
        }]).map((ev) => `
          <div class="glass-event-card reveal">
            <div class="gec-body">
              <div class="gec-date-col">
                <strong>${esc(dateParts.dayNum)}</strong>
                <span>${esc(dateParts.monthNum)}</span>
                <span>${esc(dateParts.year.slice(-2))}</span>
              </div>
              <div class="gec-info">
                <h3>${esc(ev.name)}</h3>
                <p>${esc(ev.dayDate)}<br/>${esc(ev.time)}</p>
                <div class="gec-rule"></div>
                <p><strong>Lokasi:</strong> ${esc(ev.place)}${ev.dressCode ? `<br/><strong>Dress Code:</strong> ${esc(ev.dressCode)}` : ''}</p>
              </div>
            </div>
            <a class="gec-maps-bar" href="${esc(data.mapsUrl)}" target="_blank" rel="noopener noreferrer">
              📍 Open Google Maps
            </a>
          </div>
        `).join('')}

        <h2 class="cd-heading reveal">Hitung Mundur Acara</h2>
        <div class="cd-grid reveal">
          <div class="cd-tile"><strong id="cd-d">00</strong><span>${esc(t.days)}</span></div>
          <div class="cd-tile"><strong id="cd-h">00</strong><span>${esc(t.hours)}</span></div>
          <div class="cd-tile"><strong id="cd-m">00</strong><span>${esc(t.minutes)}</span></div>
          <div class="cd-tile"><strong id="cd-s">00</strong><span>${esc(t.seconds)}</span></div>
        </div>

        <button type="button" class="btn-amber reveal" id="btn-calendar" style="margin-top:16px;">
          📅 ${esc(t.saveCalendar)}
        </button>
      </div>
    </section>

    <!-- 5. LIVE STREAMING & QUOTES -->
    ${(data.enableLivestream && data.livestreamUrl) || data.quoteText ? `
    <section class="sage-band">
      <div class="filigree tl">${CORNER_FILIGREE}</div>
      <div class="filigree br">${CORNER_FILIGREE}</div>

      ${data.enableLivestream && data.livestreamUrl ? `
      <div class="split-right reveal-r">
        <h2 class="split-title">Wedding Live</h2>
        <p class="split-copy">Bagi keluarga dan sahabat yang berhalangan hadir secara langsung, Anda dapat menyaksikan momen bahagia kami melalui siaran langsung:</p>
        <a class="btn-amber" href="${esc(data.livestreamUrl)}" target="_blank" rel="noopener noreferrer">📺 ${esc(data.livestreamPlatform || 'Tonton Live')}</a>
      </div>` : ''}

      ${data.quoteText ? `
      <div class="split-left reveal-l">
        <h2 class="split-title">Quotes</h2>
        <p class="split-copy" style="font-family:var(--font-serif);font-style:italic;font-size:15px;">“${esc(data.quoteText)}”</p>
        ${data.quoteSource ? `<div class="quote-attr">${esc(data.quoteSource)}</div>` : ''}
      </div>` : ''}
    </section>` : ''}

    <!-- 6. PHOTO GALLERY + THUMBNAIL STRIP -->
    ${photos.length > 0 ? `
    <section class="gallery-band">
      <div style="font-family:var(--font-serif);font-size:28px;color:#232b24;margin-bottom:14px;">Our Gallery</div>
      <div class="gallery-main">
        <img id="nat-gal-img" src="${photos[0].src}" alt="Gallery" data-lightbox="${photos[0].src}" data-caption="${esc(photos[0].caption || '')}" />
        <button type="button" class="gal-arrow prev" id="nat-gal-prev" aria-label="Sebelumnya">‹</button>
        <button type="button" class="gal-arrow next" id="nat-gal-next" aria-label="Berikutnya">›</button>
      </div>
      <div class="gal-cap" id="nat-gal-cap">${esc(photos[0].caption || `${data.groomName} & ${data.brideName}`)}</div>
      <div class="thumb-strip" id="nat-thumbs">
        ${photos.slice(0, 8).map((p, idx) => `
          <img src="${p.src}" data-idx="${idx}" data-cap="${esc(p.caption || '')}" class="${idx === 0 ? 'active' : ''}" alt="Thumb ${idx + 1}" loading="lazy" />
        `).join('')}
      </div>
    </section>` : ''}

    <!-- 7. RSVP & UCAPAN (FROSTED GLASS) -->
    ${data.enableRsvp && data.rsvpWhatsapp ? `
    <section class="photo-band">
      <div class="photo-band-bg" style="background-image:url('${photoBg2}')"></div>
      <div class="photo-band-shade"></div>
      <div class="photo-band-inner">
        <div class="mixed-head reveal">
          <span class="serif-word">RSVP</span>
          <span class="script-word">Ucapan</span>
        </div>
        <div class="rsvp-glass reveal">
          <div class="rsvp-stats">
            <div class="stat-pill">Hadir</div>
            <div class="stat-pill">Tidak Hadir</div>
            <div class="stat-pill">Doa Terbaik</div>
          </div>
          <form id="rsvp-form">
            <input id="rsvp-name" type="text" required placeholder="${esc(t.rsvpNamePlaceholder)}" />
            <div class="rsvp-choices">
              <button type="button" class="rsvp-choice active" data-status="${esc(t.rsvpAttendYes)}">✓ ${esc(t.rsvpAttendYes)}</button>
              <button type="button" class="rsvp-choice" data-status="${esc(t.rsvpAttendNo)}">✕ ${esc(t.rsvpAttendNo)}</button>
            </div>
            <select id="rsvp-guests"><option value="1">1 ${esc(t.rsvpGuestsLabel)}</option><option value="2" selected>2 ${esc(t.rsvpGuestsLabel)}</option><option value="3">3 ${esc(t.rsvpGuestsLabel)}</option></select>
            <textarea id="rsvp-msg" rows="3" placeholder="${esc(t.rsvpMessagePlaceholder)}"></textarea>
            <button type="submit" class="btn-submit-sage">Kirim via WhatsApp</button>
          </form>
        </div>
      </div>
    </section>` : ''}

    <!-- 8. WEDDING GIFT (ACCORDION) -->
    ${data.enableGift && (data.giftAccounts?.length > 0 || data.giftAddress) ? `
    <section class="sage-band">
      <div class="filigree tl">${CORNER_FILIGREE}</div>
      <div class="filigree tr">${CORNER_FILIGREE}</div>
      <div class="filigree bl">${CORNER_FILIGREE}</div>
      <div class="filigree br">${CORNER_FILIGREE}</div>

      <div class="mixed-head reveal">
        <div class="serif-word" style="letter-spacing:0.22em;font-size:24px;">WEDDING</div>
        <div class="script-word" style="color:var(--amber);font-size:44px;margin-top:-10px;">Gift</div>
      </div>
      <p class="sage-intro reveal" style="margin-bottom:18px;">${esc(t.giftSubtitle)}</p>

      <button type="button" class="btn-amber reveal" id="gift-toggle-btn">
        🎁 Wedding Gift
      </button>

      <div class="gift-accordion" id="gift-accordion">
        ${(data.giftAccounts || []).map((a) => `
          <div class="gift-white-card">
            <div>
              <small>${esc(a.bank)}</small>
              <strong>${esc(a.accountNumber)}</strong>
              <span>a.n. ${esc(a.accountHolder)}</span>
            </div>
            <button type="button" class="btn-copy-num" data-copy="${esc(a.accountNumber)}">Copy Number</button>
          </div>
        `).join('')}
        ${data.giftAddress ? `
          <div class="gift-white-card">
            <div>
              <small>${esc(t.giftAddressLabel)}</small>
              <span style="display:block;color:#2d352e;margin-top:4px;line-height:1.45;">${esc(data.giftAddress)}</span>
            </div>
            <button type="button" class="btn-copy-num" data-copy="${esc(data.giftAddress)}">Copy</button>
          </div>
        ` : ''}
      </div>
    </section>` : ''}

    <!-- 9. CLOSING & FOOTER -->
    <section class="closing-nature">
      <div class="closing-bg" style="background-image:url('${photoBgClose}')"></div>
      <div class="closing-fade"></div>
      <div class="closing-inner reveal">
        <div class="closing-thanks">Terimakasih</div>
        <div class="closing-script">Kami Yang Berbahagia</div>
        <p class="closing-family">${esc(data.closingText || `${data.groomName} & ${data.brideName}`)}</p>
        ${data.creditText ? `<p style="font-size:10px;opacity:0.72;margin-top:22px;letter-spacing:0.12em;">${esc(data.creditText)}</p>` : ''}
      </div>
    </section>
  </main>

  ${buildSharedWidgetsHTML(data, ctx)}
  <script>
    ${buildSharedWidgetsJS(data, ctx, options.previewGuest)}
    (function() {
      // Ambient falling florets
      const layer = document.getElementById('floret-layer');
      const glyphs = ['❅', '❆', '❄', '✿'];
      if (layer) {
        for (let i = 0; i < 14; i++) {
          const el = document.createElement('span');
          el.className = 'floret';
          el.textContent = glyphs[i % glyphs.length];
          el.style.left = (Math.random() * 100).toFixed(1) + '%';
          el.style.fontSize = (9 + Math.random() * 7).toFixed(0) + 'px';
          el.style.animationDuration = (9 + Math.random() * 8).toFixed(1) + 's';
          el.style.animationDelay = (-Math.random() * 12).toFixed(1) + 's';
          layer.appendChild(el);
        }
      }

      // Open Cover
      document.getElementById('nature-open-btn')?.addEventListener('click', () => {
        document.getElementById('nature-cover')?.classList.add('dismissed');
        document.body.classList.remove('locked');
        window.__startWeddingExperience?.();
      });

      // Scroll reveal observer
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting) en.target.classList.add('in');
        });
      }, { threshold: 0.14 });
      document.querySelectorAll('.reveal, .reveal-l, .reveal-r').forEach(el => obs.observe(el));

      // Gallery Carousel + Thumbnails
      const mainImg = document.getElementById('nat-gal-img');
      const capEl = document.getElementById('nat-gal-cap');
      const thumbs = Array.from(document.querySelectorAll('#nat-thumbs img'));
      let gIdx = 0;
      function showPhoto(i) {
        if (!thumbs.length || !mainImg) return;
        gIdx = (i + thumbs.length) % thumbs.length;
        const src = thumbs[gIdx].src;
        const cap = thumbs[gIdx].getAttribute('data-cap') || '';
        mainImg.src = src;
        mainImg.setAttribute('data-lightbox', src);
        mainImg.setAttribute('data-caption', cap);
        if (capEl) capEl.textContent = cap;
        thumbs.forEach((t, ti) => t.classList.toggle('active', ti === gIdx));
      }
      thumbs.forEach((t, i) => t.addEventListener('click', () => showPhoto(i)));
      document.getElementById('nat-gal-prev')?.addEventListener('click', () => showPhoto(gIdx - 1));
      document.getElementById('nat-gal-next')?.addEventListener('click', () => showPhoto(gIdx + 1));

      // Wedding Gift Accordion
      const giftBtn = document.getElementById('gift-toggle-btn');
      const giftAcc = document.getElementById('gift-accordion');
      giftBtn?.addEventListener('click', () => {
        giftAcc?.classList.toggle('open');
      });
    })();
  </script>
</body>
</html>`;
}
