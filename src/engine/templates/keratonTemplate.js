import {
  esc,
  resolveCommonContext,
  SHARED_WIDGETS_CSS,
  buildSharedWidgetsHTML,
  buildSharedWidgetsJS,
} from '../sharedBlocks';

const GUNUNGAN_SVG = `<svg viewBox="0 0 160 220" width="110" height="150" aria-hidden="true">
  <defs>
    <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff0be"/>
      <stop offset="50%" stop-color="#d4a64a"/>
      <stop offset="100%" stop-color="#8c621d"/>
    </linearGradient>
  </defs>
  <path d="M80 8 C96 42 132 95 144 152 C148 172 138 192 120 198 L108 212 H52 L40 198 C22 192 12 172 16 152 C28 95 64 42 80 8 Z" fill="url(#gGold)" stroke="#fff3cd" stroke-width="2"/>
  <path d="M80 28 C92 56 118 98 128 148 C130 164 122 178 108 184 H52 C38 178 30 164 32 148 C42 98 68 56 80 28 Z" fill="none" stroke="#422618" stroke-width="1.5" opacity="0.7"/>
  <path d="M80 46 V184 M80 88 C62 84 48 96 46 114 M80 88 C98 84 112 96 114 114 M80 124 C60 122 46 136 44 154 M80 124 C100 122 114 136 116 154" fill="none" stroke="#422618" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
  <circle cx="80" cy="70" r="7" fill="#422618" opacity="0.8"/>
</svg>`;

export function generateKeratonTemplate(data, options = { mode: 'preview' }) {
  const ctx = resolveCommonContext(data, options);
  const { theme, font, t, photos, heroPhotoSrc, dateParts, initials, ogImageUrl, pageTitle, ogDesc } = ctx;
  const events = Array.isArray(data.events) ? data.events : [];
  const isDark = !!theme.isDark;
  const wood = isDark ? theme.primary : '#3a2114';
  const woodDark = isDark ? theme.primaryDark : '#22120a';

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
      --primary: ${wood};
      --primary-dark: ${woodDark};
      --primary-light: ${theme.primaryLight};
      --ivory: ${isDark ? theme.ivory : '#faf3e6'};
      --blush: ${isDark ? theme.blush : '#efe0c6'};
      --gold: ${theme.gold};
      --gold-light: ${theme.goldLight};
      --text-dark: ${theme.textDark};
      --text-muted: ${theme.textMuted};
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

    /* ===== PEMBUKA: DUA DAUN PINTU GEBYOK + GUNUNGAN EMAS ===== */
    #gate-stage {
      position: fixed; inset: 0; z-index: 500; overflow: hidden;
      display: flex; align-items: center; justify-content: center;
      pointer-events: auto; transition: visibility 0.9s ease 0.7s;
    }
    #gate-stage.opened { visibility: hidden; pointer-events: none; }

    .gate-door {
      position: absolute; top: 0; bottom: 0; width: 50.5%;
      background:
        repeating-linear-gradient(90deg, rgba(212,166,74,0.06) 0 18px, transparent 18px 36px),
        linear-gradient(180deg, var(--primary-dark) 0%, var(--primary) 50%, var(--primary-dark) 100%);
      transition: transform 1.05s cubic-bezier(0.22, 1, 0.36, 1);
      box-shadow: inset 0 0 40px rgba(0,0,0,0.45);
    }
    .gate-door.left { left: 0; border-right: 2px solid var(--gold); }
    .gate-door.right { right: 0; border-left: 2px solid var(--gold); }
    .gate-door::before {
      content: ''; position: absolute; inset: 16px;
      border: 1.5px solid rgba(231,207,157,0.45);
      border-radius: 6px;
    }
    #gate-stage.opened .gate-door.left { transform: translateX(-102%); }
    #gate-stage.opened .gate-door.right { transform: translateX(102%); }

    .gate-center {
      position: relative; z-index: 5; text-align: center;
      display: flex; flex-direction: column; align-items: center; gap: 10px;
      cursor: pointer; padding: 16px;
      transition: opacity 0.45s ease, transform 0.55s ease;
    }
    #gate-stage.opened .gate-center { opacity: 0; transform: scale(1.18); }

    .gunungan-glow {
      filter: drop-shadow(0 0 22px rgba(212,166,74,0.55));
      animation: floatG 3.2s ease-in-out infinite;
    }
    @keyframes floatG { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }

    .gate-names {
      font-family: ${data.fontId === 'calligraphy' ? 'var(--font-script)' : 'var(--font-serif)'};
      font-size: ${data.fontId === 'calligraphy' ? '40px' : '30px'};
      color: var(--gold-light); text-shadow: 0 3px 14px rgba(0,0,0,0.6);
    }
    .gate-guest {
      padding: 6px 16px; border-radius: 999px;
      background: rgba(0,0,0,0.45); border: 1px solid rgba(231,207,157,0.55);
      color: #fff6e5; font-size: 11.5px;
    }
    .gate-btn {
      margin-top: 6px; padding: 11px 24px; border-radius: 999px;
      background: linear-gradient(135deg, #f3d792, #c49635);
      color: #24130a; border: none; font-size: 11px; font-weight: 700;
      letter-spacing: 0.2em; text-transform: uppercase; cursor: pointer;
      box-shadow: 0 8px 22px rgba(0,0,0,0.4);
    }

    /* ===== KONTEN KERATON NUSANTARA ===== */
    main {
      max-width: 480px; margin: 0 auto; padding: 28px 16px 96px;
      background:
        radial-gradient(circle at 50% 0%, rgba(212,166,74,0.16), transparent 45%),
        var(--ivory);
      display: flex; flex-direction: column; gap: 22px;
    }
    .keraton-panel {
      background: ${isDark ? 'linear-gradient(160deg, var(--blush), var(--primary-dark))' : '#fffbf3'};
      border: 1.5px solid var(--gold); border-radius: 20px;
      padding: 28px 20px; text-align: center; position: relative;
      box-shadow: 0 14px 32px rgba(36,19,10,0.1);
    }
    .keraton-panel::before {
      content: ''; position: absolute; inset: 7px; border-radius: 14px;
      border: 0.8px solid rgba(201,162,94,0.4); pointer-events: none;
    }
    .k-kicker { font-size: 10px; letter-spacing: 0.28em; text-transform: uppercase; color: var(--gold); font-weight: 600; margin-bottom: 8px; }
    .k-title { font-family: var(--font-serif); font-size: 26px; color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; margin-bottom: 8px; }
    .k-couple {
      font-family: ${data.fontId === 'calligraphy' ? 'var(--font-script)' : 'var(--font-serif)'};
      font-size: ${data.fontId === 'calligraphy' ? '44px' : '34px'};
      color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; line-height: 1.15;
    }
    .k-photo {
      width: 210px; height: 265px; margin: 16px auto;
      border-radius: 110px 110px 14px 14px; overflow: hidden;
      border: 2px solid var(--gold); padding: 4px;
    }
    .k-photo img { width: 100%; height: 100%; object-fit: cover; border-radius: 106px 106px 10px 10px; display: block; }

    .k-cd { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 16px 0; }
    .k-cd div { padding: 10px 4px; border-radius: 12px; background: var(--primary); color: var(--gold-light); border: 1px solid var(--gold); }
    .k-cd strong { display: block; font-family: var(--font-serif); font-size: 22px; }
    .k-cd span { font-size: 9px; text-transform: uppercase; letter-spacing: 0.1em; opacity: 0.85; }

    .k-event {
      padding: 14px; border-radius: 14px; margin-top: 12px;
      background: ${isDark ? 'rgba(255,255,255,0.04)' : '#f8efe0'};
      border: 1px solid rgba(201,162,94,0.45); text-align: left;
    }
    .k-event h4 { font-family: var(--font-serif); font-size: 18px; color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; }
    .k-event p { font-size: 11.5px; color: var(--text-muted); line-height: 1.55; margin-top: 4px; }

    .k-gallery { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 14px; }
    .k-gallery img { width: 100%; aspect-ratio: 3/4; object-fit: cover; border-radius: 12px; border: 1.5px solid var(--gold); cursor: pointer; display: block; }

    .k-btn, .k-btn-out {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 11px 18px; border-radius: 999px; font-size: 12px; font-weight: 600;
      cursor: pointer; text-decoration: none;
    }
    .k-btn { background: linear-gradient(135deg, #e7c87d, #b8872b); color: #24130a; border: none; }
    .k-btn-out { background: transparent; color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; border: 1px solid var(--gold); }

    .rsvp-box { display: flex; flex-direction: column; gap: 10px; margin-top: 12px; }
    .rsvp-box input, .rsvp-box select, .rsvp-box textarea {
      width: 100%; padding: 10px 12px; border-radius: 10px; border: 1px solid rgba(201,162,94,0.5);
      background: ${isDark ? 'rgba(255,255,255,0.06)' : '#fff'}; color: var(--text-dark); font-family: inherit; font-size: 12.5px;
    }
    .rsvp-choices { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .rsvp-choice { padding: 9px; border-radius: 10px; border: 1px solid var(--gold); background: transparent; color: var(--text-muted); font-size: 12px; cursor: pointer; }
    .rsvp-choice.active { background: var(--primary); color: var(--gold-light); }
    ${SHARED_WIDGETS_CSS}
  </style>
</head>
<body class="locked">
  <!-- Pintu Gebyok + Gunungan -->
  <div id="gate-stage">
    <div class="gate-door left"></div>
    <div class="gate-door right"></div>
    <div class="gate-center" id="gate-trigger" role="button" tabindex="0">
      <div class="gunungan-glow">${GUNUNGAN_SVG}</div>
      <div class="k-kicker" style="color:var(--gold-light);margin:0;">${esc(t.coverSubtitle)}</div>
      <div class="gate-names">${esc(data.groomName)} &amp; ${esc(data.brideName)}</div>
      <div class="gate-guest" data-guest-box style="display:none;">${esc(t.dearGuest)} <strong data-guest-name></strong></div>
      <button type="button" class="gate-btn">Buka Pintu Undangan</button>
    </div>
  </div>

  <main>
    <section class="keraton-panel">
      <div style="transform:scale(0.5);margin:-32px 0 -24px;">${GUNUNGAN_SVG}</div>
      <div class="k-kicker">${esc(t.togetherWith)}</div>
      <h1 class="k-couple">${esc(data.groomName)}</h1>
      <p style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">${esc(t.sonOf)} ${esc(data.groomFather)} &amp; ${esc(data.groomMother)}</p>
      <div style="font-family:var(--font-serif);font-size:24px;color:var(--gold);margin:6px 0;">&amp;</div>
      <h1 class="k-couple">${esc(data.brideName)}</h1>
      <p style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">${esc(t.daughterOf)} ${esc(data.brideFather)} &amp; ${esc(data.brideMother)}</p>
      ${heroPhotoSrc ? `<div class="k-photo"><img src="${heroPhotoSrc}" alt="Mempelai" /></div>` : ''}
      ${data.quoteText ? `<p style="font-family:var(--font-serif);font-style:italic;font-size:13px;line-height:1.7;color:var(--text-muted);">“${esc(data.quoteText)}”</p>` : ''}
    </section>

    <section class="keraton-panel">
      <div class="k-kicker">${esc(t.saveTheDate)}</div>
      <h2 class="k-title">${esc(data.weddingDayLabel)}, ${esc(data.weddingDateDisplay)}</h2>
      <p style="font-size:12px;color:var(--text-muted);">${esc(data.ceremonyName)} (${esc(data.ceremonyTime)}) · Resepsi (${esc(data.receptionTime)})</p>
      <div class="k-cd">
        <div><strong id="cd-d">00</strong><span>${esc(t.days)}</span></div>
        <div><strong id="cd-h">00</strong><span>${esc(t.hours)}</span></div>
        <div><strong id="cd-m">00</strong><span>${esc(t.minutes)}</span></div>
        <div><strong id="cd-s">00</strong><span>${esc(t.seconds)}</span></div>
      </div>
      <button type="button" class="k-btn" id="btn-calendar">📅 ${esc(t.saveCalendar)}</button>
    </section>

    ${events.length > 0 ? `
    <section class="keraton-panel">
      <div class="k-kicker">${esc(t.eventsLabel)}</div>
      <h2 class="k-title">${esc(t.eventsTitle)}</h2>
      ${events.map((ev) => `
        <div class="k-event">
          <h4>${esc(ev.name)}</h4>
          <p>📅 ${esc(ev.dayDate)} · ⏰ ${esc(ev.time)}<br/>📍 ${esc(ev.place)}<br/>👗 Dress Code: <strong>${esc(ev.dressCode)}</strong></p>
        </div>
      `).join('')}
    </section>` : ''}

    ${photos.length > 0 ? `
    <section class="keraton-panel">
      <div class="k-kicker">${esc(t.storyLabel)}</div>
      <h2 class="k-title">${esc(t.storyTitle)}</h2>
      <div class="k-gallery">
        ${photos.map((p) => `<img src="${p.src}" alt="${esc(p.caption || '')}" data-lightbox="${p.src}" data-caption="${esc(p.caption || '')}" loading="lazy" />`).join('')}
      </div>
    </section>` : ''}

    <section class="keraton-panel">
      <div class="k-kicker">${esc(t.locationLabel)}</div>
      <h2 class="k-title">${esc(data.venueName)}</h2>
      <p style="font-size:12px;color:var(--text-muted);line-height:1.6;margin-bottom:16px;">${esc(data.venueAddress)}</p>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
        <a class="k-btn" href="${esc(data.mapsUrl)}" target="_blank" rel="noopener noreferrer">🗺️ ${esc(t.directionsBtn)}</a>
        <button type="button" class="k-btn-out" id="btn-copy-addr">📋 ${esc(t.copyAddressBtn)}</button>
      </div>
      ${data.enableLivestream && data.livestreamUrl ? `<div style="margin-top:12px;"><a class="k-btn-out" href="${esc(data.livestreamUrl)}" target="_blank" rel="noopener noreferrer">📺 ${esc(data.livestreamPlatform || 'Live')}</a></div>` : ''}
    </section>

    ${data.enableGift && (data.giftAccounts?.length > 0 || data.giftAddress) ? `
    <section class="keraton-panel">
      <div class="k-kicker">${esc(t.giftLabel)}</div>
      <h2 class="k-title">${esc(t.giftTitle)}</h2>
      ${(data.giftAccounts || []).map((a) => `
        <div class="k-event" style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <div><small style="color:var(--gold);font-weight:700;">${esc(a.bank)}</small><h4>${esc(a.accountNumber)}</h4><p>a.n. ${esc(a.accountHolder)}</p></div>
          <button type="button" class="k-btn-out" style="padding:7px 12px;font-size:11px;" data-copy="${esc(a.accountNumber)}">Salin</button>
        </div>
      `).join('')}
    </section>` : ''}

    ${data.enableRsvp && data.rsvpWhatsapp ? `
    <section class="keraton-panel">
      <div class="k-kicker">${esc(t.rsvpLabel)}</div>
      <h2 class="k-title">${esc(t.rsvpTitle)}</h2>
      <form class="rsvp-box" id="rsvp-form">
        <input id="rsvp-name" type="text" required placeholder="${esc(t.rsvpNamePlaceholder)}" />
        <div class="rsvp-choices">
          <button type="button" class="rsvp-choice active" data-status="${esc(t.rsvpAttendYes)}">✓ ${esc(t.rsvpAttendYes)}</button>
          <button type="button" class="rsvp-choice" data-status="${esc(t.rsvpAttendNo)}">✕ ${esc(t.rsvpAttendNo)}</button>
        </div>
        <select id="rsvp-guests"><option value="1">1 ${esc(t.rsvpGuestsLabel)}</option><option value="2" selected>2 ${esc(t.rsvpGuestsLabel)}</option><option value="3">3 ${esc(t.rsvpGuestsLabel)}</option></select>
        <textarea id="rsvp-msg" rows="3" placeholder="${esc(t.rsvpMessagePlaceholder)}"></textarea>
        <button type="submit" class="k-btn">💬 ${esc(t.rsvpSubmitBtn)}</button>
      </form>
    </section>` : ''}

    <section class="keraton-panel">
      <div class="k-kicker">${esc(initials)}</div>
      <h2 class="k-title" style="font-size:22px;">${esc(t.closingLine)}</h2>
      <p style="font-size:12px;color:var(--text-muted);">${esc(data.closingText)}</p>
      ${data.creditText ? `<p style="font-size:10px;color:var(--text-muted);opacity:0.7;margin-top:16px;">${esc(data.creditText)}</p>` : ''}
    </section>
  </main>

  ${buildSharedWidgetsHTML(data, ctx)}
  <script>
    ${buildSharedWidgetsJS(data, ctx, options.previewGuest)}
    document.getElementById('gate-trigger')?.addEventListener('click', () => {
      document.getElementById('gate-stage')?.classList.add('opened');
      document.body.classList.remove('locked');
      window.__startWeddingExperience?.();
    });
  </script>
</body>
</html>`;
}
