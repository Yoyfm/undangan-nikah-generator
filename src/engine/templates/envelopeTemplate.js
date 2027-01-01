import {
  esc,
  resolveCommonContext,
  SHARED_WIDGETS_CSS,
  buildSharedWidgetsHTML,
  buildSharedWidgetsJS,
} from '../sharedBlocks';

export function generateEnvelopeTemplate(data, options = { mode: 'preview' }) {
  const ctx = resolveCommonContext(data, options);
  const { theme, font, t, photos, heroPhotoSrc, dateParts, initials, ogImageUrl, pageTitle, ogDesc } = ctx;
  const events = Array.isArray(data.events) ? data.events : [];
  const isDark = !!theme.isDark;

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
      --paper: ${isDark ? '#1b1820' : '#fffdf8'};
      --font-serif: ${font.serif};
      --font-script: ${font.script};
      --font-sans: ${font.sans};
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      min-height: 100%; background: var(--ivory); color: var(--text-dark);
      font-family: var(--font-sans); overflow-x: hidden; scroll-behavior: smooth;
    }
    body.locked { overflow: hidden; height: 100svh; }

    /* ===== PEMBUKA: AMPLOP KERTAS LINEN + SEGEL LILIN 3D ===== */
    #env-stage {
      position: fixed; inset: 0; z-index: 500;
      background: radial-gradient(circle at 50% 42%, var(--blush) 0%, var(--ivory) 72%);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 24px; perspective: 1200px;
      transition: opacity 0.8s ease 0.55s, visibility 0.8s ease 0.55s, transform 0.9s ease 0.45s;
    }
    #env-stage.done { opacity: 0; visibility: hidden; transform: scale(1.08); pointer-events: none; }

    .env-guest {
      margin-bottom: 18px; text-align: center;
      padding: 8px 18px; border-radius: 999px;
      background: var(--paper); border: 1px solid rgba(201,162,94,0.5);
      box-shadow: 0 8px 20px rgba(0,0,0,0.08);
    }
    .env-guest small { display: block; font-size: 9px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--text-muted); }
    .env-guest strong { font-family: var(--font-serif); font-size: 15px; color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; }

    .envelope-wrap {
      position: relative; width: min(310px, 84vw); height: 215px;
      cursor: pointer; filter: drop-shadow(0 24px 36px rgba(0,0,0,0.22));
    }
    .env-back {
      position: absolute; inset: 0; border-radius: 10px;
      background: linear-gradient(155deg, var(--primary-light), var(--primary) 55%, var(--primary-dark));
      border: 1px solid rgba(231,207,157,0.45);
    }
    .env-letter {
      position: absolute; left: 14px; right: 14px; top: 14px; bottom: 14px;
      background: var(--paper); border-radius: 8px;
      border: 1px solid var(--gold);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 16px; text-align: center;
      transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.22s;
      z-index: 2;
    }
    .envelope-wrap.opened .env-letter { transform: translateY(-92px) scale(1.03); }
    .env-letter small { font-size: 8.5px; letter-spacing: 0.26em; text-transform: uppercase; color: var(--gold); }
    .env-letter h2 { font-family: var(--font-serif); font-size: 22px; color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; margin: 6px 0 4px; }
    .env-letter span { font-size: 10.5px; color: var(--text-muted); letter-spacing: 0.14em; }

    .env-front {
      position: absolute; inset: 0; z-index: 3; pointer-events: none;
      border-radius: 10px; overflow: hidden;
    }
    .env-front::before {
      content: ''; position: absolute; inset: 0;
      background: linear-gradient(135deg, var(--primary) 48%, transparent 50%),
                  linear-gradient(225deg, var(--primary-dark) 48%, transparent 50%);
      opacity: 0.92;
    }
    .env-front::after {
      content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 58%;
      background: linear-gradient(180deg, var(--primary-light), var(--primary-dark));
      clip-path: polygon(0 100%, 50% 24%, 100% 100%);
      border-top: 1px solid rgba(231,207,157,0.35);
    }

    .env-flap {
      position: absolute; top: 0; left: 0; right: 0; height: 56%; z-index: 4;
      transform-origin: top center;
      transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
      background: linear-gradient(180deg, var(--primary-dark), var(--primary-light));
      clip-path: polygon(0 0, 100% 0, 50% 100%);
      border-radius: 10px 10px 0 0;
    }
    .envelope-wrap.opened .env-flap { transform: rotateX(175deg); z-index: 1; }

    .wax-seal {
      position: absolute; left: 50%; top: 52%; transform: translate(-50%, -50%);
      z-index: 6; width: 64px; height: 64px; border-radius: 50%;
      background: radial-gradient(circle at 32% 30%, #f7e4b2 0%, var(--gold) 52%, #8a6423 100%);
      box-shadow: 0 8px 18px rgba(0,0,0,0.35), inset 0 2px 5px rgba(255,255,255,0.55), inset 0 -4px 8px rgba(0,0,0,0.28);
      display: flex; align-items: center; justify-content: center;
      font-family: var(--font-serif); font-size: 18px; font-weight: 700; color: #3a2308;
      border: 2px dashed rgba(255,244,210,0.55);
      transition: transform 0.35s ease, opacity 0.35s ease;
    }
    .envelope-wrap.opened .wax-seal { transform: translate(-50%, -50%) scale(0.4); opacity: 0; }

    .env-hint {
      margin-top: 22px; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase;
      color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; font-weight: 600;
      animation: pulse 2s ease-in-out infinite;
    }
    @keyframes pulse { 0%,100% { opacity: 0.55; } 50% { opacity: 1; } }

    /* ===== KONTEN STATIONERY LUXURY ===== */
    main {
      max-width: 480px; margin: 0 auto; min-height: 100vh;
      padding: 26px 16px 96px;
      display: flex; flex-direction: column; gap: 20px;
    }
    .stationery-card {
      background: var(--paper);
      border: 1px solid rgba(201,162,94,0.48);
      border-radius: 18px; padding: 28px 20px;
      text-align: center; position: relative;
      box-shadow: 0 14px 34px rgba(0,0,0,0.08);
    }
    .stationery-card::before {
      content: ''; position: absolute; inset: 8px; border-radius: 12px;
      border: 0.8px solid rgba(201,162,94,0.28); pointer-events: none;
    }
    .postmark {
      display: inline-flex; flex-direction: column; align-items: center; justify-content: center;
      width: 78px; height: 78px; border-radius: 50%;
      border: 1.5px dashed var(--gold); color: var(--gold);
      font-size: 9px; letter-spacing: 0.16em; text-transform: uppercase;
      margin-bottom: 14px;
    }
    .postmark strong { font-family: var(--font-serif); font-size: 22px; color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; line-height: 1.1; }
    .kicker { font-size: 10px; letter-spacing: 0.26em; text-transform: uppercase; color: var(--gold); font-weight: 600; margin-bottom: 8px; }
    .couple-h1 {
      font-family: ${data.fontId === 'calligraphy' ? 'var(--font-script)' : 'var(--font-serif)'};
      font-size: ${data.fontId === 'calligraphy' ? '44px' : '34px'};
      color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; line-height: 1.15;
    }
    .amp { font-family: var(--font-serif); font-style: italic; font-size: 24px; color: var(--gold); margin: 6px 0; }
    .parents { font-size: 11.5px; color: var(--text-muted); line-height: 1.55; margin-top: 4px; }
    .hero-oval {
      width: 190px; height: 245px; margin: 18px auto 0;
      border-radius: 999px; overflow: hidden;
      border: 2px solid var(--gold); padding: 4px;
    }
    .hero-oval img { width: 100%; height: 100%; object-fit: cover; border-radius: 999px; display: block; }

    .cd-strip {
      display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 16px 0;
    }
    .cd-box {
      padding: 10px 4px; border-radius: 12px;
      background: ${isDark ? 'rgba(255,255,255,0.05)' : 'var(--ivory)'};
      border: 1px solid rgba(201,162,94,0.35);
    }
    .cd-box strong { display: block; font-family: var(--font-serif); font-size: 22px; color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; }
    .cd-box span { font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-muted); }

    /* Vertical Timeline */
    .timeline { text-align: left; position: relative; padding-left: 22px; margin-top: 14px; display: flex; flex-direction: column; gap: 16px; }
    .timeline::before { content: ''; position: absolute; left: 6px; top: 6px; bottom: 6px; width: 1.5px; background: var(--gold); opacity: 0.55; }
    .tl-item { position: relative; padding: 12px 14px; border-radius: 12px; background: ${isDark ? 'rgba(255,255,255,0.04)' : 'var(--ivory)'}; border: 1px solid rgba(201,162,94,0.3); }
    .tl-item::before { content: ''; position: absolute; left: -20px; top: 16px; width: 10px; height: 10px; border-radius: 50%; background: var(--gold); border: 2px solid var(--paper); }
    .tl-item h4 { font-family: var(--font-serif); font-size: 17px; color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; margin-bottom: 4px; }
    .tl-item p { font-size: 11.5px; color: var(--text-muted); line-height: 1.55; }
    .swatch-pill { display: inline-flex; align-items: center; gap: 6px; margin-top: 6px; font-size: 10.5px; padding: 3px 10px; border-radius: 999px; border: 1px solid rgba(201,162,94,0.4); }
    .swatch-dot { width: 10px; height: 10px; border-radius: 50%; }

    /* Polaroid Grid */
    .polaroid-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 14px; }
    .polaroid {
      background: ${isDark ? '#25202b' : '#ffffff'}; padding: 7px 7px 14px; border-radius: 6px;
      border: 1px solid rgba(201,162,94,0.35); box-shadow: 0 8px 18px rgba(0,0,0,0.1);
      cursor: pointer; transition: transform 0.25s ease;
    }
    .polaroid:nth-child(odd) { transform: rotate(-1.6deg); }
    .polaroid:nth-child(even) { transform: rotate(1.6deg); }
    .polaroid img { width: 100%; aspect-ratio: 3/4; object-fit: cover; border-radius: 3px; display: block; }
    .polaroid figcaption { margin-top: 7px; font-family: var(--font-serif); font-style: italic; font-size: 11px; color: var(--text-muted); }

    .btn-main, .btn-ghost {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 11px 18px; border-radius: 999px; font-size: 12px; font-weight: 600;
      cursor: pointer; text-decoration: none;
    }
    .btn-main { background: var(--primary); color: #fff8eb; border: 1px solid var(--gold); }
    .btn-ghost { background: transparent; color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; border: 1px solid var(--gold); }

    .gift-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 12px; border-radius: 12px; background: ${isDark ? 'rgba(255,255,255,0.05)' : 'var(--ivory)'}; border: 1px solid rgba(201,162,94,0.35); text-align: left; margin-top: 10px; }
    .rsvp-box { display: flex; flex-direction: column; gap: 10px; margin-top: 12px; }
    .rsvp-box input, .rsvp-box select, .rsvp-box textarea {
      width: 100%; padding: 10px 12px; border-radius: 10px; border: 1px solid rgba(201,162,94,0.45);
      background: ${isDark ? 'rgba(255,255,255,0.06)' : '#fff'}; color: var(--text-dark); font-family: inherit; font-size: 12.5px;
    }
    .rsvp-choices { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .rsvp-choice { padding: 9px; border-radius: 10px; border: 1px solid var(--gold); background: transparent; color: var(--text-muted); font-size: 12px; cursor: pointer; }
    .rsvp-choice.active { background: var(--primary); color: #fff8eb; }
    ${SHARED_WIDGETS_CSS}
  </style>
</head>
<body class="locked">
  <!-- Pembuka Amplop Wax Seal -->
  <div id="env-stage">
    <div class="env-guest" data-guest-box style="display:none;">
      <small>${esc(t.dearGuest)}</small>
      <strong data-guest-name></strong>
    </div>
    <div class="envelope-wrap" id="env-trigger" role="button" tabindex="0">
      <div class="env-back"></div>
      <div class="env-letter">
        <small>${esc(t.coverSubtitle)}</small>
        <h2>${esc(data.groomName)} &amp; ${esc(data.brideName)}</h2>
        <span>${dateParts.dayNum} · ${dateParts.monthNum} · ${dateParts.year}</span>
      </div>
      <div class="env-front"></div>
      <div class="env-flap"></div>
      <div class="wax-seal">${esc(initials)}</div>
    </div>
    <div class="env-hint">Tap segel lilin untuk membuka surat</div>
  </div>

  <main>
    <!-- Mempelai -->
    <section class="stationery-card">
      <div class="postmark">
        <span>${esc(dateParts.monthLabel.slice(0, 3))}</span>
        <strong>${esc(dateParts.dayNum)}</strong>
        <span>${esc(dateParts.year)}</span>
      </div>
      <div class="kicker">${esc(t.togetherWith)}</div>
      <h1 class="couple-h1">${esc(data.groomName)}</h1>
      <p class="parents">${esc(t.sonOf)} ${esc(data.groomFather)} &amp; ${esc(data.groomMother)}</p>
      <div class="amp">&amp;</div>
      <h1 class="couple-h1">${esc(data.brideName)}</h1>
      <p class="parents">${esc(t.daughterOf)} ${esc(data.brideFather)} &amp; ${esc(data.brideMother)}</p>
      ${heroPhotoSrc ? `<div class="hero-oval"><img src="${heroPhotoSrc}" alt="Couple" /></div>` : ''}
      ${data.quoteText ? `<p style="margin-top:16px;font-family:var(--font-serif);font-style:italic;font-size:13px;line-height:1.7;color:var(--text-muted);">“${esc(data.quoteText)}”</p>` : ''}
    </section>

    <!-- Save the Date & Resepsi -->
    <section class="stationery-card">
      <div class="kicker">${esc(t.saveTheDate)}</div>
      <h2 style="font-family:var(--font-serif);font-size:26px;color:${isDark ? 'var(--gold-light)' : 'var(--primary)'};">${esc(data.weddingDayLabel)}, ${esc(data.weddingDateDisplay)}</h2>
      <p style="font-size:12px;color:var(--text-muted);margin-top:6px;">${esc(data.ceremonyName)} · ${esc(data.ceremonyTime)}</p>
      <p style="font-size:12px;color:var(--text-muted);margin-top:2px;">Resepsi · ${esc(data.receptionTime)}</p>

      <div class="cd-strip">
        <div class="cd-box"><strong id="cd-d">00</strong><span>${esc(t.days)}</span></div>
        <div class="cd-box"><strong id="cd-h">00</strong><span>${esc(t.hours)}</span></div>
        <div class="cd-box"><strong id="cd-m">00</strong><span>${esc(t.minutes)}</span></div>
        <div class="cd-box"><strong id="cd-s">00</strong><span>${esc(t.seconds)}</span></div>
      </div>

      <button type="button" class="btn-ghost" id="btn-calendar">📅 ${esc(t.saveCalendar)}</button>
    </section>

    <!-- Timeline Rangkaian Acara -->
    ${events.length > 0 ? `
    <section class="stationery-card">
      <div class="kicker">${esc(t.eventsLabel)}</div>
      <h2 style="font-family:var(--font-serif);font-size:26px;color:${isDark ? 'var(--gold-light)' : 'var(--primary)'};">${esc(t.eventsTitle)}</h2>
      <div class="timeline">
        ${events.map((ev) => `
          <div class="tl-item">
            <h4>${esc(ev.name)}</h4>
            <p>📅 ${esc(ev.dayDate)} · ⏰ ${esc(ev.time)}<br/>📍 ${esc(ev.place)}</p>
            <span class="swatch-pill"><span class="swatch-dot" style="background:${esc(ev.swatchColor || '#c9a25e')}"></span>${esc(ev.dressCode)}</span>
          </div>
        `).join('')}
      </div>
    </section>` : ''}

    <!-- Galeri Polaroid -->
    ${photos.length > 0 ? `
    <section class="stationery-card">
      <div class="kicker">${esc(t.storyLabel)}</div>
      <h2 style="font-family:var(--font-serif);font-size:26px;color:${isDark ? 'var(--gold-light)' : 'var(--primary)'};">${esc(t.storyTitle)}</h2>
      <div class="polaroid-grid">
        ${photos.map((p) => `
          <figure class="polaroid" data-lightbox="${p.src}" data-caption="${esc(p.caption || '')}">
            <img src="${p.src}" alt="${esc(p.caption || '')}" loading="lazy" />
            <figcaption>${esc(p.caption || '')}</figcaption>
          </figure>
        `).join('')}
      </div>
    </section>` : ''}

    <!-- Lokasi & Live Streaming -->
    <section class="stationery-card">
      <div class="kicker">${esc(t.locationLabel)}</div>
      <h2 style="font-family:var(--font-serif);font-size:24px;color:${isDark ? 'var(--gold-light)' : 'var(--primary)'};">${esc(data.venueName)}</h2>
      <p style="font-size:12px;color:var(--text-muted);line-height:1.6;margin:8px 0 16px;">${esc(data.venueAddress)}</p>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
        <a class="btn-main" href="${esc(data.mapsUrl)}" target="_blank" rel="noopener noreferrer">🗺️ ${esc(t.directionsBtn)}</a>
        <button type="button" class="btn-ghost" id="btn-copy-addr">📋 ${esc(t.copyAddressBtn)}</button>
      </div>
      ${data.enableLivestream && data.livestreamUrl ? `
        <div style="margin-top:16px;padding-top:14px;border-top:1px dashed rgba(201,162,94,0.4);">
          <a class="btn-ghost" href="${esc(data.livestreamUrl)}" target="_blank" rel="noopener noreferrer">📺 ${esc(data.livestreamPlatform || 'Live Streaming')} (${esc(data.livestreamTime || data.ceremonyTime)})</a>
        </div>` : ''}
    </section>

    <!-- Amplop Digital -->
    ${data.enableGift && (data.giftAccounts?.length > 0 || data.giftAddress) ? `
    <section class="stationery-card">
      <div class="kicker">${esc(t.giftLabel)}</div>
      <h2 style="font-family:var(--font-serif);font-size:24px;color:${isDark ? 'var(--gold-light)' : 'var(--primary)'};">${esc(t.giftTitle)}</h2>
      ${(data.giftAccounts || []).map((a) => `
        <div class="gift-row">
          <div><small style="color:var(--gold);font-weight:700;">${esc(a.bank)}</small><div style="font-family:var(--font-serif);font-size:18px;">${esc(a.accountNumber)}</div><small style="color:var(--text-muted);">a.n. ${esc(a.accountHolder)}</small></div>
          <button type="button" class="btn-ghost" style="padding:7px 12px;font-size:11px;" data-copy="${esc(a.accountNumber)}">${esc(t.copyAccountBtn)}</button>
        </div>
      `).join('')}
      ${data.giftAddress ? `<div class="gift-row"><div><small style="color:var(--gold);font-weight:700;">${esc(t.giftAddressLabel)}</small><div style="font-size:11.5px;margin-top:3px;">${esc(data.giftAddress)}</div></div><button type="button" class="btn-ghost" style="padding:7px 12px;font-size:11px;" data-copy="${esc(data.giftAddress)}">Salin</button></div>` : ''}
    </section>` : ''}

    <!-- RSVP -->
    ${data.enableRsvp && data.rsvpWhatsapp ? `
    <section class="stationery-card">
      <div class="kicker">${esc(t.rsvpLabel)}</div>
      <h2 style="font-family:var(--font-serif);font-size:24px;color:${isDark ? 'var(--gold-light)' : 'var(--primary)'};">${esc(t.rsvpTitle)}</h2>
      <form class="rsvp-box" id="rsvp-form">
        <input id="rsvp-name" type="text" required placeholder="${esc(t.rsvpNamePlaceholder)}" />
        <div class="rsvp-choices">
          <button type="button" class="rsvp-choice active" data-status="${esc(t.rsvpAttendYes)}">✓ ${esc(t.rsvpAttendYes)}</button>
          <button type="button" class="rsvp-choice" data-status="${esc(t.rsvpAttendNo)}">✕ ${esc(t.rsvpAttendNo)}</button>
        </div>
        <select id="rsvp-guests"><option value="1">1 ${esc(t.rsvpGuestsLabel)}</option><option value="2" selected>2 ${esc(t.rsvpGuestsLabel)}</option><option value="3">3 ${esc(t.rsvpGuestsLabel)}</option></select>
        <textarea id="rsvp-msg" rows="3" placeholder="${esc(t.rsvpMessagePlaceholder)}"></textarea>
        <button type="submit" class="btn-main">💬 ${esc(t.rsvpSubmitBtn)}</button>
      </form>
    </section>` : ''}

    <!-- Penutup -->
    <section class="stationery-card">
      <div class="kicker">${esc(initials)}</div>
      <h2 style="font-family:var(--font-serif);font-size:22px;color:${isDark ? 'var(--gold-light)' : 'var(--primary)'};">${esc(t.closingLine)}</h2>
      <p style="font-size:12px;color:var(--text-muted);margin-top:8px;">${esc(data.closingText)}</p>
      ${data.creditText ? `<p style="font-size:10px;color:var(--text-muted);opacity:0.7;margin-top:18px;">${esc(data.creditText)}</p>` : ''}
    </section>
  </main>

  ${buildSharedWidgetsHTML(data, ctx)}
  <script>
    ${buildSharedWidgetsJS(data, ctx, options.previewGuest)}
    (function() {
      const trig = document.getElementById('env-trigger');
      const stage = document.getElementById('env-stage');
      let opened = false;
      function openEnv() {
        if (opened) return;
        opened = true;
        trig.classList.add('opened');
        window.__startWeddingExperience?.();
        setTimeout(() => {
          stage.classList.add('done');
          document.body.classList.remove('locked');
        }, 720);
      }
      trig.addEventListener('click', openEnv);
    })();
  </script>
</body>
</html>`;
}
