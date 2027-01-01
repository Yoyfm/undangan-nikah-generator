import {
  esc,
  resolveCommonContext,
  SHARED_WIDGETS_CSS,
  buildSharedWidgetsHTML,
  buildSharedWidgetsJS,
} from '../sharedBlocks';

export function generateVogueTemplate(data, options = { mode: 'preview' }) {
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
      --font-serif: ${font.serif};
      --font-script: ${font.script};
      --font-sans: ${font.sans};
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      min-height: 100%; background: ${isDark ? '#0d0c10' : '#f9f7f4'}; color: var(--text-dark);
      font-family: var(--font-sans); overflow-x: hidden; scroll-behavior: smooth;
    }
    body.locked { overflow: hidden; height: 100svh; }

    /* ===== PEMBUKA: SAMPUL MAJALAH VOGUE FULL-BLEED ===== */
    #vogue-cover {
      position: fixed; inset: 0; z-index: 500;
      background: #121014; color: #fff;
      display: flex; flex-direction: column; justify-content: space-between;
      padding: 28px 22px 34px; overflow: hidden;
      transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.7s ease;
    }
    #vogue-cover.dismissed { transform: translateY(-100%); opacity: 0; pointer-events: none; }
    .vc-bg {
      position: absolute; inset: 0; background-size: cover; background-position: center;
      transform: scale(1.04); filter: brightness(0.62) contrast(1.06);
    }
    .vc-grad {
      position: absolute; inset: 0;
      background: linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.12) 45%, rgba(0,0,0,0.82) 100%);
    }
    .vc-top, .vc-bottom { position: relative; z-index: 2; text-align: center; }
    .vc-masthead {
      font-family: var(--font-serif); font-size: clamp(40px, 13vw, 58px);
      letter-spacing: 0.24em; font-weight: 400; color: #fff; line-height: 1;
      text-transform: uppercase;
    }
    .vc-issue {
      margin-top: 8px; font-size: 9.5px; letter-spacing: 0.32em; text-transform: uppercase;
      color: var(--gold-light); border-top: 1px solid rgba(255,255,255,0.28);
      border-bottom: 1px solid rgba(255,255,255,0.28); padding: 6px 0;
    }
    .vc-names {
      font-family: ${data.fontId === 'calligraphy' ? 'var(--font-script)' : 'var(--font-serif)'};
      font-size: ${data.fontId === 'calligraphy' ? '48px' : '38px'};
      line-height: 1.1; color: #fff; margin-bottom: 10px;
    }
    .vc-guest {
      display: inline-block; margin-bottom: 18px; padding: 6px 16px;
      border: 1px solid rgba(255,255,255,0.38); border-radius: 999px;
      font-size: 11px; letter-spacing: 0.12em; background: rgba(0,0,0,0.32);
    }
    .vc-enter-btn {
      width: 100%; max-width: 280px; padding: 14px 22px; border-radius: 999px;
      border: 1px solid var(--gold-light); background: rgba(255,255,255,0.14);
      backdrop-filter: blur(8px); color: #fff; font-size: 11px; font-weight: 600;
      letter-spacing: 0.26em; text-transform: uppercase; cursor: pointer;
    }

    /* ===== EDITORIAL SPREAD CONTENT ===== */
    main { max-width: 480px; margin: 0 auto; padding: 0 0 96px; }
    .ed-sec { padding: 48px 22px; border-bottom: 1px solid rgba(201,162,94,0.24); }
    .ed-label { font-size: 9.5px; letter-spacing: 0.3em; text-transform: uppercase; color: var(--gold); font-weight: 600; margin-bottom: 12px; display: block; }
    .ed-giant-date {
      display: flex; align-items: baseline; justify-content: space-between;
      border-top: 2px solid ${isDark ? 'var(--gold)' : 'var(--primary)'};
      border-bottom: 1px solid rgba(201,162,94,0.4);
      padding: 16px 0; margin: 14px 0 18px;
    }
    .ed-giant-date strong { font-family: var(--font-serif); font-size: 62px; line-height: 0.9; color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; }
    .ed-giant-date div { text-align: right; }
    .ed-giant-date span { display: block; font-size: 12px; letter-spacing: 0.22em; text-transform: uppercase; }

    .ed-couple-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 16px; }
    .ed-person { border-top: 1px solid var(--gold); padding-top: 12px; }
    .ed-person h3 { font-family: var(--font-serif); font-size: 24px; color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; }
    .ed-person p { font-size: 11px; color: var(--text-muted); line-height: 1.55; margin-top: 6px; }

    /* Filmstrip Horizontal Gallery */
    .filmstrip {
      display: flex; gap: 14px; overflow-x: auto; scroll-snap-type: x mandatory;
      padding: 8px 22px 16px; margin: 0 -22px; -webkit-overflow-scrolling: touch;
    }
    .film-frame {
      flex: 0 0 74%; scroll-snap-align: center;
      background: ${isDark ? '#17151c' : '#fff'}; border: 1px solid rgba(201,162,94,0.38);
      padding: 10px; cursor: pointer;
    }
    .film-frame img { width: 100%; aspect-ratio: 3/4; object-fit: cover; display: block; }
    .film-meta { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: 10.5px; color: var(--text-muted); }

    /* Editorial Event Rows */
    .ed-event-row {
      padding: 16px 0; border-bottom: 1px solid rgba(201,162,94,0.28);
      display: flex; justify-content: space-between; gap: 12px; align-items: flex-start;
    }
    .ed-event-row h4 { font-family: var(--font-serif); font-size: 20px; color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; }
    .ed-event-row p { font-size: 11.5px; color: var(--text-muted); line-height: 1.55; margin-top: 4px; }
    .ed-num { font-family: var(--font-serif); font-size: 26px; color: var(--gold); opacity: 0.7; }

    .cd-editorial { display: flex; justify-content: space-between; gap: 8px; margin: 18px 0; }
    .cd-editorial div { flex: 1; text-align: center; padding: 12px 4px; border: 1px solid rgba(201,162,94,0.35); }
    .cd-editorial strong { display: block; font-family: var(--font-serif); font-size: 24px; color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; }
    .cd-editorial span { font-size: 9px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--text-muted); }

    .ed-btn, .ed-btn-out {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 12px 20px; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase;
      font-weight: 600; cursor: pointer; text-decoration: none;
    }
    .ed-btn { background: ${isDark ? 'var(--gold)' : 'var(--primary)'}; color: ${isDark ? '#120f0a' : '#fff'}; border: none; }
    .ed-btn-out { background: transparent; color: ${isDark ? 'var(--gold-light)' : 'var(--primary)'}; border: 1px solid var(--gold); }

    .ed-form { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; }
    .ed-form input, .ed-form select, .ed-form textarea {
      width: 100%; padding: 11px 12px; border: 1px solid rgba(201,162,94,0.45);
      background: transparent; color: var(--text-dark); font-family: inherit; font-size: 12.5px;
    }
    .rsvp-choices { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .rsvp-choice { padding: 10px; border: 1px solid var(--gold); background: transparent; color: var(--text-muted); font-size: 11.5px; cursor: pointer; }
    .rsvp-choice.active { background: var(--primary); color: #fff; }
    ${SHARED_WIDGETS_CSS}
  </style>
</head>
<body class="locked">
  <!-- Sampul Majalah Vogue -->
  <div id="vogue-cover">
    ${heroPhotoSrc ? `<div class="vc-bg" style="background-image:url('${heroPhotoSrc}')"></div>` : ''}
    <div class="vc-grad"></div>
    <div class="vc-top">
      <div class="vc-masthead">${esc(initials)}</div>
      <div class="vc-issue">THE WEDDING EDITION · ${dateParts.dayNum}.${dateParts.monthNum}.${dateParts.year}</div>
    </div>
    <div class="vc-bottom">
      <h1 class="vc-names">${esc(data.groomName)} &amp; ${esc(data.brideName)}</h1>
      <div class="vc-guest" data-guest-box style="display:none;">${esc(t.dearGuest)} <strong data-guest-name></strong></div>
      <div><button type="button" class="vc-enter-btn" id="vogue-enter">OPEN EDITION →</button></div>
    </div>
  </div>

  <main>
    <section class="ed-sec">
      <span class="ed-label">01 / ${esc(t.togetherWith)}</span>
      <div class="ed-giant-date">
        <strong>${esc(dateParts.dayNum)}</strong>
        <div>
          <span>${esc(dateParts.monthLabel)}</span>
          <span style="color:var(--gold);font-weight:600;">${esc(dateParts.year)}</span>
        </div>
      </div>
      ${data.quoteText ? `<p style="font-family:var(--font-serif);font-style:italic;font-size:15px;line-height:1.7;color:var(--text-muted);">“${esc(data.quoteText)}”</p>` : ''}

      <div class="ed-couple-grid">
        <div class="ed-person">
          <span class="ed-label" style="margin-bottom:4px;">GROOM</span>
          <h3>${esc(data.groomName)}</h3>
          <p>${esc(t.sonOf)} ${esc(data.groomFather)} &amp; ${esc(data.groomMother)}</p>
        </div>
        <div class="ed-person">
          <span class="ed-label" style="margin-bottom:4px;">BRIDE</span>
          <h3>${esc(data.brideName)}</h3>
          <p>${esc(t.daughterOf)} ${esc(data.brideFather)} &amp; ${esc(data.brideMother)}</p>
        </div>
      </div>

      <div class="cd-editorial">
        <div><strong id="cd-d">00</strong><span>${esc(t.days)}</span></div>
        <div><strong id="cd-h">00</strong><span>${esc(t.hours)}</span></div>
        <div><strong id="cd-m">00</strong><span>${esc(t.minutes)}</span></div>
        <div><strong id="cd-s">00</strong><span>${esc(t.seconds)}</span></div>
      </div>
      <button type="button" class="ed-btn-out" id="btn-calendar" style="width:100%;">📅 ${esc(t.saveCalendar)}</button>
    </section>

    ${photos.length > 0 ? `
    <section class="ed-sec">
      <span class="ed-label">02 / ${esc(t.storyTitle)} — SWIPE FILMSTRIP</span>
      <div class="filmstrip">
        ${photos.map((p, i) => `
          <figure class="film-frame" data-lightbox="${p.src}" data-caption="${esc(p.caption || '')}">
            <img src="${p.src}" alt="${esc(p.caption || '')}" loading="lazy" />
            <div class="film-meta">
              <span>${esc(p.caption || `${data.groomName} & ${data.brideName}`)}</span>
              <strong>0${i + 1}/0${photos.length}</strong>
            </div>
          </figure>
        `).join('')}
      </div>
    </section>` : ''}

    ${events.length > 0 ? `
    <section class="ed-sec">
      <span class="ed-label">03 / ${esc(t.eventsTitle)}</span>
      ${events.map((ev, i) => `
        <div class="ed-event-row">
          <div>
            <h4>${esc(ev.name)}</h4>
            <p>${esc(ev.dayDate)} · ${esc(ev.time)}<br/>${esc(ev.place)}<br/><span style="color:var(--gold);">Dress Code: ${esc(ev.dressCode)}</span></p>
          </div>
          <span class="ed-num">0${i + 1}</span>
        </div>
      `).join('')}
    </section>` : ''}

    <section class="ed-sec">
      <span class="ed-label">04 / ${esc(t.receptionTitle)} &amp; ${esc(t.locationLabel)}</span>
      <h2 style="font-family:var(--font-serif);font-size:28px;color:${isDark ? 'var(--gold-light)' : 'var(--primary)'};">${esc(data.venueName)}</h2>
      <p style="font-size:12px;color:var(--text-muted);line-height:1.65;margin:8px 0 14px;">${esc(data.receptionDayDate)} · ${esc(data.receptionTime)}<br/>${esc(data.venueAddress)}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <a class="ed-btn" href="${esc(data.mapsUrl)}" target="_blank" rel="noopener noreferrer">${esc(t.directionsBtn)}</a>
        <button type="button" class="ed-btn-out" id="btn-copy-addr">${esc(t.copyAddressBtn)}</button>
      </div>
      ${data.enableLivestream && data.livestreamUrl ? `<div style="margin-top:12px;"><a class="ed-btn-out" href="${esc(data.livestreamUrl)}" target="_blank" rel="noopener noreferrer" style="width:100%;">📺 ${esc(data.livestreamPlatform || 'Live')}</a></div>` : ''}
    </section>

    ${data.enableGift && (data.giftAccounts?.length > 0 || data.giftAddress) ? `
    <section class="ed-sec">
      <span class="ed-label">05 / ${esc(t.giftTitle)}</span>
      ${(data.giftAccounts || []).map((a) => `
        <div class="ed-event-row" style="align-items:center;">
          <div><small style="color:var(--gold);letter-spacing:0.16em;">${esc(a.bank)}</small><h4>${esc(a.accountNumber)}</h4><p>a.n. ${esc(a.accountHolder)}</p></div>
          <button type="button" class="ed-btn-out" style="padding:8px 12px;" data-copy="${esc(a.accountNumber)}">SALIN</button>
        </div>
      `).join('')}
    </section>` : ''}

    ${data.enableRsvp && data.rsvpWhatsapp ? `
    <section class="ed-sec">
      <span class="ed-label">06 / ${esc(t.rsvpTitle)}</span>
      <form class="ed-form" id="rsvp-form">
        <input id="rsvp-name" type="text" required placeholder="${esc(t.rsvpNamePlaceholder)}" />
        <div class="rsvp-choices">
          <button type="button" class="rsvp-choice active" data-status="${esc(t.rsvpAttendYes)}">✓ ${esc(t.rsvpAttendYes)}</button>
          <button type="button" class="rsvp-choice" data-status="${esc(t.rsvpAttendNo)}">✕ ${esc(t.rsvpAttendNo)}</button>
        </div>
        <select id="rsvp-guests"><option value="1">1 ${esc(t.rsvpGuestsLabel)}</option><option value="2" selected>2 ${esc(t.rsvpGuestsLabel)}</option><option value="3">3 ${esc(t.rsvpGuestsLabel)}</option></select>
        <textarea id="rsvp-msg" rows="3" placeholder="${esc(t.rsvpMessagePlaceholder)}"></textarea>
        <button type="submit" class="ed-btn">${esc(t.rsvpSubmitBtn)}</button>
      </form>
    </section>` : ''}

    <section class="ed-sec" style="text-align:center;border-bottom:none;">
      <span class="ed-label">${esc(initials)}</span>
      <h2 style="font-family:var(--font-serif);font-size:26px;color:${isDark ? 'var(--gold-light)' : 'var(--primary)'};">${esc(t.closingLine)}</h2>
      <p style="font-size:12px;color:var(--text-muted);margin-top:8px;">${esc(data.closingText)}</p>
      ${data.creditText ? `<p style="font-size:10px;color:var(--text-muted);opacity:0.7;margin-top:20px;">${esc(data.creditText)}</p>` : ''}
    </section>
  </main>

  ${buildSharedWidgetsHTML(data, ctx)}
  <script>
    ${buildSharedWidgetsJS(data, ctx, options.previewGuest)}
    document.getElementById('vogue-enter')?.addEventListener('click', () => {
      document.getElementById('vogue-cover')?.classList.add('dismissed');
      document.body.classList.remove('locked');
      window.__startWeddingExperience?.();
    });
  </script>
</body>
</html>`;
}
