import { THEME_PRESETS, LANG_DICT, FONT_PAIRINGS } from '../data/defaultData';
import { CHIBI_3D_ASSETS } from '../data/chibiAssets';
import {
  createRoseSvgUri,
  createMelatiGarlandSvgUri,
  createEventAtmosphereUri,
  createMapSvgUri,
} from './floralAssets';

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getInitials(groom, bride) {
  const g = (groom || 'H').trim().charAt(0).toUpperCase();
  const b = (bride || 'E').trim().charAt(0).toUpperCase();
  return { g, b };
}

function getEventIconSvg(type) {
  switch (type) {
    case 'lamaran':
      return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l2.4 4.8L20 9l-4 3.9.9 5.5L12 15.8 7.1 18.4 8 12.9 4 9l5.6-1.2z"/></svg>`;
    case 'siraman':
      return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2.5C12 2.5 6 9.2 6 14a6 6 0 0012 0c0-4.8-6-11.5-6-11.5z"/></svg>`;
    case 'pengajian':
      return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>`;
    case 'midodareni':
      return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3c1.5 2 2 3.5 2 5a2 2 0 11-4 0c0-1.5.5-3 2-5z"/><rect x="9" y="11" width="6" height="10" rx="1.5"/></svg>`;
    default:
      return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="9" cy="13" r="5"/><circle cx="15" cy="13" r="5"/><path d="M12 5l1.5 2.5h-3L12 5z"/></svg>`;
  }
}

function parseDateParts(isoDate) {
  const parts = (isoDate || '2027-02-13').split('-');
  const year = parts[0] || '2027';
  const monthIdx = Math.max(0, Math.min(11, (parseInt(parts[1], 10) || 2) - 1));
  const day = String(parseInt(parts[2], 10) || 13);
  const monthsId = ['JANUARI', 'FEBRUARI', 'MARET', 'APRIL', 'MEI', 'JUNI', 'JULI', 'AGUSTUS', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DESEMBER'];
  const monthsEn = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
  return {
    year,
    monthNum: String(monthIdx + 1).padStart(2, '0'),
    dayNum: day.padStart(2, '0'),
    dayRaw: day,
    monthId: monthsId[monthIdx],
    monthEn: monthsEn[monthIdx],
  };
}

function buildCharSpans(text, startDelay = 0.25) {
  return Array.from(text || '').map((ch, idx) => {
    const safe = ch === ' ' ? '&nbsp;' : esc(ch);
    const delay = (startDelay + idx * 0.055).toFixed(3);
    return `<span class="type-char" style="--d:${delay}s">${safe}</span>`;
  }).join('');
}

/**
 * Menghasilkan HTML undangan nikah interaktif lengkap (100% sesuai PDF + fitur tambahan).
 * @param {object} data - Data undangan dari generator
 * @param {object} options - { mode: 'preview' | 'zip' | 'standalone', previewGuest?: string }
 */
export function generateInvitationHTML(data, options = { mode: 'preview' }) {
  const mode = options.mode || 'preview';
  const theme = THEME_PRESETS[data.themeId] || THEME_PRESETS.wine;
  const font = FONT_PAIRINGS[data.fontId] || FONT_PAIRINGS.classic;
  const frameId = data.frameId || 'arch';
  const particleMode = data.particleMode || 'petals';
  const t = LANG_DICT[data.language] || LANG_DICT.id;
  const { g, b } = getInitials(data.groomName, data.brideName);
  const dateParts = parseDateParts(data.weddingDateISO);
  const monthLabel = data.language === 'en' ? dateParts.monthEn : dateParts.monthId;

  // Resolve 3D Chibi image src
  let chibiSrc = '';
  if (data.enableChibi) {
    if (data.chibiPreset === 'custom' && data.chibiCustomDataUrl) {
      const ext = data.chibiCustomDataUrl.startsWith('data:image/gif') ? 'gif' : 'webp';
      chibiSrc = mode === 'zip' ? `./chibi.${ext}` : data.chibiCustomDataUrl;
    } else {
      const presetKey = CHIBI_3D_ASSETS[data.chibiPreset] ? data.chibiPreset : 'modern';
      chibiSrc = mode === 'zip' ? './chibi.webp' : CHIBI_3D_ASSETS[presetKey];
    }
  }

  // Resolve photo src based on export mode
  const photos = (data.photos && data.photos.length > 0 ? data.photos : []).map((p, idx) => {
    let src = p.dataUrl;
    if (mode === 'zip' && p.dataUrl && !p.dataUrl.startsWith('data:image/svg+xml')) {
      src = `./photos/${p.filename || `photo${idx + 1}.webp`}`;
    }
    return { ...p, src };
  });

  const heroIdx = Math.min(Math.max(0, data.heroPhotoIndex || 0), Math.max(0, photos.length - 1));
  const heroPhotoSrc = photos[heroIdx]?.src || '';

  // Resolve audio src based on export mode
  let audioSrc = '';
  if (data.musicMode === 'mp3' && data.musicDataUrl) {
    audioSrc = mode === 'zip' ? `./${data.musicFileName || 'song.mp3'}` : data.musicDataUrl;
  }

  // Pre-rendered lightweight floral SVGs (once!)
  const roseMainUri = createRoseSvgUri(theme, 'main');
  const roseSoftUri = createRoseSvgUri(theme, 'soft');
  const melatiUri = createMelatiGarlandSvgUri(theme);
  const mapBgUri = createMapSvgUri(theme);

  // Events list
  const events = Array.isArray(data.events) ? data.events : [];
  const eventsWithArt = events.map((ev) => ({
    ...ev,
    bgUri: createEventAtmosphereUri(ev.atmosphere || 'akad', theme),
  }));

  // OpenGraph image URL (best effort for WhatsApp preview)
  const ogBase = (data.publishedUrl || '').replace(/\/$/, '');
  const ogImageUrl = ogBase && photos[heroIdx] && !photos[heroIdx].dataUrl?.startsWith('data:image/svg+xml')
    ? `${ogBase}/photos/${photos[heroIdx].filename || 'photo1.webp'}`
    : '';

  const pageTitle = `${data.groomName} & ${data.brideName} — ${t.coverSubtitle}`;
  const ogDesc = data.ogDescription || `${data.weddingDayLabel}, ${data.weddingDateDisplay} · ${data.venueName}`;

  // Preload list for loader
  const preloadUrls = [
    roseMainUri,
    roseSoftUri,
    melatiUri,
    mapBgUri,
    ...(chibiSrc ? [chibiSrc] : []),
    ...photos.map((p) => p.src).filter(Boolean),
    ...eventsWithArt.map((e) => e.bgUri),
  ];

  // Monogram SVG reusable helper
  const monogramSvg = `
    <svg class="monogram-ring" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 3" opacity="0.7"/>
      <circle cx="60" cy="60" r="46" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <path d="M22 60 A38 38 0 0 1 60 22" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.6"/>
      <path d="M98 60 A38 38 0 0 1 60 98" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.6"/>
    </svg>
    <span class="monogram-letters">${esc(g)}<i>&amp;</i>${esc(b)}</span>
  `;

  // Target countdown ISO string
  const timeMatch = (data.ceremonyTime || '08:00').match(/(\d{1,2})[:.](\d{2})/);
  const hh = timeMatch ? timeMatch[1].padStart(2, '0') : '08';
  const mm = timeMatch ? timeMatch[2].padStart(2, '0') : '00';
  const targetISO = `${data.weddingDateISO || '2027-02-13'}T${hh}:${mm}:00+07:00`;

  return `<!DOCTYPE html>
<html lang="${data.language === 'en' ? 'en' : 'id'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <title>${esc(pageTitle)}</title>
  <meta name="description" content="${esc(ogDesc)}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${esc(pageTitle)}" />
  <meta property="og:description" content="${esc(ogDesc)}" />
  ${ogImageUrl ? `<meta property="og:image" content="${esc(ogImageUrl)}" />` : ''}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="theme-color" content="${theme.primary}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="${font.googleUrl}" rel="stylesheet" />
  <style>
    :root {
      --primary: ${theme.primary};
      --primary-dark: ${theme.primaryDark};
      --primary-light: ${theme.primaryLight};
      --ivory: ${theme.ivory};
      --blush: ${theme.blush};
      --gold: ${theme.gold};
      --gold-light: ${theme.goldLight};
      --text-dark: ${theme.textDark};
      --text-muted: ${theme.textMuted};
      --font-serif: ${font.serif};
      --font-script: ${font.script};
      --font-sans: ${font.sans};
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }

    html, body {
      width: 100%;
      min-height: 100%;
      background: var(--ivory);
      color: var(--text-dark);
      font-family: var(--font-sans);
      overflow-x: hidden;
      scroll-behavior: smooth;
      -webkit-font-smoothing: antialiased;
    }

    body.locked { overflow: hidden; height: 100svh; }

    /* ========== 0. PRELOADER ========== */
    #loader {
      position: fixed; inset: 0; z-index: 9999;
      background: radial-gradient(circle at 50% 40%, var(--ivory), var(--blush));
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px;
      transition: opacity 0.55s ease, visibility 0.55s ease;
    }
    #loader.done { opacity: 0; visibility: hidden; pointer-events: none; }
    .loader-spinner {
      width: 44px; height: 44px; border-radius: 50%;
      border: 2px solid rgba(201,162,94,0.22);
      border-top-color: var(--primary);
      animation: spin 0.9s linear infinite;
    }
    .loader-text {
      font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase;
      color: var(--text-muted);
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    /* ========== 1. PEMBUKA: BUKU 3D BELUDRU ========== */
    #cover-stage {
      position: fixed; inset: 0; z-index: 500;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      background: radial-gradient(circle at 50% 45%, var(--ivory) 0%, var(--blush) 65%, #ead4cf 100%);
      overflow: hidden;
      perspective: 1400px;
      transition: opacity 0.9s ease 0.55s, transform 1s cubic-bezier(0.22, 1, 0.36, 1) 0.25s, visibility 0.9s ease 0.55s;
    }
    #cover-stage.opening {
      transform: scale(1.22);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    /* Mawar 3D parallax depan & belakang di pembuka (blur statis, tidak dianimasikan) */
    .cover-rose {
      position: absolute; pointer-events: none; user-select: none;
      will-change: transform;
    }
    .cover-rose.back-tl { width: 170px; top: -35px; left: -35px; filter: blur(4px); opacity: 0.6; animation: gentleSway 7s ease-in-out infinite; }
    .cover-rose.back-br { width: 190px; bottom: -45px; right: -40px; filter: blur(5px); opacity: 0.55; animation: gentleSway 8s ease-in-out infinite reverse; }
    .cover-rose.front-tr { width: 130px; top: 4%; right: -28px; filter: blur(1.5px); opacity: 0.85; z-index: 4; animation: gentleSway 6s ease-in-out infinite; }
    .cover-rose.front-bl { width: 135px; bottom: 5%; left: -30px; filter: blur(1.5px); opacity: 0.85; z-index: 4; animation: gentleSway 6.5s ease-in-out infinite reverse; }

    .book-scene {
      position: relative; z-index: 3;
      width: min(260px, 70vw);
      aspect-ratio: 3 / 4.25;
      perspective: 1300px;
      cursor: pointer;
    }
    .book-3d {
      width: 100%; height: 100%;
      position: relative;
      transform-style: preserve-3d;
      transform: rotateY(-8deg) rotateX(4deg);
      transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
      filter: drop-shadow(0 24px 32px rgba(54, 26, 32, 0.28));
    }
    .book-scene.opened .book-3d {
      transform: rotateY(0deg) rotateX(0deg) scale(1.06);
    }

    /* Halaman dalam buku */
    .book-pages {
      position: absolute; inset: 4px 4px 4px 8px;
      border-radius: 4px 12px 12px 4px;
      background: linear-gradient(90deg, #e5dacb 0%, var(--ivory) 14%, #fffdf9 100%);
      border: 1px solid rgba(201,162,94,0.35);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 20px; text-align: center;
    }
    .book-pages::after {
      content: ''; position: absolute; right: -4px; top: 4px; bottom: 4px; width: 6px;
      background: repeating-linear-gradient(180deg, #f3eadc, #f3eadc 2px, #d9cbb7 2px, #d9cbb7 4px);
      border-radius: 0 3px 3px 0;
    }

    /* Sampul depan beludru wine */
    .book-cover {
      position: absolute; inset: 0;
      transform-origin: left center;
      transform-style: preserve-3d;
      transition: transform 1.05s cubic-bezier(0.22, 1, 0.36, 1);
      border-radius: 6px 14px 14px 6px;
      background:
        radial-gradient(circle at 30% 20%, rgba(255,255,255,0.12), transparent 55%),
        radial-gradient(circle at 75% 85%, rgba(0,0,0,0.32), transparent 60%),
        linear-gradient(145deg, var(--primary-light) 0%, var(--primary) 48%, var(--primary-dark) 100%);
      box-shadow: inset 8px 0 18px rgba(0,0,0,0.32), inset -2px 0 6px rgba(231,207,157,0.22);
      display: flex; flex-direction: column; align-items: center; justify-content: space-between;
      padding: 22px 18px;
      color: var(--gold-light);
      backface-visibility: hidden;
    }
    .book-scene.opened .book-cover {
      transform: rotateY(-158deg);
    }
    .book-cover::before {
      content: ''; position: absolute; inset: 11px;
      border: 1px solid rgba(231,207,157,0.55);
      border-radius: 3px 10px 10px 3px;
      pointer-events: none;
    }
    .book-cover::after {
      content: ''; position: absolute; inset: 15px;
      border: 0.6px solid rgba(231,207,157,0.32);
      border-radius: 2px 8px 8px 2px;
      pointer-events: none;
    }
    .cover-sub {
      font-size: 8.5px; letter-spacing: 0.28em; text-transform: uppercase;
      color: var(--gold-light); opacity: 0.88; margin-top: 8px;
    }
    .cover-emblem {
      position: relative; width: 92px; height: 92px;
      display: flex; align-items: center; justify-content: center;
      color: var(--gold-light);
    }
    .monogram-ring { position: absolute; inset: 0; width: 100%; height: 100%; }
    .monogram-letters {
      font-family: var(--font-serif); font-size: 24px; font-weight: 600;
      letter-spacing: 0.06em; display: flex; align-items: center; gap: 3px;
    }
    .monogram-letters i { font-size: 16px; font-style: italic; font-weight: 400; opacity: 0.85; }
    .cover-names {
      font-family: var(--font-serif); font-size: 22px; font-style: italic;
      color: #fff6e6; text-align: center; line-height: 1.25;
      text-shadow: 0 2px 10px rgba(0,0,0,0.3);
    }
    .cover-date {
      font-size: 10px; letter-spacing: 0.26em; color: var(--gold-light); opacity: 0.85;
      margin-bottom: 6px;
    }

    .guest-pill {
      position: relative; z-index: 5; margin-top: 18px;
      padding: 8px 18px; border-radius: 999px;
      background: rgba(255,255,255,0.72);
      border: 1px solid rgba(201,162,94,0.45);
      text-align: center; max-width: 85vw;
      box-shadow: 0 6px 20px rgba(54,26,32,0.08);
    }
    .guest-pill small { display: block; font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--text-muted); }
    .guest-pill strong { font-family: var(--font-serif); font-size: 15px; color: var(--primary); }

    .tap-hint {
      position: relative; z-index: 5; margin-top: 18px;
      font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase;
      color: var(--primary); font-weight: 500;
      animation: pulseText 2.2s ease-in-out infinite;
    }
    @keyframes pulseText {
      0%, 100% { opacity: 0.55; transform: translateY(0); }
      50% { opacity: 1; transform: translateY(-2px); }
    }

    /* ========== GLOBAL FLOATING DECOR & CANVAS ========== */
    #petal-canvas {
      position: fixed; inset: 0; width: 100%; height: 100%;
      pointer-events: none; z-index: 400;
    }

    /* Untaian ronce melati di bagian atas, berayun saat scroll */
    .melati-top {
      position: fixed; top: -4px; left: 50%;
      width: min(460px, 108vw);
      transform: translateX(-50%) rotate(var(--melati-sway, 0deg));
      transform-origin: top center;
      z-index: 60; pointer-events: none; user-select: none;
      transition: transform 0.18s ease-out;
      filter: drop-shadow(0 6px 10px rgba(54,26,32,0.12));
    }

    /* Mawar 3D sudut parallax */
    .corner-rose {
      position: fixed; pointer-events: none; user-select: none; z-index: 40;
      will-change: transform;
      opacity: 0.78;
    }
    .corner-rose.left-mid { width: 110px; left: -46px; top: 38vh; }
    .corner-rose.right-low { width: 118px; right: -48px; bottom: 10vh; }

    /* ========== MAIN CONTINUOUS PAGE ========== */
    #invitation-main {
      position: relative;
      width: 100%;
      max-width: 480px;
      margin: 0 auto;
      background:
        radial-gradient(circle at 15% 18%, rgba(245,230,226,0.9), transparent 45%),
        radial-gradient(circle at 85% 45%, rgba(245,230,226,0.75), transparent 48%),
        radial-gradient(circle at 20% 78%, rgba(245,230,226,0.85), transparent 45%),
        var(--ivory);
      box-shadow: 0 0 60px rgba(54,26,32,0.08);
      overflow-x: hidden;
    }

    section {
      position: relative;
      padding: 68px 22px;
      display: flex; flex-direction: column; align-items: center; text-align: center;
    }

    .sec-kicker {
      font-size: 10px; letter-spacing: 0.28em; text-transform: uppercase;
      color: var(--gold); font-weight: 600; margin-bottom: 8px;
    }
    .sec-title {
      font-family: var(--font-serif); font-size: 30px; font-weight: 600;
      color: var(--primary); line-height: 1.2; margin-bottom: 10px;
    }
    .sec-ornament {
      width: 56px; height: 14px; margin: 4px auto 18px;
      display: flex; align-items: center; justify-content: center; gap: 6px;
      color: var(--gold);
    }
    .sec-ornament::before, .sec-ornament::after {
      content: ''; flex: 1; height: 1px; background: linear-gradient(90deg, transparent, var(--gold), transparent);
    }
    .sec-ornament span { width: 6px; height: 6px; background: var(--gold); transform: rotate(45deg); }

    /* Animasi reveal lembut tanpa animasi blur area besar */
    .reveal {
      opacity: 0; transform: translateY(18px);
      transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .reveal.in-view { opacity: 1; transform: translateY(0); }

    /* ========== 2. HALAMAN PERTAMA (100svh, pas 1 layar HP) ========== */
    #hero {
      min-height: 100svh;
      padding: 76px 22px 28px;
      justify-content: space-between;
      overflow: hidden;
    }
    .hero-arch-frame {
      position: relative;
      width: 100%; max-width: 340px;
      flex: 1;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 28px 20px 24px;
      border-radius: 190px 190px 22px 22px;
      border: 1.2px solid rgba(201,162,94,0.65);
      overflow: hidden;
      background: rgba(255,255,255,0.45);
      box-shadow: 0 18px 42px rgba(110,31,47,0.08);
    }
    .hero-arch-frame::after {
      content: ''; position: absolute; inset: 6px;
      border-radius: 184px 184px 18px 18px;
      border: 0.7px solid rgba(201,162,94,0.35);
      pointer-events: none; z-index: 2;
    }
    /* Foto #1 sebagai background lembut, blur statis, pelan-pelan zoom */
    .hero-bg-photo {
      position: absolute; inset: -10px; z-index: 0;
      background-size: cover; background-position: center;
      filter: blur(4px) saturate(0.95);
      opacity: 0.28;
      transform: scale(1);
      animation: slowZoom 18s ease-in-out infinite alternate;
      will-change: transform;
    }
    .paused .hero-bg-photo,
    .paused .scroll-arrow,
    .paused .hand-cue,
    .paused .map-pin-pulse,
    .paused .reception-shimmer {
      animation-play-state: paused !important;
    }
    @keyframes slowZoom {
      from { transform: scale(1); }
      to { transform: scale(1.1); }
    }
    .hero-bg-wash {
      position: absolute; inset: 0; z-index: 1;
      background: linear-gradient(180deg, rgba(250,245,239,0.72) 0%, rgba(250,245,239,0.52) 50%, rgba(250,245,239,0.82) 100%);
    }
    .hero-content {
      position: relative; z-index: 3;
      display: flex; flex-direction: column; align-items: center;
    }
    .hero-medal {
      position: relative; width: 64px; height: 64px;
      display: flex; align-items: center; justify-content: center;
      color: var(--gold); margin-bottom: 12px;
      background: rgba(250,245,239,0.85); border-radius: 50%;
    }
    .hero-medal .monogram-letters { font-size: 16px; color: var(--primary); }
    .hero-kicker {
      font-size: 9.5px; letter-spacing: 0.24em; text-transform: uppercase;
      color: var(--text-muted); margin-bottom: 12px;
    }
    .couple-name {
      font-family: var(--font-serif); font-size: clamp(32px, 9.5vw, 42px);
      font-weight: 600; color: var(--primary); line-height: 1.15;
    }
    .type-char {
      display: inline-block; opacity: 0; transform: translateY(8px) scale(0.96);
    }
    .hero-started .type-char {
      animation: charBlurIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      animation-delay: var(--d, 0s);
    }
    @keyframes charBlurIn {
      0% { opacity: 0; transform: translateY(8px) scale(0.94); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    .parent-line {
      font-size: 11px; color: var(--text-muted); line-height: 1.5; margin-top: 4px;
      max-width: 260px;
    }
    .parent-line strong { font-weight: 500; color: var(--text-dark); }
    .couple-amp {
      font-family: var(--font-serif); font-style: italic; font-size: 26px;
      color: var(--gold); margin: 8px 0 4px;
    }
    .hero-invite-line {
      margin-top: 16px; font-size: 11.5px; line-height: 1.65;
      color: var(--text-muted); max-width: 270px;
    }
    .scroll-cue {
      margin-top: 14px; display: flex; flex-direction: column; align-items: center; gap: 4px;
      color: var(--gold); font-size: 9px; letter-spacing: 0.22em; text-transform: uppercase;
    }
    .scroll-arrow {
      animation: bounceDown 1.8s ease-in-out infinite;
    }
    @keyframes bounceDown {
      0%, 100% { transform: translateY(0); opacity: 0.55; }
      50% { transform: translateY(6px); opacity: 1; }
    }

    /* Quote / Ayat */
    .quote-box {
      max-width: 340px; padding: 22px 20px;
      background: rgba(255,255,255,0.58);
      border: 1px solid rgba(201,162,94,0.32);
      border-radius: 18px;
    }
    .quote-text {
      font-family: var(--font-serif); font-style: italic; font-size: 14px;
      line-height: 1.75; color: var(--text-dark);
    }
    .quote-source {
      margin-top: 10px; font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase;
      color: var(--gold); font-weight: 600;
    }

    /* ========== 3. SAVE THE DATE (TARIK GULUNGAN) ========== */
    .scroll-widget {
      width: 100%; max-width: 330px; margin-top: 8px;
      display: flex; flex-direction: column; align-items: center;
    }
    .gold-rod {
      width: 100%; height: 14px; border-radius: 999px;
      background: linear-gradient(180deg, #f7e4b5 0%, var(--gold) 50%, #987334 100%);
      box-shadow: 0 4px 10px rgba(54,26,32,0.18);
      position: relative; z-index: 3;
    }
    .gold-rod::before, .gold-rod::after {
      content: ''; position: absolute; top: -3px; width: 20px; height: 20px; border-radius: 50%;
      background: radial-gradient(circle at 35% 35%, #fff3d1, var(--gold) 65%, #7e5d24);
      box-shadow: 0 2px 6px rgba(0,0,0,0.2);
    }
    .gold-rod::before { left: -6px; }
    .gold-rod::after { right: -6px; }

    .parchment-wrap {
      width: 88%;
      background: linear-gradient(180deg, #fffdf9 0%, var(--ivory) 100%);
      border-left: 1px solid rgba(201,162,94,0.45);
      border-right: 1px solid rgba(201,162,94,0.45);
      border-bottom: 1.5px solid rgba(201,162,94,0.55);
      border-radius: 0 0 18px 18px;
      box-shadow: 0 14px 32px rgba(54,26,32,0.1);
      overflow: hidden;
      max-height: 20px;
      transition: max-height 0.95s cubic-bezier(0.22, 1, 0.36, 1);
      position: relative;
    }
    .parchment-wrap.unrolled { max-height: 360px; }
    .parchment-inner {
      padding: 26px 18px 24px;
      position: relative;
      display: flex; flex-direction: column; align-items: center;
      border: 1px solid rgba(201,162,94,0.38);
      margin: 10px; border-radius: 12px;
    }
    .parchment-rose-tl, .parchment-rose-br {
      position: absolute; width: 58px; pointer-events: none; opacity: 0.82;
    }
    .parchment-rose-tl { top: -16px; left: -16px; }
    .parchment-rose-br { bottom: -16px; right: -16px; transform: rotate(180deg); }

    .std-day { font-size: 11px; letter-spacing: 0.28em; text-transform: uppercase; color: var(--gold); font-weight: 600; margin-top: 8px; }
    .std-num { font-family: var(--font-serif); font-size: 56px; font-weight: 700; color: var(--primary); line-height: 1; margin: 4px 0; }
    .std-month { font-size: 13px; letter-spacing: 0.24em; color: var(--text-dark); font-weight: 500; }
    .std-ceremony { margin-top: 10px; font-size: 11.5px; color: var(--text-muted); }

    /* Rumbai (Tassel) dengan touch-action: none agar anti bentrok scroll */
    .tassel-handle {
      display: flex; flex-direction: column; align-items: center;
      cursor: grab; user-select: none; touch-action: none;
      padding: 6px 28px 10px;
      transition: opacity 0.45s ease, transform 0.25s ease;
    }
    .tassel-handle:active { cursor: grabbing; }
    .tassel-handle.hidden { opacity: 0; pointer-events: none; height: 0; padding: 0; overflow: hidden; }
    .tassel-cord { width: 2.5px; height: 22px; background: linear-gradient(180deg, var(--gold), var(--primary)); }
    .tassel-knot { width: 12px; height: 12px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #f9e8bc, var(--gold)); box-shadow: 0 2px 6px rgba(0,0,0,0.18); }
    .tassel-skirt {
      width: 22px; height: 34px; margin-top: -2px;
      background: linear-gradient(180deg, var(--primary) 0%, var(--primary-dark) 100%);
      clip-path: polygon(25% 0%, 75% 0%, 100% 100%, 0% 100%);
      box-shadow: 0 6px 12px rgba(110,31,47,0.28);
    }
    .hand-cue {
      margin-top: 8px; display: flex; align-items: center; gap: 6px;
      font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase;
      color: var(--primary); font-weight: 600;
      animation: pullBounce 1.7s ease-in-out infinite;
    }
    @keyframes pullBounce {
      0%, 100% { transform: translateY(0); }
      55% { transform: translateY(7px); }
    }

    /* Countdown 1 baris */
    .countdown-row {
      margin-top: 22px;
      display: inline-flex; align-items: center; justify-content: center; gap: 10px;
      padding: 12px 18px; border-radius: 999px;
      background: rgba(255,255,255,0.72);
      border: 1px solid rgba(201,162,94,0.45);
      box-shadow: 0 8px 22px rgba(54,26,32,0.06);
      font-size: 12px; color: var(--text-dark);
    }
    .cd-unit { display: inline-flex; align-items: baseline; gap: 3px; }
    .cd-unit strong { font-family: var(--font-serif); font-size: 18px; color: var(--primary); }
    .cd-unit span { font-size: 10px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.06em; }
    .cd-dot { color: var(--gold); font-weight: 700; }

    .btn-primary, .btn-outline {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 12px 22px; border-radius: 999px;
      font-family: var(--font-sans); font-size: 12px; font-weight: 500; letter-spacing: 0.08em;
      cursor: pointer; text-decoration: none; transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .btn-primary {
      background: linear-gradient(135deg, var(--primary-light), var(--primary));
      color: #fffaf2; border: 1px solid rgba(231,207,157,0.5);
      box-shadow: 0 8px 20px rgba(110,31,47,0.22);
    }
    .btn-outline {
      background: rgba(255,255,255,0.78); color: var(--primary);
      border: 1px solid rgba(201,162,94,0.65);
    }
    .btn-primary:active, .btn-outline:active { transform: scale(0.96); }

    /* ========== 4. RANGKAIAN ACARA (CAROUSEL KARTU 3D) ========== */
    .carousel-stage {
      position: relative; width: 100%; height: 390px;
      margin-top: 14px;
      perspective: 1100px;
      touch-action: pan-y;
      user-select: none;
    }
    .event-card {
      position: absolute; top: 8px; left: 50%;
      width: min(272px, 76vw); height: 364px;
      margin-left: calc(min(272px, 76vw) / -2);
      border-radius: 22px; overflow: hidden;
      background: #fffdf9;
      border: 1px solid rgba(201,162,94,0.5);
      box-shadow: 0 18px 36px rgba(54,26,32,0.14);
      display: flex; flex-direction: column;
      transition: transform 0.52s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.52s ease;
      will-change: transform, opacity;
      cursor: pointer;
    }
    .event-card[data-pos="center"] {
      transform: translate3d(0, 0, 40px) scale(1); opacity: 1; z-index: 5;
    }
    .event-card[data-pos="left"] {
      transform: translate3d(-66%, 10px, -80px) rotateY(18deg) scale(0.84); opacity: 0.58; z-index: 3;
    }
    .event-card[data-pos="right"] {
      transform: translate3d(66%, 10px, -80px) rotateY(-18deg) scale(0.84); opacity: 0.58; z-index: 3;
    }
    .event-card[data-pos="hidden"] {
      transform: translate3d(0, 20px, -160px) scale(0.7); opacity: 0; z-index: 1; pointer-events: none;
    }
    /* Efek soft blur hanya statis pada kartu samping lewat backdrop ringan */
    .event-card[data-pos="left"]::after,
    .event-card[data-pos="right"]::after {
      content: ''; position: absolute; inset: 0;
      background: rgba(250,245,239,0.34);
      pointer-events: none;
    }

    .event-art {
      position: relative; height: 140px; width: 100%; overflow: hidden;
      background-size: cover; background-position: center;
    }
    .event-icon-badge {
      position: absolute; bottom: -18px; left: 50%; transform: translateX(-50%);
      width: 40px; height: 40px; border-radius: 50%;
      background: #fffdf9; color: var(--primary);
      border: 1.5px solid var(--gold);
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 6px 14px rgba(54,26,32,0.14);
      animation: iconFloat 2.8s ease-in-out infinite;
    }
    @keyframes iconFloat {
      0%, 100% { transform: translate(-50%, 0); }
      50% { transform: translate(-50%, -3px); }
    }
    .event-body {
      flex: 1; padding: 26px 18px 16px;
      display: flex; flex-direction: column; align-items: center; justify-content: space-between;
    }
    .event-num { font-size: 9px; letter-spacing: 0.24em; color: var(--gold); font-weight: 600; }
    .event-name { font-family: var(--font-serif); font-size: 21px; color: var(--primary); margin: 4px 0 8px; }
    .event-meta { font-size: 11.5px; color: var(--text-muted); line-height: 1.55; }
    .event-dress {
      margin-top: 10px; padding: 6px 12px; border-radius: 999px;
      background: var(--ivory); border: 1px solid rgba(201,162,94,0.35);
      display: inline-flex; align-items: center; gap: 7px;
      font-size: 10.5px; color: var(--text-dark);
    }
    .dress-swatch {
      width: 13px; height: 13px; border-radius: 50%;
      border: 1.5px solid #fff; box-shadow: 0 0 0 1px rgba(0,0,0,0.18);
      flex-shrink: 0;
    }

    .carousel-nav {
      display: flex; align-items: center; justify-content: center; gap: 12px; margin-top: 8px;
    }
    .nav-circle {
      width: 34px; height: 34px; border-radius: 50%;
      background: rgba(255,255,255,0.8); border: 1px solid rgba(201,162,94,0.55);
      color: var(--primary); cursor: pointer; display: flex; align-items: center; justify-content: center;
    }
    .dots { display: flex; align-items: center; gap: 6px; }
    .dot {
      width: 7px; height: 7px; border-radius: 999px;
      background: rgba(201,162,94,0.38); transition: width 0.3s ease, background 0.3s ease;
      border: none; cursor: pointer; padding: 0;
    }
    .dot.active { width: 20px; background: var(--primary); }

    /* ========== 5. KISAH KAMI (CAROUSEL FOTO 3D) ========== */
    .story-stage {
      position: relative; width: 100%; height: 400px;
      margin-top: 12px; perspective: 1100px; touch-action: pan-y; user-select: none;
    }
    .story-card {
      position: absolute; top: 6px; left: 50%;
      width: min(264px, 74vw); height: 376px;
      margin-left: calc(min(264px, 74vw) / -2);
      border-radius: 22px; overflow: hidden;
      background: #fffdf9;
      border: 1.5px solid rgba(201,162,94,0.55);
      box-shadow: 0 18px 36px rgba(54,26,32,0.16);
      display: flex; flex-direction: column;
      transition: transform 0.52s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.52s ease;
      cursor: pointer;
    }
    .story-card[data-pos="center"] { transform: translate3d(0, 0, 40px) scale(1); opacity: 1; z-index: 5; }
    .story-card[data-pos="left"] { transform: translate3d(-66%, 12px, -80px) rotateY(18deg) scale(0.84); opacity: 0.55; z-index: 3; }
    .story-card[data-pos="right"] { transform: translate3d(66%, 12px, -80px) rotateY(-18deg) scale(0.84); opacity: 0.55; z-index: 3; }
    .story-card[data-pos="hidden"] { transform: translate3d(0, 20px, -160px) scale(0.7); opacity: 0; z-index: 1; pointer-events: none; }
    .story-photo {
      width: 100%; height: 292px; object-fit: cover; display: block;
    }
    .story-caption {
      flex: 1; padding: 12px 14px;
      display: flex; align-items: center; justify-content: center;
      font-family: var(--font-serif); font-style: italic; font-size: 13px;
      color: var(--text-dark); line-height: 1.45;
    }

    /* ========== 6. RESEPSI (KARTU WINE GELAP + KILAUAN + BUNGA 2 SUDUT) ========== */
    .reception-card {
      position: relative; width: 100%; max-width: 340px;
      padding: 36px 24px; border-radius: 24px; overflow: hidden;
      background: linear-gradient(155deg, var(--primary-light) 0%, var(--primary) 50%, var(--primary-dark) 100%);
      color: #fff6e8;
      border: 1px solid rgba(231,207,157,0.55);
      box-shadow: 0 22px 44px rgba(54,26,32,0.26);
    }
    .reception-card::before {
      content: ''; position: absolute; inset: 10px; border-radius: 16px;
      border: 0.8px solid rgba(231,207,157,0.42); pointer-events: none;
    }
    .reception-shimmer {
      position: absolute; inset: -40% -80%;
      background: linear-gradient(115deg, transparent 42%, rgba(255,244,214,0.16) 50%, transparent 58%);
      animation: shimmerMove 5.5s ease-in-out infinite;
      pointer-events: none;
    }
    @keyframes shimmerMove {
      0% { transform: translateX(-35%); }
      100% { transform: translateX(35%); }
    }
    .rec-rose-tl, .rec-rose-br {
      position: absolute; width: 92px; pointer-events: none; opacity: 0.92;
      animation: bloomSway 6s ease-in-out infinite;
    }
    .rec-rose-tl { top: -24px; left: -24px; }
    .rec-rose-br { bottom: -24px; right: -24px; transform: rotate(180deg); }
    @keyframes bloomSway {
      0%, 100% { transform: scale(1) rotate(0deg); }
      50% { transform: scale(1.05) rotate(4deg); }
    }
    .rec-label { font-size: 9.5px; letter-spacing: 0.28em; color: var(--gold-light); text-transform: uppercase; }
    .rec-date { font-family: var(--font-serif); font-size: 22px; color: #fff8eb; margin: 12px 0 4px; }
    .rec-time { font-size: 13px; color: var(--gold-light); letter-spacing: 0.08em; margin-bottom: 18px; }
    .rec-venue { font-family: var(--font-serif); font-size: 20px; color: #fff8eb; margin-bottom: 6px; }
    .rec-addr { font-size: 11.5px; line-height: 1.6; color: rgba(255,246,232,0.82); margin-bottom: 18px; }
    .rec-dress {
      display: inline-block; padding: 6px 14px; border-radius: 999px;
      border: 1px solid rgba(231,207,157,0.5);
      font-size: 10.5px; letter-spacing: 0.12em; color: var(--gold-light);
    }

    /* ========== 7. LOKASI (PETA BERGAMBAR + RUTE + PIN) ========== */
    .map-card {
      position: relative; width: 100%; max-width: 340px; height: 200px;
      border-radius: 20px; overflow: hidden;
      border: 1.5px solid rgba(201,162,94,0.55);
      box-shadow: 0 14px 30px rgba(54,26,32,0.12);
      display: block; text-decoration: none;
      background-size: cover; background-position: center;
      margin-bottom: 16px;
    }
    .map-route-svg { position: absolute; inset: 0; width: 100%; height: 100%; }
    .route-path {
      stroke-dasharray: 8 6;
      animation: dashMove 18s linear infinite;
    }
    @keyframes dashMove { to { stroke-dashoffset: -280; } }
    .map-pin-wrap {
      position: absolute; left: 62%; top: 44%; transform: translate(-50%, -100%);
      display: flex; flex-direction: column; align-items: center;
    }
    .map-pin-pulse {
      position: absolute; bottom: -6px; width: 28px; height: 28px; border-radius: 50%;
      background: rgba(110,31,47,0.28);
      animation: pinPulse 2s ease-out infinite;
    }
    @keyframes pinPulse {
      0% { transform: scale(0.5); opacity: 0.9; }
      100% { transform: scale(2); opacity: 0; }
    }
    .map-tag {
      position: absolute; bottom: 10px; left: 10px; right: 10px;
      background: rgba(255,253,249,0.92);
      border: 1px solid rgba(201,162,94,0.45);
      border-radius: 12px; padding: 8px 12px; text-align: left;
    }
    .map-tag strong { display: block; font-family: var(--font-serif); font-size: 14px; color: var(--primary); }
    .map-tag span { font-size: 10.5px; color: var(--text-muted); }
    .loc-actions { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }

    /* ========== FITUR TAMBAHAN: AMPLOP DIGITAL & RSVP ========== */
    .gift-list { width: 100%; max-width: 340px; display: flex; flex-direction: column; gap: 12px; margin-top: 12px; }
    .gift-card {
      background: rgba(255,255,255,0.78);
      border: 1px solid rgba(201,162,94,0.48);
      border-radius: 18px; padding: 16px 18px;
      display: flex; align-items: center; justify-content: space-between; gap: 12px; text-align: left;
    }
    .gift-bank { font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); font-weight: 600; }
    .gift-num { font-family: var(--font-serif); font-size: 19px; color: var(--primary); font-weight: 600; margin: 2px 0; }
    .gift-holder { font-size: 11px; color: var(--text-muted); }
    .gift-copy-btn {
      padding: 8px 12px; border-radius: 999px; border: 1px solid var(--gold);
      background: var(--ivory); color: var(--primary); font-size: 10.5px; font-weight: 600; cursor: pointer;
      white-space: nowrap;
    }

    .rsvp-form {
      width: 100%; max-width: 340px; margin-top: 12px;
      background: rgba(255,255,255,0.74);
      border: 1px solid rgba(201,162,94,0.45);
      border-radius: 20px; padding: 20px 18px;
      display: flex; flex-direction: column; gap: 12px; text-align: left;
    }
    .rsvp-input, .rsvp-textarea, .rsvp-select {
      width: 100%; padding: 10px 13px; border-radius: 12px;
      border: 1px solid rgba(201,162,94,0.45); background: #fffdf9;
      font-family: var(--font-sans); font-size: 12.5px; color: var(--text-dark);
      outline: none;
    }
    .rsvp-input:focus, .rsvp-textarea:focus { border-color: var(--primary); }
    .rsvp-radio-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .rsvp-choice {
      padding: 9px; border-radius: 12px; border: 1px solid rgba(201,162,94,0.45);
      background: #fffdf9; text-align: center; font-size: 12px; font-weight: 500;
      color: var(--text-muted); cursor: pointer;
    }
    .rsvp-choice.active { background: var(--primary); color: #fffaf2; border-color: var(--primary); }

    /* ========== 8. PENUTUP ========== */
    #closing { padding-bottom: 92px; }
    .closing-msg {
      font-family: var(--font-serif); font-size: 24px; color: var(--primary);
      max-width: 290px; line-height: 1.35; margin: 14px 0 10px;
    }
    .closing-names {
      font-family: var(--font-serif); font-style: italic; font-size: 22px; color: var(--gold);
      margin-bottom: 10px;
    }
    .closing-family { font-size: 12px; color: var(--text-muted); line-height: 1.6; max-width: 280px; }
    .credit-badge {
      margin-top: 28px; font-size: 10px; letter-spacing: 0.14em; color: var(--text-muted); opacity: 0.72;
    }

    /* ========== FLOATING MUSIC BUTTON & TOAST ========== */
    #music-fab {
      position: fixed; right: 14px; bottom: 18px; z-index: 300;
      display: inline-flex; align-items: center; gap: 7px;
      padding: 9px 13px; border-radius: 999px;
      background: rgba(110,31,47,0.92); color: #fff6e8;
      border: 1px solid rgba(231,207,157,0.65);
      box-shadow: 0 8px 22px rgba(54,26,32,0.28);
      font-size: 11px; font-weight: 500; cursor: pointer; text-decoration: none;
    }
    #music-fab.icon-only { width: 42px; height: 42px; padding: 0; justify-content: center; }
    .eq-bars { display: inline-flex; align-items: flex-end; gap: 2px; height: 12px; }
    .eq-bars i { width: 2.5px; background: var(--gold-light); border-radius: 2px; animation: eq 0.9s ease-in-out infinite; }
    .eq-bars i:nth-child(2) { animation-delay: 0.2s; }
    .eq-bars i:nth-child(3) { animation-delay: 0.4s; }
    #music-fab.is-paused .eq-bars i { animation-play-state: paused; height: 4px !important; }
    @keyframes eq { 0%,100% { height: 4px; } 50% { height: 12px; } }

    #toast {
      position: fixed; left: 50%; bottom: 72px; transform: translateX(-50%) translateY(16px);
      background: var(--primary-dark); color: #fff6e8;
      padding: 9px 18px; border-radius: 999px; font-size: 12px;
      opacity: 0; pointer-events: none; z-index: 900;
      transition: opacity 0.28s ease, transform 0.28s ease;
    }
    #toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

    @keyframes gentleSway {
      0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
      50% { transform: translate3d(0, -6px, 0) rotate(3deg); }
    }

    /* ========== LIMITED EDITION GOLD FOIL SHEEN ========== */
    body.theme-limited .book-cover {
      overflow: hidden;
    }
    body.theme-limited .book-cover-foil {
      position: absolute; inset: -40% -90%;
      background: linear-gradient(115deg, transparent 43%, rgba(246, 226, 169, 0.24) 50%, transparent 57%);
      animation: shimmerMove 6s ease-in-out infinite;
      pointer-events: none;
    }
    body.theme-limited .hero-arch-frame {
      box-shadow: 0 22px 48px rgba(0, 0, 0, 0.16), inset 0 0 0 1px rgba(216, 180, 92, 0.28);
    }

    /* ========== DARK LUXURY MODE (Obsidian 24K & Imperial Emerald) ========== */
    body.theme-dark #cover-stage {
      background: radial-gradient(circle at 50% 42%, var(--blush) 0%, var(--ivory) 68%, #050507 100%);
    }
    body.theme-dark #invitation-main {
      background:
        radial-gradient(circle at 18% 16%, rgba(216,180,92,0.09), transparent 45%),
        radial-gradient(circle at 82% 46%, rgba(216,180,92,0.07), transparent 48%),
        radial-gradient(circle at 22% 80%, rgba(216,180,92,0.08), transparent 45%),
        var(--ivory);
      box-shadow: 0 0 70px rgba(0,0,0,0.55);
    }
    body.theme-dark .book-pages {
      background: linear-gradient(90deg, #16131a 0%, #211d26 16%, #26212c 100%);
      border-color: rgba(216,180,92,0.45);
    }
    body.theme-dark .book-pages p { color: var(--gold-light) !important; }
    body.theme-dark .guest-pill {
      background: rgba(22, 19, 26, 0.84);
      border-color: rgba(216,180,92,0.55);
    }
    body.theme-dark .guest-pill strong,
    body.theme-dark .tap-hint,
    body.theme-dark .sec-title,
    body.theme-dark .couple-name,
    body.theme-dark .std-num,
    body.theme-dark .cd-unit strong,
    body.theme-dark .event-name,
    body.theme-dark .gift-num,
    body.theme-dark .closing-msg,
    body.theme-dark .hand-cue {
      color: var(--gold-light);
    }
    body.theme-dark .hero-arch-frame {
      background: rgba(255, 255, 255, 0.03);
      border-color: rgba(216, 180, 92, 0.58);
    }
    body.theme-dark .hero-bg-wash {
      background: linear-gradient(180deg, rgba(17,15,20,0.68) 0%, rgba(17,15,20,0.52) 50%, rgba(17,15,20,0.84) 100%);
    }
    body.theme-dark .hero-medal {
      background: rgba(20, 18, 24, 0.9);
      border: 1px solid rgba(216,180,92,0.45);
    }
    body.theme-dark .hero-medal .monogram-letters { color: var(--gold-light); }
    body.theme-dark .parent-line strong { color: #fffaf0; }
    body.theme-dark .quote-box,
    body.theme-dark .parchment-wrap,
    body.theme-dark .countdown-row,
    body.theme-dark .event-card,
    body.theme-dark .story-card,
    body.theme-dark .gift-card,
    body.theme-dark .rsvp-form {
      background: linear-gradient(160deg, var(--blush) 0%, var(--primary-dark) 100%);
      border-color: rgba(216, 180, 92, 0.42);
      box-shadow: 0 18px 36px rgba(0, 0, 0, 0.38);
    }
    body.theme-dark .event-card[data-pos="left"]::after,
    body.theme-dark .event-card[data-pos="right"]::after {
      background: rgba(10, 9, 13, 0.45);
    }
    body.theme-dark .event-icon-badge {
      background: var(--primary-dark);
      color: var(--gold-light);
    }
    body.theme-dark .event-dress {
      background: rgba(255, 255, 255, 0.06);
      color: var(--text-dark);
    }
    body.theme-dark .nav-circle,
    body.theme-dark .btn-outline,
    body.theme-dark .gift-copy-btn {
      background: rgba(255, 255, 255, 0.06);
      color: var(--gold-light);
      border-color: rgba(216, 180, 92, 0.55);
    }
    body.theme-dark .btn-primary {
      background: linear-gradient(135deg, var(--gold) 0%, #a57d2c 100%);
      color: #14100a;
      font-weight: 600;
      border-color: var(--gold-light);
    }
    body.theme-dark .map-tag {
      background: rgba(18, 16, 22, 0.92);
      border-color: rgba(216,180,92,0.5);
    }
    body.theme-dark .map-tag strong { color: var(--gold-light); }
    body.theme-dark .rsvp-input,
    body.theme-dark .rsvp-textarea,
    body.theme-dark .rsvp-select,
    body.theme-dark .rsvp-choice {
      background: rgba(255, 255, 255, 0.06);
      color: var(--text-dark);
      border-color: rgba(216, 180, 92, 0.38);
    }
    body.theme-dark .rsvp-choice.active {
      background: var(--gold);
      color: #14100a;
      border-color: var(--gold-light);
      font-weight: 600;
    }
    body.theme-dark .dot.active { background: var(--gold-light); }
    body.theme-dark #music-fab {
      background: rgba(20, 18, 24, 0.92);
      color: var(--gold-light);
      border-color: var(--gold);
    }
    body.theme-dark #toast {
      background: var(--gold);
      color: #14100a;
      font-weight: 600;
    }

    /* ========== FONT CALLIGRAPHY ACCENT ========== */
    body.font-calligraphy .couple-name {
      font-family: var(--font-script);
      font-size: clamp(44px, 12vw, 56px);
      font-weight: 400;
      line-height: 1.1;
    }
    body.font-calligraphy .cover-names,
    body.font-calligraphy .closing-names {
      font-family: var(--font-script);
      font-size: 30px;
      font-style: normal;
    }

    /* ========== 4 ORNAMEN BINGKAI MEWAH ========== */
    .frame-corner { display: none; position: absolute; width: 34px; height: 34px; z-index: 4; pointer-events: none; color: var(--gold); opacity: 0.9; }
    .frame-corner.tl { top: 10px; left: 10px; }
    .frame-corner.tr { top: 10px; right: 10px; transform: scaleX(-1); }
    .frame-corner.bl { bottom: 10px; left: 10px; transform: scaleY(-1); }
    .frame-corner.br { bottom: 10px; right: 10px; transform: scale(-1); }

    body.frame-artdeco .hero-arch-frame {
      border-radius: 18px;
      border: 2px solid var(--gold);
      box-shadow: 0 20px 44px rgba(0,0,0,0.14), inset 0 0 0 5px transparent, inset 0 0 0 6px rgba(201,162,94,0.45);
    }
    body.frame-artdeco .hero-arch-frame::after {
      inset: 10px; border-radius: 10px; border: 1px solid rgba(201,162,94,0.65);
    }
    body.frame-artdeco .frame-corner { display: block; }

    body.frame-filigree .hero-arch-frame {
      border-radius: 32px;
      border: 1.5px solid var(--gold);
    }
    body.frame-filigree .hero-arch-frame::after {
      inset: 8px; border-radius: 26px; border: 1px dashed rgba(201,162,94,0.55);
    }
    body.frame-filigree .frame-corner { display: block; width: 44px; height: 44px; }

    body.frame-glass .hero-arch-frame {
      border-radius: 28px;
      background: rgba(255, 255, 255, 0.28);
      backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      border: 1.2px solid rgba(255, 255, 255, 0.55);
      box-shadow: 0 20px 48px rgba(31, 45, 38, 0.14), inset 0 1px 1px rgba(255,255,255,0.7);
    }
    body.frame-glass .hero-arch-frame::after { border-radius: 22px; border-color: rgba(255,255,255,0.32); }

    /* ========== MODERN THEME VISUAL FX ========== */
    /* 1. Glassmorphism (Sage Frosted Glass) */
    body.fx-glass .quote-box,
    body.fx-glass .parchment-wrap,
    body.fx-glass .countdown-row,
    body.fx-glass .event-card,
    body.fx-glass .story-card,
    body.fx-glass .gift-card,
    body.fx-glass .rsvp-form {
      background: rgba(255, 255, 255, 0.58);
      backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.72);
      box-shadow: 0 14px 34px rgba(35, 58, 44, 0.09);
    }
    /* 2. Aurora Mesh (Midnight Aurora) */
    body.fx-aurora #invitation-main {
      background:
        radial-gradient(ellipse 80% 35% at 20% 8%, rgba(88, 130, 224, 0.26), transparent 65%),
        radial-gradient(ellipse 75% 35% at 85% 38%, rgba(164, 114, 214, 0.22), transparent 65%),
        radial-gradient(ellipse 80% 35% at 30% 72%, rgba(62, 184, 178, 0.2), transparent 65%),
        radial-gradient(ellipse 70% 30% at 80% 95%, rgba(216, 181, 102, 0.16), transparent 60%),
        var(--ivory);
    }
    /* 3. Liquid Satin Glow (Rose Quartz Glow) */
    body.fx-glow #invitation-main {
      background:
        radial-gradient(circle at 18% 15%, rgba(255, 214, 224, 0.85), transparent 48%),
        radial-gradient(circle at 85% 44%, rgba(246, 225, 200, 0.78), transparent 48%),
        radial-gradient(circle at 22% 76%, rgba(245, 208, 228, 0.8), transparent 48%),
        var(--ivory);
    }
    body.fx-glow .btn-primary {
      background: linear-gradient(135deg, #c97a89 0%, var(--primary) 50%, #c7a061 100%);
    }

    /* ========== LIVE STREAMING CARD ========== */
    .live-card {
      width: 100%; max-width: 340px;
      padding: 22px 20px; border-radius: 20px;
      background: rgba(255,255,255,0.72);
      border: 1px solid rgba(201,162,94,0.48);
      display: flex; flex-direction: column; align-items: center; gap: 10px;
    }
    body.theme-dark .live-card {
      background: linear-gradient(160deg, var(--blush), var(--primary-dark));
    }
    .live-pill {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 4px 12px; border-radius: 999px;
      background: rgba(217, 48, 79, 0.12); color: #c92a46;
      font-size: 10px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase;
    }
    .live-dot { width: 7px; height: 7px; border-radius: 50%; background: #e02d4c; animation: pulseText 1.2s ease-in-out infinite; }

    /* ========== LIGHTBOX FOTO LAYAR PENUH ========== */
    #lightbox {
      position: fixed; inset: 0; z-index: 950;
      background: rgba(12, 9, 14, 0.92);
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px;
      padding: 24px; opacity: 0; visibility: hidden; pointer-events: none;
      transition: opacity 0.28s ease, visibility 0.28s ease;
    }
    #lightbox.open { opacity: 1; visibility: visible; pointer-events: auto; }
    #lightbox img { max-width: 92vw; max-height: 74vh; border-radius: 16px; border: 1.5px solid rgba(231,207,157,0.6); box-shadow: 0 24px 60px rgba(0,0,0,0.5); }
    #lightbox p { color: #f6efe4; font-family: var(--font-serif); font-style: italic; font-size: 15px; text-align: center; max-width: 340px; }
    #lightbox-close {
      position: absolute; top: 18px; right: 18px; width: 38px; height: 38px; border-radius: 50%;
      border: 1px solid rgba(231,207,157,0.5); background: rgba(255,255,255,0.12); color: #fff;
      font-size: 18px; cursor: pointer;
    }

    /* ========== CHIBI 3D AI CONCIERGE WIDGET (KIRI BAWAH + SLIDE-OUT KE KANAN) ========== */
    #chibi-dock {
      position: fixed; left: 10px; right: 10px; bottom: 12px; z-index: 320;
      display: flex; flex-direction: row-reverse; align-items: flex-end; justify-content: flex-end; gap: 8px;
      pointer-events: none;
      opacity: 0; visibility: hidden;
    }
    #chibi-dock.visible {
      opacity: 1; visibility: visible;
    }
    .chibi-bubble {
      pointer-events: auto;
      position: relative;
      display: flex; align-items: center; gap: 8px;
      max-width: calc(100% - 148px);
      background: rgba(255, 255, 255, 0.97);
      color: #25191d;
      border: 1.2px solid rgba(201,162,94,0.65);
      border-radius: 16px;
      padding: 9px 10px 9px 12px;
      font-size: 11px; line-height: 1.4; text-align: left;
      box-shadow: 0 10px 28px rgba(0,0,0,0.22);
      cursor: pointer;
      transform-origin: left center;
      transform: translateX(-28px) scale(0.85);
      opacity: 0;
      transition: transform 0.55s cubic-bezier(0.34, 1.45, 0.64, 1) 0.55s, opacity 0.4s ease 0.55s;
    }
    #chibi-dock.visible .chibi-bubble {
      transform: translateX(0) scale(1);
      opacity: 1;
    }
    .chibi-bubble-text { flex: 1; min-width: 0; }
    .chibi-chat-pill {
      flex-shrink: 0;
      padding: 7px 13px; border-radius: 999px; border: none;
      background: linear-gradient(135deg, #f7df99, var(--gold));
      color: #241608; font-size: 11px; font-weight: 700;
      box-shadow: 0 4px 12px rgba(201,162,94,0.4);
      cursor: pointer;
    }
    .chibi-bubble-close {
      position: absolute; top: -8px; right: -8px;
      width: 20px; height: 20px; border-radius: 50%;
      border: 1px solid rgba(201,162,94,0.5); background: #fff;
      color: #6b5257; font-size: 12px; line-height: 1; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 2px 6px rgba(0,0,0,0.15);
    }
    .chibi-btn {
      pointer-events: auto;
      position: relative; width: 82px; height: 82px; padding: 0; flex-shrink: 0;
      border: none; background: transparent; cursor: pointer;
      transform: translateY(120%);
      transition: transform 0.65s cubic-bezier(0.34, 1.52, 0.64, 1) 0.15s;
    }
    #chibi-dock.visible .chibi-btn {
      transform: translateY(0);
    }
    .chibi-btn img {
      width: 100%; height: 100%; object-fit: contain;
      filter: drop-shadow(0 8px 14px rgba(0,0,0,0.32));
      pointer-events: none;
    }
    .chibi-ai-badge {
      position: absolute; bottom: 0; right: 2px;
      background: linear-gradient(135deg, var(--gold-light), var(--gold));
      color: #1b120b; font-size: 9px; font-weight: 700; letter-spacing: 0.05em;
      padding: 2px 7px; border-radius: 999px;
      box-shadow: 0 3px 8px rgba(0,0,0,0.28);
    }
    @keyframes chibiIdle {
      0%, 100% { transform: translateY(0) rotate(-1deg); }
      50% { transform: translateY(-6px) rotate(1.5deg); }
    }

    /* Mini Chat Drawer */
    #chibi-chat-modal {
      position: fixed; inset: 0; z-index: 850;
      background: rgba(15, 10, 14, 0.55);
      display: flex; align-items: flex-end; justify-content: center;
      opacity: 0; visibility: hidden; pointer-events: none;
      transition: opacity 0.25s ease, visibility 0.25s ease;
    }
    #chibi-chat-modal.open { opacity: 1; visibility: visible; pointer-events: auto; }
    .chibi-sheet {
      width: 100%; max-width: 440px; height: min(520px, 78svh);
      background: #fffdf9; color: #2a1a1f;
      border-radius: 24px 24px 0 0;
      border-top: 2px solid var(--gold);
      display: flex; flex-direction: column; overflow: hidden;
      box-shadow: 0 -16px 40px rgba(0,0,0,0.28);
      transform: translateY(24px); transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }
    #chibi-chat-modal.open .chibi-sheet { transform: translateY(0); }
    body.theme-dark .chibi-sheet { background: #18141d; color: #f4eee4; }
    .chibi-sheet-head {
      padding: 12px 14px;
      background: linear-gradient(135deg, var(--primary-light), var(--primary));
      color: #fff8eb;
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
    }
    .chibi-head-left { display: flex; align-items: center; gap: 10px; }
    .chibi-head-left img { width: 42px; height: 42px; object-fit: contain; background: rgba(255,255,255,0.14); border-radius: 50%; padding: 2px; }
    .chibi-head-left strong { display: block; font-size: 13.5px; }
    .chibi-quota-pill {
      display: inline-block; margin-top: 2px; font-size: 10px;
      padding: 2px 8px; border-radius: 999px;
      background: rgba(246, 226, 169, 0.22); color: var(--gold-light);
    }
    .chibi-close-btn {
      width: 32px; height: 32px; border-radius: 50%; border: none;
      background: rgba(255,255,255,0.16); color: #fff; font-size: 16px; cursor: pointer;
    }
    .chibi-messages {
      flex: 1; overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 10px; text-align: left;
    }
    .msg-bubble {
      max-width: 84%; padding: 9px 13px; border-radius: 14px; font-size: 12.5px; line-height: 1.5; white-space: pre-wrap;
    }
    .msg-bubble.bot {
      align-self: flex-start; background: #f3ebe4; color: #2b1a1f; border-bottom-left-radius: 4px;
    }
    body.theme-dark .msg-bubble.bot { background: #26202e; color: #f3ece2; }
    .msg-bubble.user {
      align-self: flex-end; background: var(--primary); color: #fff8eb; border-bottom-right-radius: 4px;
    }
    body.theme-dark .msg-bubble.user { background: var(--gold); color: #14100a; font-weight: 500; }
    .chibi-chips {
      padding: 6px 12px; display: flex; gap: 6px; overflow-x: auto; border-top: 1px solid rgba(201,162,94,0.22);
    }
    .chibi-chip {
      white-space: nowrap; padding: 6px 11px; border-radius: 999px;
      border: 1px solid rgba(201,162,94,0.5); background: transparent;
      color: var(--primary); font-size: 11px; cursor: pointer;
    }
    body.theme-dark .chibi-chip { color: var(--gold-light); }
    .chibi-input-row {
      padding: 10px 12px; display: flex; gap: 8px; border-top: 1px solid rgba(201,162,94,0.25);
    }
    .chibi-input-row input {
      flex: 1; padding: 9px 12px; border-radius: 999px;
      border: 1px solid rgba(201,162,94,0.5); background: transparent; color: inherit;
      font-size: 12.5px; outline: none;
    }
    .chibi-input-row button {
      padding: 9px 16px; border-radius: 999px; border: none;
      background: var(--primary); color: #fff8eb; font-size: 12px; font-weight: 600; cursor: pointer;
    }
    body.theme-dark .chibi-input-row button { background: var(--gold); color: #14100a; }
    .chibi-input-row button:disabled, .chibi-input-row input:disabled { opacity: 0.48; cursor: not-allowed; }
  </style>
</head>
<body class="locked${theme.isDark ? ' theme-dark' : ''}${theme.limited ? ' theme-limited' : ''}${theme.fx ? ` fx-${theme.fx}` : ''} font-${font.id} frame-${frameId}">
  <!-- Preloader -->
  <div id="loader">
    <div class="loader-spinner"></div>
    <div class="loader-text">${esc(t.loading)}</div>
  </div>

  <!-- Canvas kelopak bunga & confetti -->
  <canvas id="petal-canvas"></canvas>

  <!-- 1. PEMBUKA: BUKU 3D BELUDRU -->
  <div id="cover-stage">
    <img class="cover-rose back-tl" src="${roseSoftUri}" alt="" />
    <img class="cover-rose back-br" src="${roseSoftUri}" alt="" />
    <img class="cover-rose front-tr" src="${roseMainUri}" alt="" />
    <img class="cover-rose front-bl" src="${roseMainUri}" alt="" />

    <div class="book-scene" id="book-trigger" role="button" tabindex="0" aria-label="${esc(t.tapToOpen)}">
      <div class="book-3d">
        <div class="book-pages">
          <div class="cover-emblem" style="color:var(--gold); width:70px; height:70px;">${monogramSvg}</div>
          <p style="font-family:var(--font-serif);font-size:18px;color:var(--primary);margin-top:8px;">${esc(data.groomName)} &amp; ${esc(data.brideName)}</p>
        </div>
        <div class="book-cover">
          ${theme.limited ? '<div class="book-cover-foil"></div>' : ''}
          <div class="cover-sub">${esc(t.coverSubtitle)}</div>
          <div class="cover-emblem">${monogramSvg}</div>
          <div>
            <div class="cover-names">${esc(data.groomName)} &amp; ${esc(data.brideName)}</div>
            <div class="cover-date">${dateParts.dayNum} · ${dateParts.monthNum} · ${dateParts.year}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="guest-pill" id="guest-pill" style="display:none;">
      <small>${esc(t.dearGuest)}</small>
      <strong id="guest-name-text"></strong>
    </div>

    <div class="tap-hint">${esc(t.tapToOpen)}</div>
  </div>

  <!-- Untaian ronce melati & mawar parallax -->
  <img class="melati-top" id="melati-top" src="${melatiUri}" alt="" />
  <img class="corner-rose left-mid" id="rose-left" src="${roseMainUri}" alt="" />
  <img class="corner-rose right-low" id="rose-right" src="${roseSoftUri}" alt="" />

  <!-- KONTEN UTAMA BERSAMBUNG -->
  <main id="invitation-main">
    <!-- 2. HALAMAN PERTAMA -->
    <section id="hero" class="anim-section">
      <div class="hero-arch-frame">
        <svg class="frame-corner tl" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 38V10C2 5.6 5.6 2 10 2H38"/><path d="M8 32V12C8 9.8 9.8 8 12 8H32" opacity="0.65"/><circle cx="14" cy="14" r="2.2" fill="currentColor"/></svg>
        <svg class="frame-corner tr" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 38V10C2 5.6 5.6 2 10 2H38"/><path d="M8 32V12C8 9.8 9.8 8 12 8H32" opacity="0.65"/><circle cx="14" cy="14" r="2.2" fill="currentColor"/></svg>
        <svg class="frame-corner bl" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 38V10C2 5.6 5.6 2 10 2H38"/><path d="M8 32V12C8 9.8 9.8 8 12 8H32" opacity="0.65"/><circle cx="14" cy="14" r="2.2" fill="currentColor"/></svg>
        <svg class="frame-corner br" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 38V10C2 5.6 5.6 2 10 2H38"/><path d="M8 32V12C8 9.8 9.8 8 12 8H32" opacity="0.65"/><circle cx="14" cy="14" r="2.2" fill="currentColor"/></svg>
        ${heroPhotoSrc ? `<div class="hero-bg-photo" style="background-image:url('${heroPhotoSrc}')"></div>` : ''}
        <div class="hero-bg-wash"></div>
        <div class="hero-content">
          <div class="hero-medal">${monogramSvg}</div>
          <div class="hero-kicker">${esc(t.togetherWith)}</div>
          <h1 class="couple-name">${buildCharSpans(data.groomName, 0.2)}</h1>
          <p class="parent-line">${esc(t.sonOf)}<br/><strong>${esc(data.groomFather)} &amp; ${esc(data.groomMother)}</strong></p>
          <div class="couple-amp">&amp;</div>
          <h1 class="couple-name">${buildCharSpans(data.brideName, 0.65)}</h1>
          <p class="parent-line">${esc(t.daughterOf)}<br/><strong>${esc(data.brideFather)} &amp; ${esc(data.brideMother)}</strong></p>
          <p class="hero-invite-line">${esc(t.inviteLine)}</p>
        </div>
      </div>
      <div class="scroll-cue">
        <span>${esc(t.scrollDown)}</span>
        <svg class="scroll-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
      </div>
    </section>

    ${data.quoteText ? `
    <section id="quote" style="padding:26px 22px 18px;">
      <div class="quote-box reveal">
        <p class="quote-text">“${esc(data.quoteText)}”</p>
        ${data.quoteSource ? `<div class="quote-source">— ${esc(data.quoteSource)} —</div>` : ''}
      </div>
    </section>` : ''}

    <!-- 3. SAVE THE DATE (TARIK GULUNGAN) -->
    <section id="save-the-date" class="anim-section">
      <div class="sec-kicker reveal">${dateParts.dayNum} · ${dateParts.monthNum} · ${dateParts.year}</div>
      <h2 class="sec-title reveal">${esc(t.saveTheDate)}</h2>
      <div class="sec-ornament reveal"><span></span></div>
      <p class="reveal" style="font-size:12px;color:var(--text-muted);margin-bottom:14px;">${esc(t.pullHint)}</p>

      <div class="scroll-widget reveal">
        <div class="gold-rod"></div>
        <div class="parchment-wrap" id="parchment-wrap">
          <div class="parchment-inner">
            <img class="parchment-rose-tl" src="${roseMainUri}" alt="" />
            <img class="parchment-rose-br" src="${roseMainUri}" alt="" />
            <div class="hero-medal" style="width:52px;height:52px;margin-bottom:4px;">${monogramSvg}</div>
            <div class="std-day">${esc(data.weddingDayLabel)}</div>
            <div class="std-num">${esc(dateParts.dayRaw)}</div>
            <div class="std-month">${esc(monthLabel)} ${esc(dateParts.year)}</div>
            <div class="std-ceremony">${esc(data.ceremonyName)} · ${esc(data.ceremonyTime)}</div>
          </div>
        </div>
        <div class="tassel-handle" id="tassel-handle" role="button" tabindex="0" aria-label="${esc(t.pullDownLabel)}">
          <div class="tassel-cord"></div>
          <div class="tassel-knot"></div>
          <div class="tassel-skirt"></div>
          <div class="hand-cue">
            <span>👇</span>
            <span>${esc(t.pullDownLabel)}</span>
          </div>
        </div>
      </div>

      <div class="countdown-row reveal" id="countdown">
        <span class="cd-unit"><strong id="cd-d">00</strong><span>${esc(t.days)}</span></span>
        <span class="cd-dot">·</span>
        <span class="cd-unit"><strong id="cd-h">00</strong><span>${esc(t.hours)}</span></span>
        <span class="cd-dot">·</span>
        <span class="cd-unit"><strong id="cd-m">00</strong><span>${esc(t.minutes)}</span></span>
        <span class="cd-dot">·</span>
        <span class="cd-unit"><strong id="cd-s">00</strong><span>${esc(t.seconds)}</span></span>
      </div>

      <button type="button" class="btn-outline reveal" id="btn-calendar" style="margin-top:16px;">
        📅 ${esc(t.saveCalendar)}
      </button>
    </section>

    <!-- 4. RANGKAIAN ACARA (CAROUSEL KARTU 3D) -->
    ${eventsWithArt.length > 0 ? `
    <section id="events" class="anim-section">
      <div class="sec-kicker reveal">${esc(t.eventsLabel)}</div>
      <h2 class="sec-title reveal">${esc(t.eventsTitle)}</h2>
      <div class="sec-ornament reveal"><span></span></div>
      <p class="reveal" style="font-size:12px;color:var(--text-muted);">${esc(t.eventsHint)}</p>

      <div class="carousel-stage reveal" id="events-carousel">
        ${eventsWithArt.map((ev, idx) => `
          <article class="event-card" data-idx="${idx}" data-pos="hidden">
            <div class="event-art" style="background-image:url('${ev.bgUri}')">
              <div class="event-icon-badge">${getEventIconSvg(ev.atmosphere)}</div>
            </div>
            <div class="event-body">
              <div>
                <div class="event-num">${esc(t.eventPrefix)} ${String(idx + 1).padStart(2, '0')}</div>
                <h3 class="event-name">${esc(ev.name)}</h3>
                <div class="event-meta">
                  <div>📅 ${esc(ev.dayDate)}</div>
                  <div>⏰ ${esc(ev.time)}</div>
                  <div>📍 ${esc(ev.place)}</div>
                </div>
              </div>
              <div class="event-dress">
                <span class="dress-swatch" style="background:${esc(ev.swatchColor || '#c9a25e')}"></span>
                <span><strong>${esc(t.dressCode)}:</strong> ${esc(ev.dressCode)}</span>
              </div>
            </div>
          </article>
        `).join('')}
      </div>

      <div class="carousel-nav reveal">
        <button type="button" class="nav-circle" id="ev-prev" aria-label="Sebelumnya">‹</button>
        <div class="dots" id="ev-dots"></div>
        <button type="button" class="nav-circle" id="ev-next" aria-label="Berikutnya">›</button>
      </div>
    </section>` : ''}

    <!-- 5. KISAH KAMI (CAROUSEL FOTO 3D) -->
    ${photos.length > 0 ? `
    <section id="story" class="anim-section">
      <div class="sec-kicker reveal">${esc(t.storyLabel)}</div>
      <h2 class="sec-title reveal">${esc(t.storyTitle)}</h2>
      <div class="sec-ornament reveal"><span></span></div>

      <div class="story-stage reveal" id="story-carousel">
        ${photos.map((p, idx) => `
          <figure class="story-card" data-idx="${idx}" data-pos="hidden">
            <img class="story-photo" src="${p.src}" alt="${esc(p.caption || `Foto ${idx + 1}`)}" loading="lazy" />
            <figcaption class="story-caption">${esc(p.caption || `${data.groomName} & ${data.brideName}`)}</figcaption>
          </figure>
        `).join('')}
      </div>

      <div class="carousel-nav reveal">
        <button type="button" class="nav-circle" id="st-prev" aria-label="Sebelumnya">‹</button>
        <div class="dots" id="st-dots"></div>
        <button type="button" class="nav-circle" id="st-next" aria-label="Berikutnya">›</button>
      </div>
    </section>` : ''}

    <!-- 6. RESEPSI -->
    <section id="reception" class="anim-section">
      <div class="reception-card reveal">
        <div class="reception-shimmer"></div>
        <img class="rec-rose-tl" src="${roseMainUri}" alt="" />
        <img class="rec-rose-br" src="${roseMainUri}" alt="" />
        <div class="rec-label">${esc(t.receptionLabel)}</div>
        <div class="rec-date">${esc(data.receptionDayDate)}</div>
        <div class="rec-time">${esc(data.receptionTime)}</div>
        <div class="sec-ornament" style="margin:8px auto 14px;"><span></span></div>
        <div class="rec-venue">${esc(data.venueName)}</div>
        <div class="rec-addr">${esc(data.venueAddress)}</div>
        ${data.dressCodeReception ? `<div class="rec-dress">${esc(t.dressCode)} · ${esc(data.dressCodeReception)}</div>` : ''}
      </div>
    </section>

    <!-- 7. LOKASI -->
    <section id="location" class="anim-section">
      <div class="sec-kicker reveal">${esc(t.locationLabel)}</div>
      <h2 class="sec-title reveal">${esc(t.locationTitle)}</h2>
      <div class="sec-ornament reveal"><span></span></div>

      <a class="map-card reveal" href="${esc(data.mapsUrl)}" target="_blank" rel="noopener noreferrer" style="background-image:url('${mapBgUri}')">
        <svg class="map-route-svg" viewBox="0 0 440 240" preserveAspectRatio="none">
          <path class="route-path" d="M 48 186 Q 130 165 164 118 T 274 96" fill="none" stroke="${theme.primary}" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
          <circle cx="48" cy="186" r="6" fill="${theme.gold}" stroke="#fff" stroke-width="2"/>
        </svg>
        <div class="map-pin-wrap">
          <span class="map-pin-pulse"></span>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="${theme.primary}" stroke="#fff" stroke-width="1.5"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/></svg>
        </div>
        <div class="map-tag">
          <strong>${esc(data.venueName)}</strong>
          <span>${esc(data.venueAddress)}</span>
        </div>
      </a>

      <div class="loc-actions reveal">
        <a class="btn-primary" href="${esc(data.mapsUrl)}" target="_blank" rel="noopener noreferrer">🗺️ ${esc(t.directionsBtn)}</a>
        <button type="button" class="btn-outline" id="btn-copy-addr">📋 ${esc(t.copyAddressBtn)}</button>
      </div>
    </section>

    <!-- LIVE STREAMING (OPSIONAL) -->
    ${data.enableLivestream && data.livestreamUrl ? `
    <section id="livestream" style="padding-top:24px;">
      <div class="live-card reveal">
        <span class="live-pill"><span class="live-dot"></span> LIVE STREAMING</span>
        <strong style="font-family:var(--font-serif);font-size:20px;color:var(--primary);">${esc(data.livestreamPlatform || 'YouTube Live')}</strong>
        <span style="font-size:12px;color:var(--text-muted);">${esc(data.weddingDayLabel)}, ${esc(data.weddingDateDisplay)} · ${esc(data.livestreamTime || data.ceremonyTime)}</span>
        <a class="btn-primary" href="${esc(data.livestreamUrl)}" target="_blank" rel="noopener noreferrer" style="margin-top:4px;">📺 Tonton Siaran Langsung</a>
      </div>
    </section>` : ''}

    <!-- AMPLOP DIGITAL (OPSIONAL) -->
    ${data.enableGift && (data.giftAccounts?.length > 0 || data.giftAddress) ? `
    <section id="gift">
      <div class="sec-kicker reveal">${esc(t.giftLabel)}</div>
      <h2 class="sec-title reveal">${esc(t.giftTitle)}</h2>
      <div class="sec-ornament reveal"><span></span></div>
      <p class="reveal" style="font-size:12px;color:var(--text-muted);max-width:300px;line-height:1.6;">${esc(t.giftSubtitle)}</p>

      <div class="gift-list reveal">
        ${(data.giftAccounts || []).map((acc) => `
          <div class="gift-card">
            <div>
              <div class="gift-bank">${esc(acc.bank)}</div>
              <div class="gift-num">${esc(acc.accountNumber)}</div>
              <div class="gift-holder">a.n. ${esc(acc.accountHolder)}</div>
            </div>
            <button type="button" class="gift-copy-btn" data-copy="${esc(acc.accountNumber)}">${esc(t.copyAccountBtn)}</button>
          </div>
        `).join('')}
        ${data.giftAddress ? `
          <div class="gift-card">
            <div>
              <div class="gift-bank">${esc(t.giftAddressLabel)}</div>
              <div class="gift-holder" style="margin-top:4px;color:var(--text-dark);">${esc(data.giftAddress)}</div>
            </div>
            <button type="button" class="gift-copy-btn" data-copy="${esc(data.giftAddress)}">${esc(t.copyAddressBtn)}</button>
          </div>
        ` : ''}
      </div>
    </section>` : ''}

    <!-- RSVP VIA WHATSAPP (OPSIONAL) -->
    ${data.enableRsvp && data.rsvpWhatsapp ? `
    <section id="rsvp">
      <div class="sec-kicker reveal">${esc(t.rsvpLabel)}</div>
      <h2 class="sec-title reveal">${esc(t.rsvpTitle)}</h2>
      <div class="sec-ornament reveal"><span></span></div>
      <p class="reveal" style="font-size:12px;color:var(--text-muted);max-width:300px;line-height:1.6;">${esc(t.rsvpSubtitle)}</p>

      <form class="rsvp-form reveal" id="rsvp-form">
        <input class="rsvp-input" id="rsvp-name" type="text" required placeholder="${esc(t.rsvpNamePlaceholder)}" />
        <div class="rsvp-radio-row">
          <button type="button" class="rsvp-choice active" data-status="${esc(t.rsvpAttendYes)}">✓ ${esc(t.rsvpAttendYes)}</button>
          <button type="button" class="rsvp-choice" data-status="${esc(t.rsvpAttendNo)}">✕ ${esc(t.rsvpAttendNo)}</button>
        </div>
        <select class="rsvp-select" id="rsvp-guests" aria-label="${esc(t.rsvpGuestsLabel)}">
          <option value="1">1 ${esc(t.rsvpGuestsLabel)}</option>
          <option value="2" selected>2 ${esc(t.rsvpGuestsLabel)}</option>
          <option value="3">3 ${esc(t.rsvpGuestsLabel)}</option>
          <option value="4">4+ ${esc(t.rsvpGuestsLabel)}</option>
        </select>
        <textarea class="rsvp-textarea" id="rsvp-msg" rows="3" placeholder="${esc(t.rsvpMessagePlaceholder)}"></textarea>
        <button type="submit" class="btn-primary" style="width:100%;">💬 ${esc(t.rsvpSubmitBtn)}</button>
      </form>
    </section>` : ''}

    <!-- 8. PENUTUP -->
    <section id="closing">
      <div class="hero-medal reveal" style="width:74px;height:74px;">${monogramSvg}</div>
      <h2 class="closing-msg reveal">${esc(t.closingLine)}</h2>
      <div class="closing-names reveal">${esc(data.groomName)} &amp; ${esc(data.brideName)}</div>
      <p class="closing-family reveal">${esc(data.closingText)}</p>
      ${data.creditText ? `<div class="credit-badge">${esc(data.creditText)}</div>` : ''}
    </section>
  </main>

  <!-- Musik: MP3 Audio atau Tombol YouTube -->
  ${data.musicMode === 'mp3' && audioSrc ? `
    <audio id="bg-music" src="${audioSrc}" loop preload="auto"></audio>
    <button type="button" id="music-fab" class="icon-only is-paused" aria-label="Putar / Jeda Musik" style="display:none;">
      <span class="eq-bars"><i></i><i></i><i></i></span>
    </button>
  ` : data.musicMode === 'youtube' && data.youtubeUrl ? `
    <a id="music-fab" href="${esc(data.youtubeUrl)}" target="_blank" rel="noopener noreferrer" style="display:none;">
      🎵 <span>${esc(t.ourSong)}</span>
    </a>
  ` : ''}

  <!-- Lightbox Foto Fullscreen -->
  <div id="lightbox" role="dialog" aria-modal="true">
    <button type="button" id="lightbox-close" aria-label="Tutup">✕</button>
    <img id="lightbox-img" src="" alt="" />
    <p id="lightbox-cap"></p>
  </div>

  <!-- Chibi 3D AI Concierge -->
  ${data.enableChibi && chibiSrc ? `
  <div id="chibi-dock">
    <div class="chibi-bubble" id="chibi-bubble">
      <button type="button" class="chibi-bubble-close" id="chibi-bubble-close" aria-label="Tutup">×</button>
      <span class="chibi-bubble-text" id="chibi-greeting-text"></span>
      <span class="chibi-chat-pill">Chat</span>
    </div>
    <button type="button" class="chibi-btn" id="chibi-trigger" aria-label="Tanya Asisten Chibi 3D">
      <img src="${chibiSrc}" alt="Chibi 3D" />
      <span class="chibi-ai-badge">AI</span>
    </button>
  </div>

  <div id="chibi-chat-modal" role="dialog" aria-modal="true">
    <div class="chibi-sheet">
      <div class="chibi-sheet-head">
        <div class="chibi-head-left">
          <img src="${chibiSrc}" alt="Chibi" />
          <div>
            <strong>${esc(data.chibiName || `Asisten ${data.groomName} & ${data.brideName}`)}</strong>
            <span class="chibi-quota-pill" id="chibi-quota-pill">Sisa ${Number(data.chibiMaxQuestions) || 10}/${Number(data.chibiMaxQuestions) || 10} pertanyaan</span>
          </div>
        </div>
        <button type="button" class="chibi-close-btn" id="chibi-close-btn" aria-label="Tutup">✕</button>
      </div>
      <div class="chibi-messages" id="chibi-messages"></div>
      <div class="chibi-chips" id="chibi-chips">
        <button type="button" class="chibi-chip" data-q="Jam berapa akad dan resepsinya?">⏰ Jam acara?</button>
        <button type="button" class="chibi-chip" data-q="Di mana lokasi acaranya?">📍 Lokasi?</button>
        <button type="button" class="chibi-chip" data-q="Dress code-nya apa ya?">👗 Dress code?</button>
        <button type="button" class="chibi-chip" data-q="Ada info parkir atau catatan tambahan?">💡 Info tambahan?</button>
      </div>
      <form class="chibi-input-row" id="chibi-form">
        <input type="text" id="chibi-input" placeholder="Tanya apa saja soal acara..." autocomplete="off" />
        <button type="submit" id="chibi-send">Kirim</button>
      </form>
    </div>
  </div>` : ''}

  <div id="toast">${esc(t.copiedToast)}</div>

  <script>
    (function() {
      const PRELOAD = ${JSON.stringify(preloadUrls)};
      const TARGET_DATE = new Date(${JSON.stringify(targetISO)}).getTime();
      const VENUE_FULL = ${JSON.stringify(`${data.venueName}, ${data.venueAddress}`)};
      const CALENDAR_INFO = ${JSON.stringify({
        title: `Pernikahan ${data.groomName} & ${data.brideName}`,
        location: `${data.venueName}, ${data.venueAddress}`,
        details: `${data.ceremonyName} (${data.ceremonyTime}) & Resepsi (${data.receptionTime})`,
        dateISO: data.weddingDateISO || '2027-02-13',
      })};
      const RSVP_WA = ${JSON.stringify((data.rsvpWhatsapp || '').replace(/[^0-9]/g, ''))};
      const PREVIEW_GUEST = ${JSON.stringify(options.previewGuest || '')};
      const PARTICLE_MODE = ${JSON.stringify(particleMode)};
      const CHIBI_CONFIG = ${JSON.stringify({
        enabled: !!(data.enableChibi && chibiSrc),
        couple: `${data.groomName} & ${data.brideName}`,
        greeting: data.chibiGreeting || 'Hai {nama}! Aku asisten 3D {mempelai} ✨ Mau tanya jadwal, lokasi, atau dress code? Tap aku ya!',
        maxQuestions: Math.max(1, Number(data.chibiMaxQuestions) || 10),
        aiMode: data.chibiAiMode || 'openai',
        openAiUrl: (data.chibiOpenAiUrl || 'https://nbytes.id/v1').replace(/\/$/, ''),
        openAiKey: data.chibiOpenAiKey || '',
        openAiModel: data.chibiOpenAiModel || 'deepseek-v4.1-flash-1017-hemat',
        geminiKey: data.chibiGeminiKey || '',
        geminiModel: data.chibiGeminiModel || 'gemini-2.5-flash',
        proxyUrl: data.chibiProxyUrl || '',
        storageKey: `chibi_q_${(data.groomName + '_' + data.brideName + '_' + data.weddingDateISO).toLowerCase().replace(/[^a-z0-9]/g, '')}`,
        facts: {
          groom: `${data.groomName} (putra ${data.groomFather} & ${data.groomMother})`,
          bride: `${data.brideName} (putri ${data.brideFather} & ${data.brideMother})`,
          ceremony: `${data.ceremonyName}: ${data.weddingDayLabel}, ${data.weddingDateDisplay} pukul ${data.ceremonyTime}`,
          reception: `Resepsi: ${data.receptionDayDate} pukul ${data.receptionTime}`,
          venue: `${data.venueName}, ${data.venueAddress}`,
          mapsUrl: data.mapsUrl,
          dressCode: data.dressCodeReception || 'Formal / Batik',
          events: (data.events || []).map(e => `${e.name} (${e.dayDate}, ${e.time} di ${e.place}, dress code: ${e.dressCode})`),
          gifts: data.enableGift ? (data.giftAccounts || []).map(a => `${a.bank} ${a.accountNumber} a.n. ${a.accountHolder}`) : [],
          livestream: data.enableLivestream && data.livestreamUrl ? `${data.livestreamPlatform} (${data.livestreamTime}): ${data.livestreamUrl}` : '',
          extraFaq: data.chibiExtraFaq || '',
        },
      })};

      // 1. Nama Tamu dari ?to=Nama+Tamu
      const params = new URLSearchParams(window.location.search);
      const guestName = params.get('to') || PREVIEW_GUEST;
      if (guestName && guestName.trim()) {
        const pill = document.getElementById('guest-pill');
        const txt = document.getElementById('guest-name-text');
        if (pill && txt) {
          txt.textContent = guestName.trim();
          pill.style.display = 'block';
        }
        const rsvpName = document.getElementById('rsvp-name');
        if (rsvpName) rsvpName.value = guestName.trim();
      }

      // 2. Preloader semua gambar & font
      function preloadImages() {
        const jobs = PRELOAD.map(url => new Promise(res => {
          const img = new Image();
          img.onload = img.onerror = res;
          img.src = url;
        }));
        const fontJob = document.fonts ? document.fonts.ready : Promise.resolve();
        const timeout = new Promise(res => setTimeout(res, 2200));
        Promise.race([Promise.all([...jobs, fontJob]), timeout]).then(() => {
          document.getElementById('loader')?.classList.add('done');
        });
      }
      preloadImages();

      // 3. Lightweight Canvas Petals & Confetti Engine
      const canvas = document.getElementById('petal-canvas');
      const ctx = canvas.getContext('2d');
      let W = 0, H = 0, particles = [], animId = null;
      function resizeCanvas() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
      }
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);

      const PETAL_COLORS = PARTICLE_MODE === 'goldDust'
        ? ['#f6e2a9', '#d8b45c', '#fff4d1', '#c9a25e']
        : PARTICLE_MODE === 'bokeh'
        ? ['rgba(255,255,255,0.45)', 'rgba(231,207,157,0.4)', 'rgba(220,240,228,0.4)']
        : ['${theme.roseSoft}', '${theme.goldLight}', '#ffffff', '${theme.roseMain}'];
      function spawnBurst(count, originY, spread) {
        if (PARTICLE_MODE === 'none') return;
        for (let i = 0; i < count; i++) {
          const isBokeh = PARTICLE_MODE === 'bokeh';
          const isGold = PARTICLE_MODE === 'goldDust';
          const isConfetti = !isBokeh && !isGold && Math.random() > 0.55;
          particles.push({
            x: spread ? Math.random() * W : W * 0.5 + (Math.random() - 0.5) * 100,
            y: originY !== undefined ? originY : (isBokeh ? H + 20 : -10 - Math.random() * 60),
            vx: (Math.random() - 0.5) * (spread ? 1.6 : 6.2),
            vy: isBokeh ? (-1.2 - Math.random() * 1.8) : (spread ? (1.1 + Math.random() * 2.1) : (-3.5 - Math.random() * 5.2)),
            g: isBokeh ? -0.005 : (isGold ? 0.01 : (spread ? 0.015 : 0.14)),
            size: isBokeh ? (12 + Math.random() * 18) : isGold ? (2.5 + Math.random() * 3.5) : (isConfetti ? (5 + Math.random() * 5) : (7 + Math.random() * 7)),
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 0.12,
            color: PETAL_COLORS[i % PETAL_COLORS.length],
            isConfetti,
            isCircle: isBokeh || isGold,
            alpha: isBokeh ? 0.65 : 1,
          });
        }
        if (!animId) loopParticles();
      }

      function loopParticles() {
        ctx.clearRect(0, 0, W, H);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.vy += p.g;
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vr;
          if (p.y > H * 0.78 || p.y < -30) p.alpha -= 0.022;
          if (p.alpha <= 0 || p.y > H + 40 || p.y < -60) {
            particles.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.isCircle) {
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.isConfetti) {
            ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
          } else {
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
        if (particles.length > 0) {
          animId = requestAnimationFrame(loopParticles);
        } else {
          animId = null;
        }
      }

      // 4. Pembuka Buku 3D + Musik Fade-In
      const bookTrigger = document.getElementById('book-trigger');
      const coverStage = document.getElementById('cover-stage');
      const audio = document.getElementById('bg-music');
      const musicFab = document.getElementById('music-fab');
      let isOpened = false;

      function fadeInAudio() {
        if (!audio) return;
        audio.volume = 0;
        const playPromise = audio.play();
        if (playPromise && playPromise.catch) playPromise.catch(() => {});
        musicFab?.classList.remove('is-paused');
        let vol = 0;
        const iv = setInterval(() => {
          vol = Math.min(0.65, vol + 0.05);
          audio.volume = vol;
          if (vol >= 0.65) clearInterval(iv);
        }, 120);
      }

      function openBook() {
        if (isOpened) return;
        isOpened = true;
        bookTrigger.classList.add('opened');
        spawnBurst(38, -10, true);
        fadeInAudio();
        setTimeout(() => {
          coverStage.classList.add('opening');
          document.body.classList.remove('locked');
          document.getElementById('hero')?.classList.add('hero-started');
          if (musicFab) musicFab.style.display = 'inline-flex';
          const chibiDock = document.getElementById('chibi-dock');
          if (chibiDock) chibiDock.classList.add('visible');
        }, 520);
      }

      bookTrigger.addEventListener('click', openBook);
      bookTrigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') openBook();
      });

      if (audio && musicFab) {
        musicFab.addEventListener('click', () => {
          if (audio.paused) {
            audio.play().catch(() => {});
            musicFab.classList.remove('is-paused');
          } else {
            audio.pause();
            musicFab.classList.add('is-paused');
          }
        });
      }

      // 5. Save the Date: Tarik Rumbai (Anti-Scroll Bentrok) ATAU Tap
      const tassel = document.getElementById('tassel-handle');
      const parchment = document.getElementById('parchment-wrap');
      let scrollOpened = false, dragStartY = null;

      function unrollScroll() {
        if (scrollOpened) return;
        scrollOpened = true;
        parchment.classList.add('unrolled');
        tassel.classList.add('hidden');
        const rect = parchment.getBoundingClientRect();
        spawnBurst(48, Math.max(80, rect.top + 80), false);
      }

      if (tassel) {
        tassel.addEventListener('pointerdown', (e) => {
          dragStartY = e.clientY;
          tassel.setPointerCapture?.(e.pointerId);
        });
        tassel.addEventListener('pointermove', (e) => {
          if (dragStartY === null || scrollOpened) return;
          const dy = Math.max(0, Math.min(72, e.clientY - dragStartY));
          tassel.style.transform = 'translateY(' + dy + 'px)';
          if (dy > 38) {
            dragStartY = null;
            tassel.style.transform = '';
            unrollScroll();
          }
        });
        tassel.addEventListener('pointerup', (e) => {
          if (dragStartY === null) return;
          const dy = Math.abs(e.clientY - dragStartY);
          dragStartY = null;
          tassel.style.transform = '';
          if (dy < 15) unrollScroll(); // Tap langsung buka!
        });
        tassel.addEventListener('pointercancel', () => {
          dragStartY = null;
          tassel.style.transform = '';
        });
      }

      // 6. Countdown Live 1 Baris
      function tickCountdown() {
        const diff = Math.max(0, TARGET_DATE - Date.now());
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        const pad = n => String(n).padStart(2, '0');
        const elD = document.getElementById('cd-d');
        if (elD) {
          elD.textContent = d;
          document.getElementById('cd-h').textContent = pad(h);
          document.getElementById('cd-m').textContent = pad(m);
          document.getElementById('cd-s').textContent = pad(s);
        }
      }
      tickCountdown();
      setInterval(tickCountdown, 1000);

      // 7. Simpan ke Kalender (.ics download)
      document.getElementById('btn-calendar')?.addEventListener('click', () => {
        const dClean = CALENDAR_INFO.dateISO.replace(/-/g, '');
        const ics = [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//Undangan Nikah Interaktif//ID',
          'BEGIN:VEVENT',
          'DTSTART:' + dClean + 'T080000',
          'DTEND:' + dClean + 'T140000',
          'SUMMARY:' + CALENDAR_INFO.title,
          'DESCRIPTION:' + CALENDAR_INFO.details,
          'LOCATION:' + CALENDAR_INFO.location,
          'END:VEVENT',
          'END:VCALENDAR'
        ].join('\\r\\n');
        const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'save-the-date.ics';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      });

      // 8. Reusable 3D Infinite Loop Carousel (1 kartu per swipe)
      function init3DCarousel(stageId, prevId, nextId, dotsId) {
        const stage = document.getElementById(stageId);
        if (!stage) return;
        const cards = Array.from(stage.children);
        const n = cards.length;
        if (n === 0) return;
        let current = 0;

        const dotsWrap = document.getElementById(dotsId);
        const dots = [];
        if (dotsWrap) {
          cards.forEach((_, i) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'dot';
            btn.setAttribute('aria-label', 'Slide ' + (i + 1));
            btn.addEventListener('click', () => { current = i; render(); });
            dotsWrap.appendChild(btn);
            dots.push(btn);
          });
        }

        function render() {
          const prevIdx = (current - 1 + n) % n;
          const nextIdx = (current + 1) % n;
          cards.forEach((c, i) => {
            if (i === current) c.dataset.pos = 'center';
            else if (n > 1 && i === prevIdx) c.dataset.pos = 'left';
            else if (n > 1 && i === nextIdx) c.dataset.pos = 'right';
            else c.dataset.pos = 'hidden';
          });
          dots.forEach((d, i) => d.classList.toggle('active', i === current));
        }

        function go(step) { current = (current + step + n) % n; render(); }

        cards.forEach((c, i) => {
          c.addEventListener('click', () => {
            if (c.dataset.pos === 'left') go(-1);
            else if (c.dataset.pos === 'right') go(1);
          });
        });

        document.getElementById(prevId)?.addEventListener('click', () => go(-1));
        document.getElementById(nextId)?.addEventListener('click', () => go(1));

        let startX = null;
        stage.addEventListener('pointerdown', (e) => { startX = e.clientX; });
        stage.addEventListener('pointerup', (e) => {
          if (startX === null) return;
          const dx = e.clientX - startX;
          startX = null;
          if (Math.abs(dx) > 36) go(dx < 0 ? 1 : -1);
        });
        stage.addEventListener('pointercancel', () => { startX = null; });

        render();
      }
      init3DCarousel('events-carousel', 'ev-prev', 'ev-next', 'ev-dots');
      init3DCarousel('story-carousel', 'st-prev', 'st-next', 'st-dots');

      // 8b. Lightbox Foto Layar Penuh (tap kartu tengah di Kisah Kami)
      const lb = document.getElementById('lightbox');
      const lbImg = document.getElementById('lightbox-img');
      const lbCap = document.getElementById('lightbox-cap');
      document.querySelectorAll('#story-carousel .story-card').forEach(card => {
        card.addEventListener('click', () => {
          if (card.dataset.pos !== 'center' || !lb) return;
          const img = card.querySelector('img');
          const cap = card.querySelector('figcaption');
          if (img) {
            lbImg.src = img.src;
            lbCap.textContent = cap ? cap.textContent : '';
            lb.classList.add('open');
          }
        });
      });
      document.getElementById('lightbox-close')?.addEventListener('click', () => lb.classList.remove('open'));
      lb?.addEventListener('click', (e) => { if (e.target === lb) lb.classList.remove('open'); });

      // 8c. Chibi 3D AI Concierge (Batas 10 Pertanyaan + Gemini / Proxy / Smart Fallback)
      if (CHIBI_CONFIG.enabled) {
        const greetEl = document.getElementById('chibi-greeting-text');
        const bubble = document.getElementById('chibi-bubble');
        const modal = document.getElementById('chibi-chat-modal');
        const msgList = document.getElementById('chibi-messages');
        const quotaPill = document.getElementById('chibi-quota-pill');
        const chatForm = document.getElementById('chibi-form');
        const chatInput = document.getElementById('chibi-input');
        const chatSend = document.getElementById('chibi-send');

        const hr = new Date().getHours();
        const salamWaktu = hr < 11 ? 'Pagi' : hr < 15 ? 'Siang' : hr < 19 ? 'Sore' : 'Malam';
        const guestDisplay = (guestName && guestName.trim()) ? guestName.trim() : 'Kak';
        const formattedGreeting = CHIBI_CONFIG.greeting
          .replace(/\{salam\}/g, salamWaktu)
          .replace(/\{nama\}/g, guestDisplay)
          .replace(/\{mempelai\}/g, CHIBI_CONFIG.couple);
        if (greetEl) greetEl.textContent = formattedGreeting;

        let usedCount = 0;
        try { usedCount = parseInt(localStorage.getItem(CHIBI_CONFIG.storageKey) || '0', 10) || 0; } catch (_) {}

        function updateQuotaUI() {
          const rem = Math.max(0, CHIBI_CONFIG.maxQuestions - usedCount);
          if (quotaPill) quotaPill.textContent = 'Sisa ' + rem + '/' + CHIBI_CONFIG.maxQuestions + ' pertanyaan';
          if (rem <= 0) {
            chatInput.disabled = true;
            chatSend.disabled = true;
            chatInput.placeholder = 'Batas ' + CHIBI_CONFIG.maxQuestions + ' pertanyaan tercapai';
          }
        }
        updateQuotaUI();

        function appendMsg(role, text) {
          const div = document.createElement('div');
          div.className = 'msg-bubble ' + role;
          div.textContent = text;
          msgList.appendChild(div);
          msgList.scrollTop = msgList.scrollHeight;
          return div;
        }
        appendMsg('bot', formattedGreeting);

        function buildSystemPrompt() {
          const f = CHIBI_CONFIG.facts;
          return [
            'Kamu adalah asisten chibi 3D untuk undangan pernikahan ' + CHIBI_CONFIG.couple + '.',
            'ATURAN WAJIB:',
            '1. Jawab LANGSUNG dalam Bahasa Indonesia (maksimal 2-3 kalimat singkat). DILARANG menulis analisis, catatan internal, proses berpikir, atau Bahasa Inggris.',
            '2. Jika tamu bertanya SEPUTAR PERNIKAHAN (jadwal, akad, resepsi, lokasi, jarak, dress code, amplop, dll): jawab jelas, ramah, hangat, dan akurat berdasarkan data pernikahan.',
            '3. Jika tamu bertanya DI LUAR KONTEKS PERNIKAHAN (ngobrol random, bercanda, curhat, nanya rekomendasi, dll): jangan kaku atau formal! Balas santai, luwes, witty, asik, dan mengalir seperti teman ngobrol di chat WA/Threads (santai aja, tetap sopan).',
            'Data Pernikahan:',
            '- Mempelai Pria: ' + f.groom,
            '- Mempelai Wanita: ' + f.bride,
            '- ' + f.ceremony,
            '- ' + f.reception,
            '- Lokasi: ' + f.venue + ' (Maps: ' + f.mapsUrl + ')',
            '- Dress Code Resepsi: ' + f.dressCode,
            f.events.length ? '- Rangkaian Acara: ' + f.events.join('; ') : '',
            f.gifts.length ? '- Amplop Digital: ' + f.gifts.join('; ') : '',
            f.livestream ? '- Live Streaming: ' + f.livestream : '',
            f.extraFaq ? '- Info Tambahan/FAQ: ' + f.extraFaq : '',
          ].filter(Boolean).join('\\n');
        }

        function cleanAiReply(raw) {
          let txt = String(raw || '').replace(/<think>[\\s\\S]*?<\\/think>/gi, '').trim();
          if (txt.includes('<think>')) txt = txt.split('<think>')[0].trim();
          return txt;
        }

        function smartFallbackAnswer(q) {
          const low = q.toLowerCase();
          const f = CHIBI_CONFIG.facts;
          if (/jam|kapan|tanggal|waktu|akad|resepsi|jadwal|acara/.test(low)) {
            return '📅 ' + f.ceremony + '\\n🎉 ' + f.reception + (f.events.length ? '\\n\\nRangkaian lain: ' + f.events.slice(0, 3).join(' · ') : '');
          }
          if (/lokasi|alamat|dimana|di mana|gedung|maps|tempat|arah/.test(low)) {
            return '📍 Lokasinya di ' + f.venue + '. Kamu bisa langsung tap tombol "Petunjuk arah" di bagian Lokasi ya!';
          }
          if (/dress|baju|pakaian|warna|outfit|batik/.test(low)) {
            return '👗 Untuk resepsi dress code-nya: ' + f.dressCode + '. Cek juga warna dress code tiap acara di kartu Rangkaian Acara ya!';
          }
          if (/rekening|amplop|kado|gift|transfer|bank/.test(low)) {
            return f.gifts.length ? '🎁 Tanda kasih dapat melalui: ' + f.gifts.join(' atau ') + '. Terima kasih atas doa restunya!' : 'Doa restu dan kehadiranmu sudah merupakan kado terindah bagi kami 😊';
          }
          if (/live|stream|zoom|youtube|online/.test(low)) {
            return f.livestream ? '📺 Siaran langsung tersedia di ' + f.livestream : 'Saat ini acara berlangsung secara langsung di lokasi: ' + f.venue;
          }
          if (/parkir|anak|musholla|faq|tambahan|info|catatan/.test(low)) {
            return f.extraFaq ? '💡 Info tambahan:\\n' + f.extraFaq : 'Acara berlangsung di ' + f.venue + '. Sampai jumpa di hari bahagia kami!';
          }
          if (/siapa|mempelai|orang tua|ortu/.test(low)) {
            return '💍 Pernikahan ' + f.groom + ' & ' + f.bride + '. ' + f.ceremony + '.';
          }
          return 'Terima kasih pertanyaannya, ' + guestDisplay + '! ' + f.ceremony + ', ' + f.reception + ' di ' + f.venue + '.' + (f.extraFaq ? '\\n\\nInfo tambahan: ' + f.extraFaq : '');
        }

        async function askChibi(question) {
          const rem = CHIBI_CONFIG.maxQuestions - usedCount;
          if (rem <= 0) {
            appendMsg('bot', 'Kuota ' + CHIBI_CONFIG.maxQuestions + ' pertanyaanmu sudah habis ya 😊 Silakan cek detail di halaman undangan atau hubungi kami via WhatsApp.');
            return;
          }
          usedCount += 1;
          try { localStorage.setItem(CHIBI_CONFIG.storageKey, String(usedCount)); } catch (_) {}
          updateQuotaUI();

          appendMsg('user', question);
          const thinking = appendMsg('bot', 'Sebentar ya...');
          let reply = '';

          try {
            if (CHIBI_CONFIG.aiMode === 'openai' && CHIBI_CONFIG.openAiUrl && CHIBI_CONFIG.openAiKey) {
              const endpoint = CHIBI_CONFIG.openAiUrl.endsWith('/chat/completions')
                ? CHIBI_CONFIG.openAiUrl
                : CHIBI_CONFIG.openAiUrl + '/chat/completions';
              const res = await fetch(endpoint, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': 'Bearer ' + CHIBI_CONFIG.openAiKey,
                },
                body: JSON.stringify({
                  model: CHIBI_CONFIG.openAiModel,
                  messages: [
                    { role: 'system', content: buildSystemPrompt() },
                    { role: 'user', content: question },
                  ],
                  max_tokens: 1024,
                  temperature: 0.8,
                }),
              });
              if (res.ok) {
                const json = await res.json();
                reply = cleanAiReply(json?.choices?.[0]?.message?.content || '');
              }
            } else if (CHIBI_CONFIG.aiMode === 'gemini' && CHIBI_CONFIG.geminiKey) {
              const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(CHIBI_CONFIG.geminiModel) + ':generateContent?key=' + encodeURIComponent(CHIBI_CONFIG.geminiKey);
              const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  system_instruction: { parts: [{ text: buildSystemPrompt() }] },
                  contents: [{ role: 'user', parts: [{ text: question }] }],
                }),
              });
              if (res.ok) {
                const json = await res.json();
                reply = cleanAiReply(json?.candidates?.[0]?.content?.parts?.[0]?.text || '');
              }
            } else if (CHIBI_CONFIG.aiMode === 'proxy' && CHIBI_CONFIG.proxyUrl) {
              const res = await fetch(CHIBI_CONFIG.proxyUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question, systemPrompt: buildSystemPrompt() }),
              });
              if (res.ok) {
                const json = await res.json();
                reply = cleanAiReply(json?.reply || json?.text || '');
              }
            }
          } catch (_) {}

          if (!reply) reply = smartFallbackAnswer(question);
          thinking.textContent = reply.trim();
          if (CHIBI_CONFIG.maxQuestions - usedCount <= 0) {
            appendMsg('bot', 'Itu pertanyaan terakhir dari kuota ' + CHIBI_CONFIG.maxQuestions + ' pertanyaanmu 😊 Terima kasih & sampai jumpa di hari bahagia kami!');
          }
        }

        document.getElementById('chibi-trigger')?.addEventListener('click', () => {
          bubble?.style.setProperty('display', 'none');
          modal?.classList.add('open');
        });
        bubble?.addEventListener('click', (e) => {
          if (e.target.id === 'chibi-bubble-close') {
            bubble.style.display = 'none';
          } else {
            bubble.style.display = 'none';
            modal?.classList.add('open');
          }
        });
        document.getElementById('chibi-close-btn')?.addEventListener('click', () => modal?.classList.remove('open'));
        modal?.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
        document.querySelectorAll('.chibi-chip').forEach(chip => {
          chip.addEventListener('click', () => askChibi(chip.getAttribute('data-q') || chip.textContent));
        });
        chatForm?.addEventListener('submit', (e) => {
          e.preventDefault();
          const q = chatInput.value.trim();
          if (!q) return;
          chatInput.value = '';
          askChibi(q);
        });
      }

      // 9. Salin alamat & nomor rekening + Toast
      const toast = document.getElementById('toast');
      let toastTimer = null;
      function showToast() {
        if (!toast) return;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2100);
      }
      function copyText(val) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).then(showToast).catch(showToast);
        } else {
          const ta = document.createElement('textarea');
          ta.value = val; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); } catch (_) {}
          document.body.removeChild(ta);
          showToast();
        }
      }
      document.getElementById('btn-copy-addr')?.addEventListener('click', () => copyText(VENUE_FULL));
      document.querySelectorAll('[data-copy]').forEach(btn => {
        btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy') || ''));
      });

      // 10. RSVP via WhatsApp
      const rsvpForm = document.getElementById('rsvp-form');
      if (rsvpForm && RSVP_WA) {
        let attendStatus = rsvpForm.querySelector('.rsvp-choice.active')?.dataset.status || 'Hadir';
        rsvpForm.querySelectorAll('.rsvp-choice').forEach(btn => {
          btn.addEventListener('click', () => {
            rsvpForm.querySelectorAll('.rsvp-choice').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            attendStatus = btn.dataset.status;
          });
        });
        rsvpForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const name = document.getElementById('rsvp-name').value.trim();
          const guests = document.getElementById('rsvp-guests').value;
          const msg = document.getElementById('rsvp-msg').value.trim();
          const text = 'Halo! Saya ' + name + '.%0AKonfirmasi Kehadiran: ' + attendStatus + ' (' + guests + ' orang)' + (msg ? '%0AUcapan: ' + encodeURIComponent(msg) : '');
          window.open('https://wa.me/' + RSVP_WA + '?text=' + text, '_blank', 'noopener');
        });
      }

      // 11. IntersectionObserver: Reveal lembut & Jeda animasi di luar layar (PERFORMA PDF)
      const revealObs = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting) en.target.classList.add('in-view');
        });
      }, { threshold: 0.14 });
      document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

      const perfObs = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          en.target.classList.toggle('paused', !en.isIntersecting);
        });
      }, { threshold: 0.02 });
      document.querySelectorAll('.anim-section').forEach(el => perfObs.observe(el));

      // 12. Parallax mawar 3D & ayunan ronce melati saat scroll (GPU transform only)
      const melati = document.getElementById('melati-top');
      const roseLeft = document.getElementById('rose-left');
      const roseRight = document.getElementById('rose-right');
      let lastScroll = 0, ticking = false;
      window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = window.scrollY || 0;
          const vel = Math.max(-5, Math.min(5, (y - lastScroll) * 0.12));
          lastScroll = y;
          if (melati) melati.style.setProperty('--melati-sway', vel.toFixed(2) + 'deg');
          if (roseLeft) roseLeft.style.transform = 'translate3d(0,' + (y * -0.06).toFixed(1) + 'px,0) rotate(' + (y * 0.02).toFixed(1) + 'deg)';
          if (roseRight) roseRight.style.transform = 'translate3d(0,' + (y * 0.05).toFixed(1) + 'px,0) rotate(' + (y * -0.02).toFixed(1) + 'deg)';
          ticking = false;
        });
      }, { passive: true });
    })();
  </script>
</body>
</html>`;
}
