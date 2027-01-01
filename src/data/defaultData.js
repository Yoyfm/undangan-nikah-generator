export const TEMPLATE_DESIGNS = [
  {
    id: 'book',
    name: '3D Velvet Book',
    badge: 'PDF Original',
    emoji: '📖',
    accentBg: '#f6e8e4',
    desc: 'Buku beludru 3D terbuka, tarik rumbai gulungan, & carousel kartu 3D.',
  },
  {
    id: 'envelope',
    name: 'Wax Seal Envelope',
    badge: 'Eropa Luxury',
    emoji: '✉️',
    accentBg: '#f7efe3',
    desc: 'Amplop kertas linen & segel lilin 3D, kartu meluncur keluar, timeline & polaroid.',
  },
  {
    id: 'nature',
    name: 'Botanical Nature',
    badge: 'Watercolor',
    emoji: '🌿',
    accentBg: '#e4ebe2',
    desc: 'Olive-sage & krem batu, bingkai baroque klasik, kartu frosted glass, & Wedding Gift accordion.',
  },
  {
    id: 'minang',
    name: 'Minang Songket Maroon',
    badge: 'NEW · Adat',
    emoji: '🏯',
    accentBg: '#f6e1df',
    desc: 'Rumah Gadang watercolor, bingkai baroque emas, songket maroon & mawar blush/champagne.',
  },
];

// Preset tema warna — default "wine" 100% sesuai panduan PDF
export const THEME_PRESETS = {
  wine: {
    id: 'wine',
    name: 'Wine Royal (PDF Default)',
    primary: '#6e1f2f',
    primaryDark: '#4a121e',
    primaryLight: '#8f2d42',
    ivory: '#faf5ef',
    blush: '#f5e6e2',
    gold: '#c9a25e',
    goldLight: '#e7cf9d',
    textDark: '#361a20',
    textMuted: '#6d4b52',
    roseMain: '#a6344a',
    roseSoft: '#dfa0ac',
  },
  sage: {
    id: 'sage',
    name: 'Sage Frosted Glass',
    tagline: 'Modern · Glassmorphism',
    fx: 'glass',
    primary: '#3f5a47',
    primaryDark: '#293d2f',
    primaryLight: '#587862',
    ivory: '#f4f7f3',
    blush: '#dfece2',
    gold: '#c2a463',
    goldLight: '#e4d2a4',
    textDark: '#223127',
    textMuted: '#53685a',
    roseMain: '#607d67',
    roseSoft: '#b2c8b7',
  },
  navy: {
    id: 'navy',
    name: 'Midnight Aurora',
    tagline: 'Modern · Aurora Mesh Dark',
    fx: 'aurora',
    isDark: true,
    primary: '#162440',
    primaryDark: '#0b1326',
    primaryLight: '#283f6b',
    ivory: '#0c1324',
    blush: '#172542',
    gold: '#d8b566',
    goldLight: '#f3dfb0',
    textDark: '#f2f5fb',
    textMuted: '#aab8d4',
    roseMain: '#385280',
    roseSoft: '#9db1d4',
  },
  dustyRose: {
    id: 'dustyRose',
    name: 'Rose Quartz Liquid Glow',
    tagline: 'Modern · Iridescent Satin',
    fx: 'glow',
    primary: '#8e4a57',
    primaryDark: '#632f3a',
    primaryLight: '#ad6573',
    ivory: '#fcf7f7',
    blush: '#f5dfe4',
    gold: '#c7a061',
    goldLight: '#e8cfa6',
    textDark: '#3f2228',
    textMuted: '#78525a',
    roseMain: '#b36b78',
    roseSoft: '#e5bcc3',
  },
  // === KOLEKSI LIMITED EDITION LUXURY ===
  obsidianGold: {
    id: 'obsidianGold',
    name: 'Obsidian Velvet & 24K Gold',
    tagline: 'Black Tie · Dark Luxury',
    limited: true,
    isDark: true,
    primary: '#19161c',
    primaryDark: '#0b090d',
    primaryLight: '#2c2631',
    ivory: '#110f14',
    blush: '#1f1a24',
    gold: '#d8b45c',
    goldLight: '#f6e2a9',
    textDark: '#f5efe4',
    textMuted: '#bfb4a4',
    roseMain: '#8c6d32',
    roseSoft: '#c9a659',
  },
  emeraldImperial: {
    id: 'emeraldImperial',
    name: 'Imperial Emerald & Antique Gold',
    tagline: 'Royal Jewel · Dark Velvet',
    limited: true,
    isDark: true,
    primary: '#0e3026',
    primaryDark: '#061a14',
    primaryLight: '#184a3b',
    ivory: '#091f18',
    blush: '#123329',
    gold: '#d6b05c',
    goldLight: '#f5e2b2',
    textDark: '#f4f1e8',
    textMuted: '#b7c7be',
    roseMain: '#1f5c49',
    roseSoft: '#d6b05c',
  },
  keratonRoyal: {
    id: 'keratonRoyal',
    name: 'Keraton Royal Sogan & Emas',
    tagline: 'Heritage · Bangsawan Nusantara',
    limited: true,
    isDark: false,
    primary: '#422618',
    primaryDark: '#26140b',
    primaryLight: '#633c27',
    ivory: '#faf4e8',
    blush: '#efe1c9',
    gold: '#c49635',
    goldLight: '#f0d794',
    textDark: '#2c180e',
    textMuted: '#6b4c3b',
    roseMain: '#8c4b27',
    roseSoft: '#d8ad78',
  },
  pearlChampagne: {
    id: 'pearlChampagne',
    name: 'Pearl Silk & Rose Gold',
    tagline: 'Old Money · Couture Minimalist',
    limited: true,
    isDark: false,
    primary: '#4a3635',
    primaryDark: '#2e2020',
    primaryLight: '#6b514f',
    ivory: '#fdfaf6',
    blush: '#f4e7e2',
    gold: '#c58b82',
    goldLight: '#efd2cb',
    textDark: '#332423',
    textMuted: '#78615f',
    roseMain: '#b57870',
    roseSoft: '#e8c4be',
  },
};

export const FONT_PAIRINGS = {
  classic: {
    id: 'classic',
    name: 'Classic Editorial (PDF)',
    desc: 'Playfair Display + Montserrat',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap',
    serif: "'Playfair Display', Georgia, serif",
    script: "'Playfair Display', Georgia, serif",
    sans: "'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  calligraphy: {
    id: 'calligraphy',
    name: 'Royal Calligraphy',
    desc: 'Great Vibes + Cormorant Garamond',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400&family=Great+Vibes&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap',
    serif: "'Cormorant Garamond', Georgia, serif",
    script: "'Great Vibes', cursive",
    sans: "'Plus Jakarta Sans', -apple-system, sans-serif",
  },
  couture: {
    id: 'couture',
    name: 'Haute Couture (Vogue)',
    desc: 'Bodoni Moda + Jost',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,600;0,6..96,700;1,6..96,400&family=Jost:wght@300;400;500;600&display=swap',
    serif: "'Bodoni Moda', Georgia, serif",
    script: "'Bodoni Moda', Georgia, serif",
    sans: "'Jost', -apple-system, sans-serif",
  },
  aristocrat: {
    id: 'aristocrat',
    name: 'Modern Aristocrat',
    desc: 'Cinzel + DM Sans',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap',
    serif: "'Cinzel', Georgia, serif",
    script: "'Cinzel', Georgia, serif",
    sans: "'DM Sans', -apple-system, sans-serif",
  },
};

export const FRAME_STYLES = {
  arch: { id: 'arch', name: 'Classic Gold Arch', desc: 'Lengkung emas elegan (PDF)' },
  artdeco: { id: 'artdeco', name: 'Art Deco Gatsby', desc: 'Garis geometris ganda mewah' },
  filigree: { id: 'filigree', name: 'Keraton Filigree', desc: 'Ornamen ukir sudut emas' },
  glass: { id: 'glass', name: 'Modern Frosted Glass', desc: 'Kaca buram bercahaya modern' },
};

export const PARTICLE_MODES = {
  petals: { id: 'petals', name: 'Kelopak Bunga', desc: 'Romantis ala PDF' },
  goldDust: { id: 'goldDust', name: 'Debu Emas 24K', desc: 'Kilauan partikel emas mewah' },
  bokeh: { id: 'bokeh', name: 'Cahaya Bokeh', desc: 'Bulatan cahaya lembut modern' },
  none: { id: 'none', name: 'Minimalis (Off)', desc: 'Bersih tanpa partikel' },
};

export const STYLE_PRESETS = [
  {
    id: 'classicPdf',
    name: 'Classic PDF',
    desc: 'Wine Royal · Editorial · Gold Arch',
    patch: { themeId: 'wine', fontId: 'classic', frameId: 'arch', particleMode: 'petals' },
  },
  {
    id: 'modernGlass',
    name: 'Modern Glass',
    desc: 'Sage Glass · Aristocrat · Frosted',
    patch: { themeId: 'sage', fontId: 'aristocrat', frameId: 'glass', particleMode: 'bokeh' },
  },
  {
    id: 'midnightAurora',
    name: 'Midnight Aurora',
    desc: 'Aurora Dark · Vogue · Art Deco',
    patch: { themeId: 'navy', fontId: 'couture', frameId: 'artdeco', particleMode: 'goldDust' },
  },
  {
    id: 'royalVip',
    name: 'Royal VIP 24K',
    desc: 'Obsidian 24K · Calligraphy · Filigree',
    patch: { themeId: 'obsidianGold', fontId: 'calligraphy', frameId: 'filigree', particleMode: 'goldDust' },
  },
];

// Kamus Bahasa (Indonesia / Inggris / Campur) sesuai pilihan PDF
export const LANG_DICT = {
  id: {
    loading: 'Menyiapkan undangan...',
    coverSubtitle: 'UNDANGAN PERNIKAHAN',
    dearGuest: 'Kepada Yth.',
    tapToOpen: 'Tap bukunya untuk membuka',
    togetherWith: 'BERSAMA KELUARGA BESAR KAMI',
    sonOf: 'Putra dari',
    daughterOf: 'Putri dari',
    inviteLine: 'Dengan memohon rahmat dan ridho-Nya, kami mengundang Anda untuk menghadiri hari bahagia kami.',
    scrollDown: 'Gulir ke bawah',
    saveTheDate: 'Save the Date',
    pullHint: 'Tarik rumbainya untuk membuka gulungan',
    pullDownLabel: 'TARIK KE BAWAH',
    days: 'Hari',
    hours: 'Jam',
    minutes: 'Menit',
    seconds: 'Detik',
    saveCalendar: 'Simpan ke kalender',
    eventsLabel: 'RANGKAIAN',
    eventsTitle: 'Rangkaian Acara',
    eventsHint: 'Geser kartu untuk melihat setiap acara',
    eventPrefix: 'ACARA',
    dressCode: 'DRESS CODE',
    storyLabel: 'CERITA',
    storyTitle: 'Kisah Kami',
    receptionLabel: 'RESEPSI PERNIKAHAN',
    receptionTitle: 'Resepsi',
    locationLabel: 'LOKASI',
    locationTitle: 'Menuju Lokasi',
    directionsBtn: 'Petunjuk arah',
    copyAddressBtn: 'Salin alamat',
    copiedToast: 'Berhasil disalin!',
    rsvpLabel: 'KONFIRMASI',
    rsvpTitle: 'Kehadiran & Ucapan',
    rsvpSubtitle: 'Doa dan kehadiran Anda adalah kehormatan terbesar bagi kami.',
    rsvpNamePlaceholder: 'Nama Anda',
    rsvpAttendYes: 'Hadir',
    rsvpAttendNo: 'Berhalangan',
    rsvpGuestsLabel: 'Jumlah Tamu',
    rsvpMessagePlaceholder: 'Tulis ucapan & doa terbaik untuk mempelai...',
    rsvpSubmitBtn: 'Kirim via WhatsApp',
    giftLabel: 'TANDA KASIH',
    giftTitle: 'Amplop Digital',
    giftSubtitle: 'Doa restu Anda merupakan karunia terindah. Namun jika ingin memberi tanda kasih, dapat melalui:',
    copyAccountBtn: 'Salin Rekening',
    giftAddressLabel: 'Alamat Kirim Kado',
    closingLine: 'Kami tak sabar merayakan bersamamu',
    ourSong: 'Lagu Kami',
  },
  en: {
    loading: 'Preparing invitation...',
    coverSubtitle: 'WEDDING INVITATION',
    dearGuest: 'Dear',
    tapToOpen: 'Tap the book to open',
    togetherWith: 'TOGETHER WITH OUR FAMILIES',
    sonOf: 'Son of',
    daughterOf: 'Daughter of',
    inviteLine: 'Joyfully invite you to share in the celebration of our marriage.',
    scrollDown: 'Scroll down',
    saveTheDate: 'Save the Date',
    pullHint: 'Pull the tassel to unroll the scroll',
    pullDownLabel: 'PULL DOWN',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Mins',
    seconds: 'Secs',
    saveCalendar: 'Save to calendar',
    eventsLabel: 'SCHEDULE',
    eventsTitle: 'Wedding Events',
    eventsHint: 'Swipe cards to explore each event',
    eventPrefix: 'EVENT',
    dressCode: 'DRESS CODE',
    storyLabel: 'STORY',
    storyTitle: 'Our Story',
    receptionLabel: 'WEDDING RECEPTION',
    receptionTitle: 'Reception',
    locationLabel: 'LOCATION',
    locationTitle: 'Getting There',
    directionsBtn: 'Get directions',
    copyAddressBtn: 'Copy address',
    copiedToast: 'Copied to clipboard!',
    rsvpLabel: 'RSVP',
    rsvpTitle: 'Attendance & Wishes',
    rsvpSubtitle: 'Your presence and blessings mean the world to us.',
    rsvpNamePlaceholder: 'Your Name',
    rsvpAttendYes: 'Attending',
    rsvpAttendNo: 'Unable to Attend',
    rsvpGuestsLabel: 'Number of Guests',
    rsvpMessagePlaceholder: 'Write your warm wishes for the couple...',
    rsvpSubmitBtn: 'Send via WhatsApp',
    giftLabel: 'WEDDING GIFT',
    giftTitle: 'Digital Envelope',
    giftSubtitle: 'Your presence is the greatest gift. Should you wish to send a token of love:',
    copyAccountBtn: 'Copy Account',
    giftAddressLabel: 'Gift Delivery Address',
    closingLine: 'We cannot wait to celebrate with you',
    ourSong: 'Our Song',
  },
  mix: {
    loading: 'Menyiapkan undangan...',
    coverSubtitle: 'THE WEDDING OF',
    dearGuest: 'Dear / Kepada Yth.',
    tapToOpen: 'Tap bukunya untuk membuka',
    togetherWith: 'TOGETHER WITH OUR FAMILIES',
    sonOf: 'Putra dari',
    daughterOf: 'Putri dari',
    inviteLine: 'With love and gratitude, kami mengundang Anda merayakan hari bahagia kami.',
    scrollDown: 'Scroll ke bawah',
    saveTheDate: 'Save the Date',
    pullHint: 'Tarik rumbainya untuk membuka gulungan',
    pullDownLabel: 'PULL DOWN',
    days: 'Hari',
    hours: 'Jam',
    minutes: 'Menit',
    seconds: 'Detik',
    saveCalendar: 'Save to Calendar',
    eventsLabel: 'RANGKAIAN',
    eventsTitle: 'Rangkaian Acara',
    eventsHint: 'Swipe kartu untuk melihat setiap acara',
    eventPrefix: 'ACARA',
    dressCode: 'DRESS CODE',
    storyLabel: 'OUR STORY',
    storyTitle: 'Kisah Kami',
    receptionLabel: 'WEDDING RECEPTION',
    receptionTitle: 'Resepsi',
    locationLabel: 'VENUE',
    locationTitle: 'Menuju Lokasi',
    directionsBtn: 'Petunjuk arah',
    copyAddressBtn: 'Salin alamat',
    copiedToast: 'Berhasil disalin!',
    rsvpLabel: 'RSVP',
    rsvpTitle: 'Kehadiran & Wishes',
    rsvpSubtitle: 'Doa dan kehadiran Anda adalah kebahagiaan terbesar bagi kami.',
    rsvpNamePlaceholder: 'Nama Anda',
    rsvpAttendYes: 'Hadir / Attending',
    rsvpAttendNo: 'Berhalangan',
    rsvpGuestsLabel: 'Jumlah Tamu',
    rsvpMessagePlaceholder: 'Tulis ucapan & wishes terbaik...',
    rsvpSubmitBtn: 'Kirim via WhatsApp',
    giftLabel: 'WEDDING GIFT',
    giftTitle: 'Amplop Digital',
    giftSubtitle: 'Your presence is our greatest gift. Jika berkenan memberi tanda kasih:',
    copyAccountBtn: 'Salin Rekening',
    giftAddressLabel: 'Alamat Kirim Kado',
    closingLine: 'We can’t wait to celebrate with you',
    ourSong: 'Our Song',
  },
};

// Placeholder foto portrait elegan (SVG data URI ringan) agar preview langsung cakep
function makeDemoPhoto(title, subtitle, c1, c2, accent) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="38%" r="50%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="600" height="800" fill="url(#g)"/>
    <rect width="600" height="800" fill="url(#glow)"/>
    <path d="M90 740 V260 A210 210 0 0 1 510 260 V740 Z" fill="none" stroke="#e7cf9d" stroke-opacity="0.45" stroke-width="2"/>
    <circle cx="265" cy="340" r="46" fill="#fff" fill-opacity="0.18"/>
    <circle cx="338" cy="356" r="42" fill="#fff" fill-opacity="0.22"/>
    <path d="M180 620 C190 480 245 430 300 430 C355 430 410 480 420 620 Z" fill="#fff" fill-opacity="0.14"/>
    <text x="300" y="675" text-anchor="middle" fill="#faf5ef" font-family="Georgia,serif" font-size="28" letter-spacing="2" opacity="0.9">${title}</text>
    <text x="300" y="710" text-anchor="middle" fill="#e7cf9d" font-family="sans-serif" font-size="14" letter-spacing="4" opacity="0.85">${subtitle}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const QUOTE_PRESETS = [
  {
    id: 'none',
    label: 'Tanpa Quote / Ayat',
    text: '',
    source: '',
  },
  {
    id: 'arrum',
    label: 'QS. Ar-Rum: 21 (Islam)',
    text: 'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.',
    source: 'QS. Ar-Rum: 21',
  },
  {
    id: 'matius',
    label: 'Matius 19:6 (Kristen/Katolik)',
    text: 'Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan Allah, tidak boleh diceraikan manusia.',
    source: 'Matius 19:6',
  },
  {
    id: 'universal',
    label: 'Kutipan Romantis Universal',
    text: 'Di antara jutaan kisah di dunia, kami bersyukur menemukan rumah di hati satu sama lain—hari ini, esok, dan selamanya.',
    source: 'Kisah Kami',
  },
];

export const DEFAULT_WEDDING_DATA = {
  // Pengaturan umum
  templateId: 'book', // 'book' | 'envelope' | 'vogue' | 'keraton' | 'story'
  themeId: 'wine',
  fontId: 'classic',
  frameId: 'arch',
  particleMode: 'petals',
  language: 'id', // 'id' | 'en' | 'mix'

  // Pasangan & Keluarga
  groomName: 'Hary',
  groomFullName: 'Hary Pratama',
  groomFather: 'Bapak Hendra Pratama',
  groomMother: 'Ibu Sri Wahyuni',

  brideName: 'Eva',
  brideFullName: 'Eva Salim',
  brideFather: 'Bapak Agus Salim',
  brideMother: 'Ibu Dewi Lestari',

  closingText: 'Dengan penuh cinta, keluarga Pratama & Salim',

  // Quote / Ayat pembuka (Fitur Tambahan)
  quotePreset: 'arrum',
  quoteText: QUOTE_PRESETS[1].text,
  quoteSource: QUOTE_PRESETS[1].source,

  // Pernikahan Utama
  weddingDateISO: '2027-02-13',
  weddingDayLabel: 'Sabtu',
  weddingDateDisplay: '13 Februari 2027',
  ceremonyName: 'Pemberkatan Nikah',
  ceremonyTime: '08.00 WIB',

  // Resepsi
  receptionDayDate: 'Sabtu, 13 Februari 2027',
  receptionTime: '11.00 – 14.00 WIB',
  venueName: 'Balai Kartini',
  venueAddress: 'Jl. Jend. Gatot Subroto Kav. 37, Jakarta Selatan',
  dressCodeReception: 'Formal / Batik',
  mapsUrl: 'https://maps.google.com/?q=Balai+Kartini+Jakarta+Selatan',

  // Rangkaian Acara (Sesuai PDF, dinamis bisa tambah/hapus)
  events: [
    {
      id: 'ev-1',
      name: 'Lamaran',
      atmosphere: 'lamaran',
      dayDate: 'Minggu, 10 Januari 2027',
      time: '10.00 WIB',
      place: 'Kediaman Keluarga Salim, Bogor',
      dressCode: 'Batik',
      swatchColor: '#d9c3a3',
      swatchLabel: 'Beige',
    },
    {
      id: 'ev-2',
      name: 'Siraman',
      atmosphere: 'siraman',
      dayDate: 'Kamis, 11 Februari 2027',
      time: '09.00 WIB',
      place: 'Kediaman Mempelai Wanita, Bogor',
      dressCode: 'Pakai Kuning',
      swatchColor: '#e6c24c',
      swatchLabel: 'Kuning',
    },
    {
      id: 'ev-3',
      name: 'Pengajian / Doa Bersama',
      atmosphere: 'pengajian',
      dayDate: 'Kamis, 11 Februari 2027',
      time: '14.00 WIB',
      place: 'Kediaman Mempelai Wanita, Bogor',
      dressCode: 'Pakai Hijau',
      swatchColor: '#5e8c6a',
      swatchLabel: 'Hijau',
    },
    {
      id: 'ev-4',
      name: 'Malam Midodareni',
      atmosphere: 'midodareni',
      dayDate: 'Jumat, 12 Februari 2027',
      time: '19.00 WIB',
      place: 'Kediaman Keluarga Salim, Bogor',
      dressCode: 'Kebaya / Batik',
      swatchColor: '#a65c8e',
      swatchLabel: 'Ungu & Pink',
    },
    {
      id: 'ev-5',
      name: 'Akad Nikah / Pemberkatan',
      atmosphere: 'akad',
      dayDate: 'Sabtu, 13 Februari 2027',
      time: '08.00 WIB',
      place: 'Balai Kartini, Jakarta Selatan',
      dressCode: 'Formal',
      swatchColor: '#8e2438',
      swatchLabel: 'Merah & Emas',
    },
  ],

  // Foto (4-8 foto, foto #1 dipakai background halaman pertama)
  photos: [
    {
      id: 'p-1',
      filename: 'photo1.webp',
      dataUrl: makeDemoPhoto('Hary & Eva', 'FIRST MEETING · 2022', '#4a1b27', '#8b3e52', '#e7cf9d'),
      caption: 'Pertama kali bertemu di sore hujan yang tak terlupakan.',
    },
    {
      id: 'p-2',
      filename: 'photo2.webp',
      dataUrl: makeDemoPhoto('Our Journey', 'TOGETHER · 2024', '#2e2438', '#7d4b5a', '#f2d0a7'),
      caption: 'Tumbuh bersama, saling mendukung di setiap langkah.',
    },
    {
      id: 'p-3',
      filename: 'photo3.webp',
      dataUrl: makeDemoPhoto('The Proposal', 'SHE SAID YES · 2026', '#5a2232', '#9e5363', '#e7cf9d'),
      caption: 'Satu pertanyaan sederhana yang mengawali selamanya.',
    },
    {
      id: 'p-4',
      filename: 'photo4.webp',
      dataUrl: makeDemoPhoto('Forever Begins', 'FEBRUARY 2027', '#3a1721', '#753344', '#f0d8a8'),
      caption: 'Menuju hari bahagia bersama orang-orang tercinta.',
    },
  ],
  heroPhotoIndex: 0,

  // Musik (MP3 atau YouTube)
  musicMode: 'youtube', // 'mp3' | 'youtube' | 'none'
  musicFileName: 'song.mp3',
  musicDataUrl: '',
  youtubeUrl: 'https://www.youtube.com/watch?v=2Vv-BfVoq4g',

  // Fitur Tambahan: RSVP via WhatsApp
  enableRsvp: true,
  rsvpWhatsapp: '6281234567890',

  // Fitur Tambahan: Amplop Digital / Wedding Gift
  enableGift: true,
  giftAccounts: [
    {
      id: 'g-1',
      bank: 'BCA',
      accountNumber: '1234567890',
      accountHolder: 'Hary Pratama',
    },
    {
      id: 'g-2',
      bank: 'Mandiri',
      accountNumber: '0987654321',
      accountHolder: 'Eva Salim',
    },
  ],
  giftAddress: 'Jl. Melati Indah No. 18, Bogor Utara, Jawa Barat',

  // Fitur Tambahan: Branding Jasa (opsional, kosongkan jika tidak ingin tampil)
  creditText: '',

  // Fitur Tambahan: OpenGraph & URL Deployment (untuk WA Link Generator)
  publishedUrl: 'https://hary-eva.pages.dev',
  ogDescription: 'Kami mengundang Anda untuk menghadiri hari bahagia pernikahan kami.',

  // Fitur Tambahan: Live Streaming
  enableLivestream: false,
  livestreamPlatform: 'YouTube Live',
  livestreamTime: '08.00 WIB',
  livestreamUrl: '',

  // Fitur Tambahan: Chibi 3D AI Concierge
  enableChibi: true,
  chibiPreset: 'modern', // 'modern' | 'kebaya' | 'muslim' | 'custom'
  chibiCustomDataUrl: '',
  chibiName: 'Asisten Hary & Eva',
  chibiGreeting: '{salam} {nama}! Butuh bantuan soal acara {mempelai}? Siap membantu 🥰',
  chibiMaxQuestions: 10,
  chibiAiMode: 'proxy', // 'proxy' | 'openai' | 'gemini' | 'fallback'
  chibiOpenAiUrl: 'https://nbytes.id/v1',
  chibiOpenAiKey: '',
  chibiOpenAiModel: 'deepseek-v4.1-flash-1017-hemat',
  chibiGeminiKey: '',
  chibiGeminiModel: 'gemini-2.5-flash',
  chibiProxyUrl: 'https://chibi-ai-proxy.yoyifebraaaaa.workers.dev',
  chibiExtraFaq: 'Parkir tersedia gratis di area basement gedung.\nTamu diperkenankan membawa keluarga & anak-anak.\nTersedia musholla di lantai 2.',
};
