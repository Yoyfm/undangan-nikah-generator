import { THEME_PRESETS, LANG_DICT, FONT_PAIRINGS } from '../data/defaultData';
import { CHIBI_3D_ASSETS } from '../data/chibiAssets';

export function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function resolveCommonContext(data, options = { mode: 'preview' }) {
  const mode = options.mode || 'preview';
  const theme = THEME_PRESETS[data.themeId] || THEME_PRESETS.wine;
  const font = FONT_PAIRINGS[data.fontId] || FONT_PAIRINGS.classic;
  const t = LANG_DICT[data.language] || LANG_DICT.id;

  const photos = (data.photos && data.photos.length > 0 ? data.photos : []).map((p, idx) => {
    let src = p.dataUrl;
    if (mode === 'zip' && p.dataUrl && !p.dataUrl.startsWith('data:image/svg+xml')) {
      src = `./photos/${p.filename || `photo${idx + 1}.webp`}`;
    }
    return { ...p, src };
  });

  const heroIdx = Math.min(Math.max(0, data.heroPhotoIndex || 0), Math.max(0, photos.length - 1));
  const heroPhotoSrc = photos[heroIdx]?.src || '';

  let audioSrc = '';
  if (data.musicMode === 'mp3' && data.musicDataUrl) {
    audioSrc = mode === 'zip' ? `./${data.musicFileName || 'song.mp3'}` : data.musicDataUrl;
  }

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

  const parts = (data.weddingDateISO || '2027-02-13').split('-');
  const year = parts[0] || '2027';
  const monthIdx = Math.max(0, Math.min(11, (parseInt(parts[1], 10) || 2) - 1));
  const dayRaw = String(parseInt(parts[2], 10) || 13);
  const monthsId = ['JANUARI', 'FEBRUARI', 'MARET', 'APRIL', 'MEI', 'JUNI', 'JULI', 'AGUSTUS', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DESEMBER'];
  const monthsEn = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
  const monthLabel = data.language === 'en' ? monthsEn[monthIdx] : monthsId[monthIdx];

  const timeMatch = (data.ceremonyTime || '08:00').match(/(\d{1,2})[:.](\d{2})/);
  const hh = timeMatch ? timeMatch[1].padStart(2, '0') : '08';
  const mm = timeMatch ? timeMatch[2].padStart(2, '0') : '00';
  const targetISO = `${data.weddingDateISO || '2027-02-13'}T${hh}:${mm}:00+07:00`;

  const gInit = (data.groomName || 'H').trim().charAt(0).toUpperCase();
  const bInit = (data.brideName || 'E').trim().charAt(0).toUpperCase();

  const ogBase = (data.publishedUrl || '').replace(/\/$/, '');
  const ogImageUrl =
    ogBase && photos[heroIdx] && !photos[heroIdx].dataUrl?.startsWith('data:image/svg+xml')
      ? `${ogBase}/photos/${photos[heroIdx].filename || 'photo1.webp'}`
      : '';

  const pageTitle = `${data.groomName} & ${data.brideName} — ${t.coverSubtitle}`;
  const ogDesc = data.ogDescription || `${data.weddingDayLabel}, ${data.weddingDateDisplay} · ${data.venueName}`;

  const chibiConfig = {
    enabled: !!(data.enableChibi && chibiSrc),
    couple: `${data.groomName} & ${data.brideName}`,
    greeting:
      data.chibiGreeting ||
      'Hai {nama}! Aku asisten 3D {mempelai} ✨ Mau tanya jadwal, lokasi, atau dress code? Tap aku ya!',
    maxQuestions: Math.max(1, Number(data.chibiMaxQuestions) || 10),
    aiMode: data.chibiAiMode || 'openai',
    openAiUrl: (data.chibiOpenAiUrl || 'https://nbytes.id/v1').replace(/\/$/, ''),
    openAiKey: data.chibiOpenAiKey || '',
    openAiModel: data.chibiOpenAiModel || 'deepseek-v4.1-flash-1017-hemat',
    geminiKey: data.chibiGeminiKey || '',
    geminiModel: data.chibiGeminiModel || 'gemini-2.5-flash',
    proxyUrl: data.chibiProxyUrl || '',
    storageKey: `chibi_q_${(data.groomName + '_' + data.brideName + '_' + data.weddingDateISO)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '')}`,
    facts: {
      groom: `${data.groomName} (putra ${data.groomFather} & ${data.groomMother})`,
      bride: `${data.brideName} (putri ${data.brideFather} & ${data.brideMother})`,
      ceremony: `${data.ceremonyName}: ${data.weddingDayLabel}, ${data.weddingDateDisplay} pukul ${data.ceremonyTime}`,
      reception: `Resepsi: ${data.receptionDayDate} pukul ${data.receptionTime}`,
      venue: `${data.venueName}, ${data.venueAddress}`,
      mapsUrl: data.mapsUrl,
      dressCode: data.dressCodeReception || 'Formal / Batik',
      events: (data.events || []).map(
        (e) => `${e.name} (${e.dayDate}, ${e.time} di ${e.place}, dress code: ${e.dressCode})`
      ),
      gifts: data.enableGift
        ? (data.giftAccounts || []).map((a) => `${a.bank} ${a.accountNumber} a.n. ${a.accountHolder}`)
        : [],
      livestream:
        data.enableLivestream && data.livestreamUrl
          ? `${data.livestreamPlatform} (${data.livestreamTime}): ${data.livestreamUrl}`
          : '',
      extraFaq: data.chibiExtraFaq || '',
    },
  };

  return {
    mode,
    theme,
    font,
    t,
    photos,
    heroPhotoSrc,
    audioSrc,
    chibiSrc,
    dateParts: {
      year,
      monthNum: String(monthIdx + 1).padStart(2, '0'),
      dayNum: dayRaw.padStart(2, '0'),
      dayRaw,
      monthLabel,
    },
    targetISO,
    initials: `${gInit}&${bInit}`,
    gInit,
    bInit,
    ogImageUrl,
    pageTitle,
    ogDesc,
    chibiConfig,
  };
}

/** Shared CSS for Music FAB, Lightbox, Toast, and Chibi 3D AI Concierge */
export const SHARED_WIDGETS_CSS = `
  #music-fab {
    position: fixed; right: 14px; bottom: 18px; z-index: 300;
    display: none; align-items: center; gap: 7px;
    padding: 9px 13px; border-radius: 999px;
    background: var(--primary); color: #fff8eb;
    border: 1px solid rgba(231,207,157,0.65);
    box-shadow: 0 8px 22px rgba(0,0,0,0.28);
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
    background: var(--primary); color: #fff8eb;
    padding: 9px 18px; border-radius: 999px; font-size: 12px;
    opacity: 0; pointer-events: none; z-index: 900;
    transition: opacity 0.28s ease, transform 0.28s ease;
  }
  #toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

  #lightbox {
    position: fixed; inset: 0; z-index: 950;
    background: rgba(10, 8, 12, 0.92);
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px;
    padding: 24px; opacity: 0; visibility: hidden; pointer-events: none;
    transition: opacity 0.28s ease, visibility 0.28s ease;
  }
  #lightbox.open { opacity: 1; visibility: visible; pointer-events: auto; }
  #lightbox img { max-width: 92vw; max-height: 74vh; border-radius: 14px; border: 1.5px solid var(--gold); }
  #lightbox p { color: #f6efe4; font-family: var(--font-serif); font-style: italic; font-size: 14px; text-align: center; max-width: 340px; }
  #lightbox-close {
    position: absolute; top: 18px; right: 18px; width: 38px; height: 38px; border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.4); background: rgba(255,255,255,0.12); color: #fff; font-size: 18px; cursor: pointer;
  }

  #chibi-dock {
    position: fixed; left: 10px; right: 10px; bottom: 12px; z-index: 320;
    display: flex; flex-direction: row-reverse; align-items: flex-end; justify-content: flex-end; gap: 8px;
    pointer-events: none; opacity: 0; visibility: hidden;
  }
  #chibi-dock.visible { opacity: 1; visibility: visible; }
  .chibi-bubble {
    pointer-events: auto; position: relative;
    display: flex; align-items: center; gap: 8px;
    max-width: calc(100% - 148px);
    background: rgba(255,255,255,0.97); color: #25191d;
    border: 1.2px solid rgba(201,162,94,0.65); border-radius: 16px;
    padding: 9px 10px 9px 12px; font-size: 11px; line-height: 1.4; text-align: left;
    box-shadow: 0 10px 28px rgba(0,0,0,0.24); cursor: pointer;
    transform-origin: left center; transform: translateX(-28px) scale(0.85); opacity: 0;
    transition: transform 0.55s cubic-bezier(0.34, 1.45, 0.64, 1) 0.55s, opacity 0.4s ease 0.55s;
  }
  #chibi-dock.visible .chibi-bubble { transform: translateX(0) scale(1); opacity: 1; }
  .chibi-bubble-text { flex: 1; min-width: 0; }
  .chibi-chat-pill {
    flex-shrink: 0; padding: 7px 13px; border-radius: 999px; border: none;
    background: linear-gradient(135deg, #f7df99, var(--gold));
    color: #241608; font-size: 11px; font-weight: 700;
    box-shadow: 0 4px 12px rgba(201,162,94,0.4); cursor: pointer;
  }
  .chibi-bubble-close {
    position: absolute; top: -8px; right: -8px; width: 20px; height: 20px; border-radius: 50%;
    border: 1px solid rgba(201,162,94,0.5); background: #fff; color: #6b5257; font-size: 12px;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
  }
  .chibi-btn {
    pointer-events: auto; position: relative; width: 82px; height: 82px; padding: 0; flex-shrink: 0;
    border: none; background: transparent; cursor: pointer;
    transform: translateY(120%);
    transition: transform 0.65s cubic-bezier(0.34, 1.52, 0.64, 1) 0.15s;
  }
  #chibi-dock.visible .chibi-btn { transform: translateY(0); }
  .chibi-btn img {
    width: 100%; height: 100%; object-fit: contain;
    filter: drop-shadow(0 8px 14px rgba(0,0,0,0.32)); pointer-events: none;
  }
  .chibi-ai-badge {
    position: absolute; bottom: 0; right: 2px;
    background: linear-gradient(135deg, var(--gold-light), var(--gold));
    color: #1b120b; font-size: 9px; font-weight: 700; padding: 2px 7px; border-radius: 999px;
  }
  @keyframes chibiIdle { 0%,100% { transform: translateY(0) rotate(-1deg); } 50% { transform: translateY(-6px) rotate(1.5deg); } }

  #chibi-chat-modal {
    position: fixed; inset: 0; z-index: 850; background: rgba(12,10,14,0.58);
    display: flex; align-items: flex-end; justify-content: center;
    opacity: 0; visibility: hidden; pointer-events: none; transition: opacity 0.25s ease;
  }
  #chibi-chat-modal.open { opacity: 1; visibility: visible; pointer-events: auto; }
  .chibi-sheet {
    width: 100%; max-width: 440px; height: min(510px, 78svh);
    background: #fffdf9; color: #2a1a1f; border-radius: 24px 24px 0 0; border-top: 2px solid var(--gold);
    display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 -14px 40px rgba(0,0,0,0.3);
  }
  .chibi-sheet-head {
    padding: 12px 14px; background: var(--primary); color: #fff8eb;
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
  }
  .chibi-head-left { display: flex; align-items: center; gap: 10px; }
  .chibi-head-left img { width: 40px; height: 40px; object-fit: contain; background: rgba(255,255,255,0.14); border-radius: 50%; padding: 2px; }
  .chibi-head-left strong { display: block; font-size: 13px; }
  .chibi-quota-pill { display: inline-block; margin-top: 2px; font-size: 10px; padding: 2px 8px; border-radius: 999px; background: rgba(255,255,255,0.18); color: var(--gold-light); }
  .chibi-close-btn { width: 32px; height: 32px; border-radius: 50%; border: none; background: rgba(255,255,255,0.16); color: #fff; font-size: 16px; cursor: pointer; }
  .chibi-messages { flex: 1; overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 10px; text-align: left; }
  .msg-bubble { max-width: 84%; padding: 9px 13px; border-radius: 14px; font-size: 12.5px; line-height: 1.5; white-space: pre-wrap; }
  .msg-bubble.bot { align-self: flex-start; background: #f2ebe4; color: #2b1a1f; border-bottom-left-radius: 4px; }
  .msg-bubble.user { align-self: flex-end; background: var(--primary); color: #fff8eb; border-bottom-right-radius: 4px; }
  .chibi-chips { padding: 6px 12px; display: flex; gap: 6px; overflow-x: auto; border-top: 1px solid rgba(201,162,94,0.22); }
  .chibi-chip { white-space: nowrap; padding: 6px 11px; border-radius: 999px; border: 1px solid var(--gold); background: transparent; color: var(--primary); font-size: 11px; cursor: pointer; }
  .chibi-input-row { padding: 10px 12px; display: flex; gap: 8px; border-top: 1px solid rgba(201,162,94,0.22); }
  .chibi-input-row input { flex: 1; padding: 9px 12px; border-radius: 999px; border: 1px solid var(--gold); background: transparent; color: inherit; font-size: 12.5px; outline: none; }
  .chibi-input-row button { padding: 9px 16px; border-radius: 999px; border: none; background: var(--primary); color: #fff8eb; font-size: 12px; font-weight: 600; cursor: pointer; }
  .chibi-input-row button:disabled, .chibi-input-row input:disabled { opacity: 0.45; cursor: not-allowed; }
`;

/** Shared HTML for Music, Lightbox, Toast, and Chibi 3D AI */
export function buildSharedWidgetsHTML(data, ctx) {
  const { t, audioSrc, chibiSrc } = ctx;
  return `
  ${data.musicMode === 'mp3' && audioSrc ? `
    <audio id="bg-music" src="${audioSrc}" loop preload="auto"></audio>
    <button type="button" id="music-fab" class="icon-only is-paused" aria-label="Putar / Jeda Musik">
      <span class="eq-bars"><i></i><i></i><i></i></span>
    </button>
  ` : data.musicMode === 'youtube' && data.youtubeUrl ? `
    <a id="music-fab" href="${esc(data.youtubeUrl)}" target="_blank" rel="noopener noreferrer">
      🎵 <span>${esc(t.ourSong)}</span>
    </a>
  ` : ''}

  <div id="lightbox" role="dialog" aria-modal="true">
    <button type="button" id="lightbox-close" aria-label="Tutup">✕</button>
    <img id="lightbox-img" src="" alt="" />
    <p id="lightbox-cap"></p>
  </div>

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
      <div class="chibi-chips">
        <button type="button" class="chibi-chip" data-q="Jam berapa akad dan resepsinya?">⏰ Jam acara?</button>
        <button type="button" class="chibi-chip" data-q="Di mana lokasi acaranya?">📍 Lokasi?</button>
        <button type="button" class="chibi-chip" data-q="Dress code-nya apa ya?">👗 Dress code?</button>
        <button type="button" class="chibi-chip" data-q="Ada info tambahan atau parkir?">💡 Info tambahan?</button>
      </div>
      <form class="chibi-input-row" id="chibi-form">
        <input type="text" id="chibi-input" placeholder="Tanya apa saja soal acara..." autocomplete="off" />
        <button type="submit" id="chibi-send">Kirim</button>
      </form>
    </div>
  </div>` : ''}

  <div id="toast">${esc(t.copiedToast)}</div>`;
}

/** Shared JS for Guest Name, Countdown, .ics, Copy Toast, RSVP, Lightbox, Music, and Chibi 3D AI */
export function buildSharedWidgetsJS(data, ctx, previewGuest = '') {
  return `
  (function initShared() {
    const TARGET_DATE = new Date(${JSON.stringify(ctx.targetISO)}).getTime();
    const VENUE_FULL = ${JSON.stringify(`${data.venueName}, ${data.venueAddress}`)};
    const CALENDAR_INFO = ${JSON.stringify({
      title: `Pernikahan ${data.groomName} & ${data.brideName}`,
      location: `${data.venueName}, ${data.venueAddress}`,
      details: `${data.ceremonyName} (${data.ceremonyTime}) & Resepsi (${data.receptionTime})`,
      dateISO: data.weddingDateISO || '2027-02-13',
    })};
    const RSVP_WA = ${JSON.stringify((data.rsvpWhatsapp || '').replace(/[^0-9]/g, ''))};
    const PREVIEW_GUEST = ${JSON.stringify(previewGuest || '')};
    const CHIBI_CONFIG = ${JSON.stringify(ctx.chibiConfig)};

    const params = new URLSearchParams(window.location.search);
    const guestName = (params.get('to') || PREVIEW_GUEST || '').trim();
    if (guestName) {
      document.querySelectorAll('[data-guest-name]').forEach(el => { el.textContent = guestName; });
      document.querySelectorAll('[data-guest-box]').forEach(el => { el.style.display = ''; });
      const rsvpName = document.getElementById('rsvp-name');
      if (rsvpName) rsvpName.value = guestName;
    }

    // Countdown
    function tick() {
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
    tick();
    setInterval(tick, 1000);

    // Save to calendar
    document.getElementById('btn-calendar')?.addEventListener('click', () => {
      const dClean = CALENDAR_INFO.dateISO.replace(/-/g, '');
      const ics = ['BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT','DTSTART:'+dClean+'T080000','DTEND:'+dClean+'T140000','SUMMARY:'+CALENDAR_INFO.title,'DESCRIPTION:'+CALENDAR_INFO.details,'LOCATION:'+CALENDAR_INFO.location,'END:VEVENT','END:VCALENDAR'].join('\\r\\n');
      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'save-the-date.ics'; a.click();
    });

    // Toast & Copy
    const toast = document.getElementById('toast');
    let tTimer = null;
    function showToast() {
      if (!toast) return;
      toast.classList.add('show');
      clearTimeout(tTimer);
      tTimer = setTimeout(() => toast.classList.remove('show'), 2000);
    }
    function copyVal(v) {
      if (navigator.clipboard) navigator.clipboard.writeText(v).then(showToast).catch(showToast);
      else showToast();
    }
    document.getElementById('btn-copy-addr')?.addEventListener('click', () => copyVal(VENUE_FULL));
    document.querySelectorAll('[data-copy]').forEach(btn => btn.addEventListener('click', () => copyVal(btn.getAttribute('data-copy') || '')));

    // Lightbox
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbCap = document.getElementById('lightbox-cap');
    document.querySelectorAll('[data-lightbox]').forEach(el => {
      el.addEventListener('click', () => {
        if (!lb) return;
        lbImg.src = el.getAttribute('data-lightbox') || '';
        lbCap.textContent = el.getAttribute('data-caption') || '';
        lb.classList.add('open');
      });
    });
    document.getElementById('lightbox-close')?.addEventListener('click', () => lb?.classList.remove('open'));
    lb?.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('open'); });

    // Music helper exposed globally for template open trigger
    const audio = document.getElementById('bg-music');
    const musicFab = document.getElementById('music-fab');
    window.__startWeddingExperience = function() {
      if (musicFab) musicFab.style.display = 'inline-flex';
      document.getElementById('chibi-dock')?.classList.add('visible');
      if (audio) {
        audio.volume = 0;
        audio.play().catch(() => {});
        musicFab?.classList.remove('is-paused');
        let vol = 0;
        const iv = setInterval(() => {
          vol = Math.min(0.65, vol + 0.05);
          audio.volume = vol;
          if (vol >= 0.65) clearInterval(iv);
        }, 120);
      }
    };
    if (audio && musicFab) {
      musicFab.addEventListener('click', () => {
        if (audio.paused) { audio.play().catch(() => {}); musicFab.classList.remove('is-paused'); }
        else { audio.pause(); musicFab.classList.add('is-paused'); }
      });
    }

    // RSVP WA
    const rsvpForm = document.getElementById('rsvp-form');
    if (rsvpForm && RSVP_WA) {
      let status = rsvpForm.querySelector('.rsvp-choice.active')?.dataset.status || 'Hadir';
      rsvpForm.querySelectorAll('.rsvp-choice').forEach(btn => {
        btn.addEventListener('click', () => {
          rsvpForm.querySelectorAll('.rsvp-choice').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          status = btn.dataset.status;
        });
      });
      rsvpForm.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('rsvp-name').value.trim();
        const guests = document.getElementById('rsvp-guests').value;
        const msg = document.getElementById('rsvp-msg').value.trim();
        const text = 'Halo! Saya ' + name + '.%0AKonfirmasi Kehadiran: ' + status + ' (' + guests + ' orang)' + (msg ? '%0AUcapan: ' + encodeURIComponent(msg) : '');
        window.open('https://wa.me/' + RSVP_WA + '?text=' + text, '_blank', 'noopener');
      });
    }

    // Chibi 3D AI Concierge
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
      const guestDisplay = guestName || 'Kak';
      const formattedGreeting = CHIBI_CONFIG.greeting.replace(/\\{salam\\}/g, salamWaktu).replace(/\\{nama\\}/g, guestDisplay).replace(/\\{mempelai\\}/g, CHIBI_CONFIG.couple);
      if (greetEl) greetEl.textContent = formattedGreeting;

      let usedCount = 0;
      try { usedCount = parseInt(localStorage.getItem(CHIBI_CONFIG.storageKey) || '0', 10) || 0; } catch (_) {}

      function updateQuotaUI() {
        const rem = Math.max(0, CHIBI_CONFIG.maxQuestions - usedCount);
        if (quotaPill) quotaPill.textContent = 'Sisa ' + rem + '/' + CHIBI_CONFIG.maxQuestions + ' pertanyaan';
        if (rem <= 0) {
          chatInput.disabled = true; chatSend.disabled = true;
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
        return ['Kamu asisten chibi 3D untuk pernikahan ' + CHIBI_CONFIG.couple + '.',
          'ATURAN WAJIB:',
          '1. Jawab LANGSUNG dalam Bahasa Indonesia (maksimal 2-3 kalimat singkat). DILARANG menulis analisis, catatan internal, proses berpikir, atau Bahasa Inggris.',
          '2. Jika tamu bertanya SEPUTAR PERNIKAHAN (jadwal, akad, resepsi, lokasi, jarak, dress code, amplop, dll): jawab jelas, ramah, hangat, dan akurat berdasarkan data pernikahan.',
          '3. Jika tamu bertanya DI LUAR KONTEKS PERNIKAHAN (ngobrol random, bercanda, curhat, nanya rekomendasi, dll): jangan kaku atau formal! Balas santai, luwes, witty, asik, dan mengalir seperti teman ngobrol di chat WA/Threads (santai aja, tetap sopan).',
          'Mempelai: ' + f.groom + ' & ' + f.bride,
          f.ceremony, f.reception, 'Lokasi: ' + f.venue, 'Dress Code: ' + f.dressCode,
          f.events.length ? 'Acara: ' + f.events.join('; ') : '',
          f.gifts.length ? 'Amplop: ' + f.gifts.join('; ') : '',
          f.livestream ? 'Live: ' + f.livestream : '',
          f.extraFaq ? 'FAQ: ' + f.extraFaq : ''].filter(Boolean).join('\\n');
      }

      function cleanAiReply(raw) {
        let txt = String(raw || '').replace(/<think>[\\s\\S]*?<\\/think>/gi, '').trim();
        if (txt.includes('<think>')) txt = txt.split('<think>')[0].trim();
        return txt;
      }

      function fallbackAns(q) {
        const low = q.toLowerCase(); const f = CHIBI_CONFIG.facts;
        if (/jam|kapan|tanggal|waktu|akad|resepsi|jadwal|acara/.test(low)) return '📅 ' + f.ceremony + '\\n🎉 ' + f.reception;
        if (/lokasi|alamat|dimana|di mana|gedung|maps|tempat/.test(low)) return '📍 Lokasinya di ' + f.venue + '. Tap tombol Petunjuk Arah di bagian Lokasi ya!';
        if (/dress|baju|pakaian|warna|outfit|batik/.test(low)) return '👗 Dress code resepsi: ' + f.dressCode + '.';
        if (/rekening|amplop|kado|gift|transfer|bank/.test(low)) return f.gifts.length ? '🎁 Tanda kasih: ' + f.gifts.join(' / ') : 'Kehadiranmu adalah kado terindah bagi kami 😊';
        if (/parkir|anak|musholla|faq|tambahan|info/.test(low)) return f.extraFaq ? '💡 ' + f.extraFaq : 'Acara di ' + f.venue + '.';
        return 'Terima kasih, ' + guestDisplay + '! ' + f.ceremony + ' & ' + f.reception + ' di ' + f.venue + '.';
      }

      async function ask(question) {
        if (CHIBI_CONFIG.maxQuestions - usedCount <= 0) return;
        usedCount += 1;
        try { localStorage.setItem(CHIBI_CONFIG.storageKey, String(usedCount)); } catch (_) {}
        updateQuotaUI();
        appendMsg('user', question);
        const thinking = appendMsg('bot', 'Sebentar ya...');
        let reply = '';
        try {
          if (CHIBI_CONFIG.aiMode === 'openai' && CHIBI_CONFIG.openAiUrl && CHIBI_CONFIG.openAiKey) {
            const ep = CHIBI_CONFIG.openAiUrl.endsWith('/chat/completions') ? CHIBI_CONFIG.openAiUrl : CHIBI_CONFIG.openAiUrl + '/chat/completions';
            const res = await fetch(ep, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + CHIBI_CONFIG.openAiKey },
              body: JSON.stringify({ model: CHIBI_CONFIG.openAiModel, messages: [{ role: 'system', content: buildSystemPrompt() }, { role: 'user', content: question }], max_tokens: 1024, temperature: 0.8 }),
            });
            if (res.ok) reply = cleanAiReply((await res.json())?.choices?.[0]?.message?.content || '');
          } else if (CHIBI_CONFIG.aiMode === 'gemini' && CHIBI_CONFIG.geminiKey) {
            const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(CHIBI_CONFIG.geminiModel) + ':generateContent?key=' + encodeURIComponent(CHIBI_CONFIG.geminiKey);
            const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ system_instruction: { parts: [{ text: buildSystemPrompt() }] }, contents: [{ role: 'user', parts: [{ text: question }] }] }) });
            if (res.ok) reply = cleanAiReply((await res.json())?.candidates?.[0]?.content?.parts?.[0]?.text || '');
          } else if (CHIBI_CONFIG.aiMode === 'proxy' && CHIBI_CONFIG.proxyUrl) {
            const res = await fetch(CHIBI_CONFIG.proxyUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question, systemPrompt: buildSystemPrompt() }) });
            if (res.ok) { const j = await res.json(); reply = cleanAiReply(j?.reply || j?.text || ''); }
          }
        } catch (_) {}
        thinking.textContent = (reply || fallbackAns(question)).trim();
      }

      document.getElementById('chibi-trigger')?.addEventListener('click', () => { bubble?.style.setProperty('display', 'none'); modal?.classList.add('open'); });
      bubble?.addEventListener('click', e => {
        if (e.target.id === 'chibi-bubble-close') bubble.style.display = 'none';
        else { bubble.style.display = 'none'; modal?.classList.add('open'); }
      });
      document.getElementById('chibi-close-btn')?.addEventListener('click', () => modal?.classList.remove('open'));
      modal?.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
      document.querySelectorAll('.chibi-chip').forEach(c => c.addEventListener('click', () => ask(c.getAttribute('data-q') || c.textContent)));
      chatForm?.addEventListener('submit', e => { e.preventDefault(); const q = chatInput.value.trim(); if (!q) return; chatInput.value = ''; ask(q); });
    }
  })();`;
}
