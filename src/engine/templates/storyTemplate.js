import {
  esc,
  resolveCommonContext,
  SHARED_WIDGETS_CSS,
  buildSharedWidgetsHTML,
  buildSharedWidgetsJS,
} from '../sharedBlocks';

export function generateStoryTemplate(data, options = { mode: 'preview' }) {
  const ctx = resolveCommonContext(data, options);
  const { theme, font, t, photos, heroPhotoSrc, dateParts, initials, ogImageUrl, pageTitle, ogDesc } = ctx;
  const events = Array.isArray(data.events) ? data.events : [];

  const slides = [
    // Slide 0: Cover Story
    `<div class="story-slide active" style="background:linear-gradient(160deg, var(--primary-dark), #0b0a0e);">
      ${heroPhotoSrc ? `<div class="slide-bg" style="background-image:url('${heroPhotoSrc}')"></div>` : ''}
      <div class="slide-shade"></div>
      <div class="slide-body" style="justify-content:flex-end;padding-bottom:84px;">
        <span class="pill-tag">${esc(t.coverSubtitle)} · ${dateParts.dayNum}.${dateParts.monthNum}.${dateParts.year}</span>
        <h1 class="story-h1">${esc(data.groomName)} &amp; ${esc(data.brideName)}</h1>
        <div class="story-guest" data-guest-box style="display:none;">${esc(t.dearGuest)} <strong data-guest-name></strong></div>
        <button type="button" class="story-cta" id="story-start-btn">Mulai Cerita Kami →</button>
      </div>
    </div>`,

    // Slide 1: Mempelai
    `<div class="story-slide" style="background:radial-gradient(circle at 20% 20%, var(--primary-light), var(--primary-dark));">
      <div class="slide-body">
        <span class="pill-tag">${esc(t.togetherWith)}</span>
        <h2 class="story-h1" style="font-size:34px;">${esc(data.groomName)}</h2>
        <p class="story-p">${esc(t.sonOf)} ${esc(data.groomFather)} &amp; ${esc(data.groomMother)}</p>
        <div style="font-family:var(--font-serif);font-size:28px;color:var(--gold-light);margin:6px 0;">&amp;</div>
        <h2 class="story-h1" style="font-size:34px;">${esc(data.brideName)}</h2>
        <p class="story-p">${esc(t.daughterOf)} ${esc(data.brideFather)} &amp; ${esc(data.brideMother)}</p>
        ${data.quoteText ? `<div class="glass-card" style="margin-top:16px;font-family:var(--font-serif);font-style:italic;font-size:13px;">“${esc(data.quoteText)}”</div>` : ''}
      </div>
    </div>`,

    // Slide 2: Save the Date & Countdown
    `<div class="story-slide" style="background:linear-gradient(155deg, #15141f, var(--primary));">
      <div class="slide-body">
        <span class="pill-tag">${esc(t.saveTheDate)}</span>
        <div style="font-family:var(--font-serif);font-size:74px;line-height:0.95;color:var(--gold-light);font-weight:700;">${esc(dateParts.dayNum)}</div>
        <div style="font-size:14px;letter-spacing:0.28em;text-transform:uppercase;margin:6px 0 4px;">${esc(dateParts.monthLabel)} ${esc(dateParts.year)}</div>
        <p class="story-p">${esc(data.ceremonyName)} · ${esc(data.ceremonyTime)}<br/>Resepsi · ${esc(data.receptionTime)}</p>
        <div class="story-cd">
          <div><strong id="cd-d">00</strong><span>${esc(t.days)}</span></div>
          <div><strong id="cd-h">00</strong><span>${esc(t.hours)}</span></div>
          <div><strong id="cd-m">00</strong><span>${esc(t.minutes)}</span></div>
          <div><strong id="cd-s">00</strong><span>${esc(t.seconds)}</span></div>
        </div>
        <button type="button" class="story-cta" id="btn-calendar">📅 ${esc(t.saveCalendar)}</button>
      </div>
    </div>`,

    // Slide 3: Rangkaian Acara
    ...(events.length > 0
      ? [
          `<div class="story-slide" style="background:linear-gradient(160deg, var(--primary-dark), #181421);">
            <div class="slide-body" style="justify-content:flex-start;padding-top:62px;overflow-y:auto;">
              <span class="pill-tag">${esc(t.eventsTitle)}</span>
              <div style="width:100%;display:flex;flex-direction:column;gap:10px;margin-top:8px;">
                ${events
                  .map(
                    (ev) => `
                  <div class="glass-card" style="text-align:left;">
                    <strong style="font-family:var(--font-serif);font-size:17px;color:var(--gold-light);">${esc(ev.name)}</strong>
                    <div style="font-size:11.5px;opacity:0.9;margin-top:4px;line-height:1.5;">📅 ${esc(ev.dayDate)} · ⏰ ${esc(ev.time)}<br/>📍 ${esc(ev.place)} · 👗 ${esc(ev.dressCode)}</div>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>
          </div>`,
        ]
      : []),

    // Slide 4: Kisah Kami (Galeri)
    ...(photos.length > 0
      ? [
          `<div class="story-slide" style="background:linear-gradient(160deg, #121018, var(--primary-dark));">
            <div class="slide-body" style="justify-content:flex-start;padding-top:62px;overflow-y:auto;">
              <span class="pill-tag">${esc(t.storyTitle)} · TAP FOTO</span>
              <div class="story-photo-grid">
                ${photos
                  .map(
                    (p) =>
                      `<img src="${p.src}" alt="${esc(p.caption || '')}" data-lightbox="${p.src}" data-caption="${esc(p.caption || '')}" />`
                  )
                  .join('')}
              </div>
            </div>
          </div>`,
        ]
      : []),

    // Slide 5: Lokasi & Amplop
    `<div class="story-slide" style="background:linear-gradient(155deg, var(--primary), #111018);">
      <div class="slide-body" style="justify-content:flex-start;padding-top:62px;overflow-y:auto;">
        <span class="pill-tag">${esc(t.locationLabel)}</span>
        <h2 style="font-family:var(--font-serif);font-size:26px;color:var(--gold-light);">${esc(data.venueName)}</h2>
        <p class="story-p" style="margin:6px 0 12px;">${esc(data.venueAddress)}</p>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:14px;">
          <a class="story-cta" href="${esc(data.mapsUrl)}" target="_blank" rel="noopener noreferrer">🗺️ ${esc(t.directionsBtn)}</a>
          <button type="button" class="story-cta-out" id="btn-copy-addr">📋 ${esc(t.copyAddressBtn)}</button>
        </div>
        ${data.enableLivestream && data.livestreamUrl ? `<a class="story-cta-out" href="${esc(data.livestreamUrl)}" target="_blank" rel="noopener noreferrer" style="margin-bottom:14px;">📺 ${esc(data.livestreamPlatform || 'Live')}</a>` : ''}
        ${data.enableGift && data.giftAccounts?.length > 0 ? `
          <div style="width:100%;display:flex;flex-direction:column;gap:8px;">
            ${data.giftAccounts.map((a) => `
              <div class="glass-card" style="display:flex;justify-content:space-between;align-items:center;text-align:left;">
                <div><small style="color:var(--gold-light);">${esc(a.bank)}</small><div style="font-family:var(--font-serif);font-size:17px;">${esc(a.accountNumber)}</div><small style="opacity:0.8;">a.n. ${esc(a.accountHolder)}</small></div>
                <button type="button" class="story-cta-out" style="padding:6px 11px;font-size:10.5px;" data-copy="${esc(a.accountNumber)}">Salin</button>
              </div>
            `).join('')}
          </div>` : ''}
      </div>
    </div>`,

    // Slide 6: RSVP & Penutup
    `<div class="story-slide" style="background:radial-gradient(circle at 50% 25%, var(--primary-light), #0e0c14);">
      <div class="slide-body" style="justify-content:flex-start;padding-top:62px;overflow-y:auto;">
        <span class="pill-tag">${esc(initials)} · ${esc(t.rsvpLabel)}</span>
        <h2 style="font-family:var(--font-serif);font-size:24px;color:var(--gold-light);">${esc(t.closingLine)}</h2>
        <p class="story-p" style="margin:4px 0 12px;">${esc(data.closingText)}</p>
        ${data.enableRsvp && data.rsvpWhatsapp ? `
          <form class="story-form" id="rsvp-form">
            <input id="rsvp-name" type="text" required placeholder="${esc(t.rsvpNamePlaceholder)}" />
            <div class="rsvp-choices">
              <button type="button" class="rsvp-choice active" data-status="${esc(t.rsvpAttendYes)}">✓ ${esc(t.rsvpAttendYes)}</button>
              <button type="button" class="rsvp-choice" data-status="${esc(t.rsvpAttendNo)}">✕ ${esc(t.rsvpAttendNo)}</button>
            </div>
            <select id="rsvp-guests"><option value="1">1 ${esc(t.rsvpGuestsLabel)}</option><option value="2" selected>2 ${esc(t.rsvpGuestsLabel)}</option><option value="3">3 ${esc(t.rsvpGuestsLabel)}</option></select>
            <textarea id="rsvp-msg" rows="2" placeholder="${esc(t.rsvpMessagePlaceholder)}"></textarea>
            <button type="submit" class="story-cta" style="width:100%;">💬 ${esc(t.rsvpSubmitBtn)}</button>
          </form>` : ''}
        ${data.creditText ? `<p style="font-size:10px;opacity:0.65;margin-top:16px;">${esc(data.creditText)}</p>` : ''}
      </div>
    </div>`,
  ];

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
      --gold: ${theme.gold};
      --gold-light: ${theme.goldLight};
      --font-serif: ${font.serif};
      --font-script: ${font.script};
      --font-sans: ${font.sans};
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { height: 100%; background: #0c0b10; color: #fffaf2; font-family: var(--font-sans); overflow: hidden; }

    #story-shell {
      position: relative; width: 100%; max-width: 480px; height: 100svh; margin: 0 auto; overflow: hidden;
      background: #0c0b10;
    }

    /* Progress Bars */
    .story-bars {
      position: absolute; top: 12px; left: 12px; right: 12px; z-index: 40;
      display: flex; gap: 5px;
    }
    .story-bar { flex: 1; height: 3px; border-radius: 99px; background: rgba(255,255,255,0.25); overflow: hidden; cursor: pointer; }
    .story-bar span { display: block; height: 100%; width: 0; background: var(--gold-light); transition: width 0.35s ease; }
    .story-bar.done span, .story-bar.active span { width: 100%; }

    .story-slide {
      position: absolute; inset: 0; opacity: 0; pointer-events: none;
      transform: scale(1.03); transition: opacity 0.4s ease, transform 0.45s ease;
    }
    .story-slide.active { opacity: 1; pointer-events: auto; transform: scale(1); z-index: 5; }
    .slide-bg { position: absolute; inset: 0; background-size: cover; background-position: center; filter: brightness(0.66); }
    .slide-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.15) 45%, rgba(0,0,0,0.86) 100%); }
    .slide-body {
      position: relative; z-index: 2; width: 100%; height: 100%;
      padding: 48px 22px 92px;
      display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
    }

    .pill-tag {
      display: inline-block; padding: 5px 14px; border-radius: 999px;
      background: rgba(255,255,255,0.12); border: 1px solid rgba(231,207,157,0.45);
      font-size: 9.5px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--gold-light);
      margin-bottom: 12px;
    }
    .story-h1 {
      font-family: ${data.fontId === 'calligraphy' ? 'var(--font-script)' : 'var(--font-serif)'};
      font-size: ${data.fontId === 'calligraphy' ? '48px' : '38px'};
      line-height: 1.12; color: #fff; margin-bottom: 8px;
    }
    .story-p { font-size: 12px; color: rgba(255,250,242,0.82); line-height: 1.6; max-width: 310px; }
    .story-guest { margin: 8px 0 14px; font-size: 12px; padding: 6px 14px; border-radius: 999px; background: rgba(0,0,0,0.4); border: 1px solid rgba(255,255,255,0.28); }
    .glass-card {
      width: 100%; padding: 12px 14px; border-radius: 14px;
      background: rgba(255,255,255,0.1); backdrop-filter: blur(8px);
      border: 1px solid rgba(231,207,157,0.32);
    }
    .story-cd { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; width: 100%; max-width: 320px; margin: 18px 0; }
    .story-cd div { padding: 10px 4px; border-radius: 12px; background: rgba(255,255,255,0.1); border: 1px solid rgba(231,207,157,0.35); }
    .story-cd strong { display: block; font-family: var(--font-serif); font-size: 22px; color: var(--gold-light); }
    .story-cd span { font-size: 9px; text-transform: uppercase; opacity: 0.8; }

    .story-photo-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%; margin-top: 8px; }
    .story-photo-grid img { width: 100%; aspect-ratio: 3/4; object-fit: cover; border-radius: 12px; border: 1px solid rgba(231,207,157,0.45); cursor: pointer; display: block; }

    .story-cta, .story-cta-out {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 11px 20px; border-radius: 999px; font-size: 12px; font-weight: 600;
      cursor: pointer; text-decoration: none;
    }
    .story-cta { background: linear-gradient(135deg, var(--gold-light), var(--gold)); color: #1b1109; border: none; }
    .story-cta-out { background: rgba(255,255,255,0.1); color: #fff; border: 1px solid rgba(231,207,157,0.55); }

    .story-form { width: 100%; display: flex; flex-direction: column; gap: 8px; }
    .story-form input, .story-form select, .story-form textarea {
      width: 100%; padding: 9px 11px; border-radius: 10px;
      border: 1px solid rgba(231,207,157,0.4); background: rgba(255,255,255,0.1); color: #fff;
      font-family: inherit; font-size: 12px;
    }
    .story-form option { color: #111; }
    .rsvp-choices { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .rsvp-choice { padding: 8px; border-radius: 10px; border: 1px solid var(--gold); background: transparent; color: #fff; font-size: 11.5px; cursor: pointer; }
    .rsvp-choice.active { background: var(--gold); color: #1b1109; font-weight: 600; }

    /* Story Nav Pill */
    .story-nav {
      position: absolute; left: 50%; bottom: 20px; transform: translateX(-50%); z-index: 45;
      display: flex; align-items: center; gap: 10px;
      padding: 6px 12px; border-radius: 999px;
      background: rgba(0,0,0,0.48); backdrop-filter: blur(8px);
      border: 1px solid rgba(255,255,255,0.22);
    }
    .story-nav button {
      width: 30px; height: 30px; border-radius: 50%; border: none;
      background: rgba(255,255,255,0.16); color: #fff; font-size: 16px; cursor: pointer;
    }
    .story-nav span { font-size: 11px; letter-spacing: 0.14em; color: var(--gold-light); min-width: 44px; text-align: center; }
    ${SHARED_WIDGETS_CSS}
  </style>
</head>
<body>
  <div id="story-shell">
    <div class="story-bars" id="story-bars">
      ${slides.map((_, i) => `<div class="story-bar ${i === 0 ? 'active' : ''}" data-go="${i}"><span></span></div>`).join('')}
    </div>

    ${slides.join('')}

    <div class="story-nav">
      <button type="button" id="st-prev-slide" aria-label="Sebelumnya">‹</button>
      <span id="st-counter">1 / ${slides.length}</span>
      <button type="button" id="st-next-slide" aria-label="Berikutnya">›</button>
    </div>
  </div>

  ${buildSharedWidgetsHTML(data, ctx)}
  <script>
    ${buildSharedWidgetsJS(data, ctx, options.previewGuest)}
    (function() {
      const slideEls = Array.from(document.querySelectorAll('.story-slide'));
      const barEls = Array.from(document.querySelectorAll('.story-bar'));
      const counter = document.getElementById('st-counter');
      let idx = 0, started = false;

      function startOnce() {
        if (!started) {
          started = true;
          window.__startWeddingExperience?.();
        }
      }

      function show(next) {
        idx = Math.max(0, Math.min(slideEls.length - 1, next));
        slideEls.forEach((s, i) => s.classList.toggle('active', i === idx));
        barEls.forEach((b, i) => {
          b.classList.toggle('done', i < idx);
          b.classList.toggle('active', i === idx);
        });
        if (counter) counter.textContent = (idx + 1) + ' / ' + slideEls.length;
        if (idx > 0) startOnce();
      }

      document.getElementById('story-start-btn')?.addEventListener('click', () => { startOnce(); show(1); });
      document.getElementById('st-prev-slide')?.addEventListener('click', () => show(idx - 1));
      document.getElementById('st-next-slide')?.addEventListener('click', () => show(idx + 1));
      barEls.forEach(b => b.addEventListener('click', () => show(Number(b.getAttribute('data-go')) || 0)));
    })();
  </script>
</body>
</html>`;
}
