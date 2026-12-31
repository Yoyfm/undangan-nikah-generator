// Pre-rendered SVG Data URIs (sesuai syarat PERFORMA PDF: render bunga & clip-art jadi gambar sekali saja!)

function toDataUri(svg) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.replace(/\s+/g, ' ').trim())}`;
}

export function createRoseSvgUri(theme, variant = 'main') {
  const c1 = variant === 'soft' ? theme.roseSoft : theme.roseMain;
  const c2 = variant === 'soft' ? theme.blush : theme.primary;
  const c3 = theme.goldLight;
  const leaf = '#4b6b50';
  const leafDark = '#2f4734';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
    <defs>
      <radialGradient id="p1" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="${c3}" stop-opacity="0.7"/>
        <stop offset="45%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </radialGradient>
      <radialGradient id="p2" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fff" stop-opacity="0.45"/>
        <stop offset="55%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </radialGradient>
      <linearGradient id="lf" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${leaf}"/>
        <stop offset="100%" stop-color="${leafDark}"/>
      </linearGradient>
    </defs>
    <!-- Daun -->
    <path d="M110 110 C60 150 25 185 18 205 C55 198 92 175 118 135 Z" fill="url(#lf)" opacity="0.9"/>
    <path d="M112 108 C155 140 185 168 202 182 C175 142 152 112 122 95 Z" fill="url(#lf)" opacity="0.85"/>
    <path d="M108 100 C70 65 45 32 30 16 C65 25 96 50 115 86 Z" fill="url(#lf)" opacity="0.8"/>
    <!-- Kelopak Luar 3D -->
    <ellipse cx="110" cy="70" rx="46" ry="38" fill="url(#p1)" transform="rotate(-12 110 70)"/>
    <ellipse cx="148" cy="108" rx="46" ry="38" fill="url(#p1)" transform="rotate(62 148 108)"/>
    <ellipse cx="122" cy="148" rx="46" ry="36" fill="url(#p1)" transform="rotate(140 122 148)"/>
    <ellipse cx="72" cy="126" rx="44" ry="36" fill="url(#p1)" transform="rotate(-130 72 126)"/>
    <ellipse cx="74" cy="82" rx="42" ry="34" fill="url(#p1)" transform="rotate(-55 74 82)"/>
    <!-- Kelopak Tengah -->
    <ellipse cx="110" cy="92" rx="34" ry="28" fill="url(#p2)" transform="rotate(15 110 92)"/>
    <ellipse cx="128" cy="116" rx="32" ry="26" fill="url(#p2)" transform="rotate(95 128 116)"/>
    <ellipse cx="94" cy="122" rx="32" ry="26" fill="url(#p2)" transform="rotate(-80 94 122)"/>
    <!-- Kuncup Dalam -->
    <circle cx="110" cy="108" r="24" fill="${c2}"/>
    <path d="M96 104 C102 90 124 92 124 108 C124 122 104 126 98 114 C94 106 106 98 114 104 C118 108 112 116 106 112" fill="none" stroke="${c3}" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>
  </svg>`;
  return toDataUri(svg);
}

export function createMelatiGarlandSvgUri(theme) {
  const gold = theme.gold;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 120">
    <defs>
      <radialGradient id="bud" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="65%" stop-color="#f6f1e7"/>
        <stop offset="100%" stop-color="#dfd4c0"/>
      </radialGradient>
    </defs>
    <!-- Lengkungan ronce utama -->
    <path d="M0 10 Q105 72 210 22 Q315 72 420 10" fill="none" stroke="#537357" stroke-width="2.5" opacity="0.75"/>
    <path d="M0 4 Q105 56 210 14 Q315 56 420 4" fill="none" stroke="${gold}" stroke-width="1.2" opacity="0.55"/>
    <!-- Untaian melati gantung -->
    ${[40, 105, 165, 210, 255, 315, 380].map((x, idx) => {
      const len = idx === 1 || idx === 5 ? 74 : idx === 3 ? 58 : 48;
      const topY = idx === 0 || idx === 6 ? 18 : idx === 3 ? 20 : 42;
      let buds = `<line x1="${x}" y1="${topY}" x2="${x}" y2="${topY + len}" stroke="#6b8a6e" stroke-width="1.3" opacity="0.7"/>`;
      for (let y = topY + 8; y < topY + len - 6; y += 11) {
        buds += `<ellipse cx="${x - 3}" cy="${y}" rx="4.2" ry="6.2" fill="url(#bud)" transform="rotate(-18 ${x - 3} ${y})"/>`;
        buds += `<ellipse cx="${x + 3}" cy="${y + 4}" rx="4.2" ry="6.2" fill="url(#bud)" transform="rotate(18 ${x + 3} ${y + 4})"/>`;
      }
      buds += `<circle cx="${x}" cy="${topY + len}" r="5.5" fill="url(#bud)"/>`;
      buds += `<circle cx="${x}" cy="${topY + len}" r="2.2" fill="${gold}" opacity="0.7"/>`;
      return buds;
    }).join('')}
    <!-- Daun kecil sepanjang lengkungan -->
    ${[25, 72, 135, 190, 230, 285, 348, 395].map((x, i) => {
      const y = i % 2 === 0 ? 22 : 38;
      return `<ellipse cx="${x}" cy="${y}" rx="9" ry="4.2" fill="#4f7054" opacity="0.82" transform="rotate(${i % 2 === 0 ? 25 : -25} ${x} ${y})"/>`;
    }).join('')}
  </svg>`;
  return toDataUri(svg);
}

export function createEventAtmosphereUri(type, theme) {
  const configs = {
    lamaran: {
      bg1: '#efe0c8', bg2: '#c5a47e',
      shapes: `<rect x="75" y="130" width="250" height="70" rx="16" fill="#7c5638" opacity="0.55"/>
        <ellipse cx="145" cy="122" rx="42" ry="30" fill="#d9a5a0" opacity="0.75"/>
        <ellipse cx="220" cy="115" rx="48" ry="34" fill="#c9a25e" opacity="0.7"/>
        <ellipse cx="275" cy="125" rx="34" ry="26" fill="#f7efe3" opacity="0.8"/>
        <circle cx="200" cy="70" r="36" fill="#fff" opacity="0.28"/>`,
    },
    siraman: {
      bg1: '#f7e7b8', bg2: '#d5a846',
      shapes: `<ellipse cx="200" cy="165" rx="135" ry="52" fill="#7eb4c7" opacity="0.48"/>
        <ellipse cx="200" cy="165" rx="95" ry="32" fill="#a8d5e5" opacity="0.5"/>
        <circle cx="150" cy="155" r="14" fill="#d95b73" opacity="0.8"/>
        <circle cx="225" cy="168" r="16" fill="#fff8e8" opacity="0.85"/>
        <circle cx="195" cy="148" r="12" fill="#f2b544" opacity="0.85"/>
        <circle cx="255" cy="152" r="13" fill="#e07b8f" opacity="0.75"/>`,
    },
    pengajian: {
      bg1: '#d9e8dc', bg2: '#5c8568',
      shapes: `<path d="M90 220 V110 Q200 25 310 110 V220 Z" fill="#fff" opacity="0.25"/>
        <circle cx="200" cy="118" r="46" fill="#e7cf9d" opacity="0.45"/>
        <rect x="135" y="155" width="130" height="34" rx="10" fill="#3a5e44" opacity="0.55"/>`,
    },
    midodareni: {
      bg1: '#532946', bg2: '#b36b88',
      shapes: `<ellipse cx="140" cy="155" rx="22" ry="62" fill="#f8e8d8" opacity="0.6"/>
        <ellipse cx="200" cy="138" rx="24" ry="74" fill="#fff3e2" opacity="0.7"/>
        <ellipse cx="260" cy="160" rx="20" ry="56" fill="#f8e8d8" opacity="0.6"/>
        <circle cx="140" cy="86" r="24" fill="#ffcf6b" opacity="0.75"/>
        <circle cx="200" cy="60" r="28" fill="#ffd982" opacity="0.85"/>
        <circle cx="260" cy="98" r="22" fill="#ffcf6b" opacity="0.75"/>`,
    },
    akad: {
      bg1: theme.primary, bg2: '#c9a25e',
      shapes: `<path d="M70 220 V105 A130 105 0 0 1 330 105 V220" fill="none" stroke="#f7e6c4" stroke-width="18" opacity="0.45"/>
        <circle cx="176" cy="135" r="34" fill="none" stroke="#f5dfa8" stroke-width="10" opacity="0.85"/>
        <circle cx="224" cy="135" r="34" fill="none" stroke="#f5dfa8" stroke-width="10" opacity="0.85"/>
        <circle cx="120" cy="70" r="26" fill="#e8a7b2" opacity="0.65"/>
        <circle cx="280" cy="70" r="26" fill="#e8a7b2" opacity="0.65"/>`,
    },
  };
  const cfg = configs[type] || configs.akad;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
    <defs>
      <linearGradient id="ebg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${cfg.bg1}"/>
        <stop offset="100%" stop-color="${cfg.bg2}"/>
      </linearGradient>
      <filter id="softBlur"><feGaussianBlur stdDeviation="8"/></filter>
    </defs>
    <rect width="400" height="220" fill="url(#ebg)"/>
    <g filter="url(#softBlur)">${cfg.shapes}</g>
  </svg>`;
  return toDataUri(svg);
}

export function createMapSvgUri(theme) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 240">
    <rect width="440" height="240" fill="${theme.ivory}"/>
    <!-- Blok kota lembut -->
    <rect x="20" y="18" width="95" height="65" rx="10" fill="${theme.blush}" opacity="0.8"/>
    <rect x="135" y="18" width="110" height="58" rx="10" fill="${theme.blush}" opacity="0.65"/>
    <rect x="275" y="20" width="140" height="72" rx="10" fill="${theme.blush}" opacity="0.75"/>
    <rect x="24" y="108" width="115" height="106" rx="10" fill="${theme.blush}" opacity="0.6"/>
    <rect x="165" y="120" width="120" height="96" rx="10" fill="${theme.blush}" opacity="0.75"/>
    <rect x="310" y="118" width="108" height="98" rx="10" fill="${theme.blush}" opacity="0.65"/>
    <!-- Jalan -->
    <path d="M0 94 H440 M124 0 V240 M260 0 V240 M0 198 H440" stroke="#ffffff" stroke-width="11"/>
    <path d="M0 94 H440 M124 0 V240 M260 0 V240" stroke="${theme.gold}" stroke-width="1" stroke-opacity="0.3"/>
    <!-- Taman kecil -->
    <circle cx="82" cy="160" r="24" fill="#a8c3a5" opacity="0.45"/>
    <circle cx="355" cy="56" r="18" fill="#a8c3a5" opacity="0.45"/>
  </svg>`;
  return toDataUri(svg);
}
