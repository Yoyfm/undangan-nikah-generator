const DAYS_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const MONTHS_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export default function CoupleTab({ data, onChange }) {
  const set = (key, val) => onChange({ ...data, [key]: val });

  const handleDateChange = (iso) => {
    if (!iso) {
      set('weddingDateISO', iso);
      return;
    }
    const d = new Date(`${iso}T08:00:00`);
    if (!Number.isNaN(d.getTime())) {
      const dayLabel = DAYS_ID[d.getDay()];
      const display = `${d.getDate()} ${MONTHS_ID[d.getMonth()]} ${d.getFullYear()}`;
      onChange({
        ...data,
        weddingDateISO: iso,
        weddingDayLabel: dayLabel,
        weddingDateDisplay: display,
        receptionDayDate: `${dayLabel}, ${display}`,
      });
    } else {
      set('weddingDateISO', iso);
    }
  };

  return (
    <div>
      <div className="section-card">
        <h3>Pasangan &amp; Keluarga</h3>
        <div className="field-grid">
          <div className="field">
            <label>Nama Mempelai Pria</label>
            <input
              type="text"
              value={data.groomName}
              onChange={(e) => set('groomName', e.target.value)}
              placeholder="Contoh: Hary"
            />
          </div>
          <div className="field">
            <label>Nama Mempelai Wanita</label>
            <input
              type="text"
              value={data.brideName}
              onChange={(e) => set('brideName', e.target.value)}
              placeholder="Contoh: Eva"
            />
          </div>
          <div className="field">
            <label>Ayah Mempelai Pria</label>
            <input
              type="text"
              value={data.groomFather}
              onChange={(e) => set('groomFather', e.target.value)}
              placeholder="Bapak ..."
            />
          </div>
          <div className="field">
            <label>Ibu Mempelai Pria</label>
            <input
              type="text"
              value={data.groomMother}
              onChange={(e) => set('groomMother', e.target.value)}
              placeholder="Ibu ..."
            />
          </div>
          <div className="field">
            <label>Ayah Mempelai Wanita</label>
            <input
              type="text"
              value={data.brideFather}
              onChange={(e) => set('brideFather', e.target.value)}
              placeholder="Bapak ..."
            />
          </div>
          <div className="field">
            <label>Ibu Mempelai Wanita</label>
            <input
              type="text"
              value={data.brideMother}
              onChange={(e) => set('brideMother', e.target.value)}
              placeholder="Ibu ..."
            />
          </div>
          <div className="field full">
            <label>Kalimat Penutup Keluarga</label>
            <input
              type="text"
              value={data.closingText}
              onChange={(e) => set('closingText', e.target.value)}
              placeholder="Dengan penuh cinta, keluarga ... & ..."
            />
          </div>
          <div className="field full">
            <label>Bahasa Undangan</label>
            <select value={data.language} onChange={(e) => set('language', e.target.value)}>
              <option value="id">Bahasa Indonesia</option>
              <option value="en">Bahasa Inggris (English)</option>
              <option value="mix">Campur Indonesia – Inggris</option>
            </select>
          </div>
        </div>
      </div>

      <div className="section-card">
        <h3>Pernikahan, Resepsi &amp; Lokasi</h3>
        <div className="field-grid">
          <div className="field">
            <label>Tanggal Pernikahan (Countdown)</label>
            <input
              type="date"
              value={data.weddingDateISO}
              onChange={(e) => handleDateChange(e.target.value)}
            />
          </div>
          <div className="field">
            <label>Hari (tampil di gulungan)</label>
            <input
              type="text"
              value={data.weddingDayLabel}
              onChange={(e) => set('weddingDayLabel', e.target.value)}
              placeholder="Sabtu"
            />
          </div>
          <div className="field">
            <label>Nama Prosesi Utama</label>
            <input
              type="text"
              value={data.ceremonyName}
              onChange={(e) => set('ceremonyName', e.target.value)}
              placeholder="Akad Nikah / Pemberkatan"
            />
          </div>
          <div className="field">
            <label>Jam Akad / Pemberkatan</label>
            <input
              type="text"
              value={data.ceremonyTime}
              onChange={(e) => set('ceremonyTime', e.target.value)}
              placeholder="08.00 WIB"
            />
          </div>
          <div className="field">
            <label>Hari &amp; Tanggal Resepsi</label>
            <input
              type="text"
              value={data.receptionDayDate}
              onChange={(e) => set('receptionDayDate', e.target.value)}
              placeholder="Sabtu, 13 Februari 2027"
            />
          </div>
          <div className="field">
            <label>Jam Resepsi</label>
            <input
              type="text"
              value={data.receptionTime}
              onChange={(e) => set('receptionTime', e.target.value)}
              placeholder="11.00 – 14.00 WIB"
            />
          </div>
          <div className="field">
            <label>Nama Gedung / Tempat</label>
            <input
              type="text"
              value={data.venueName}
              onChange={(e) => set('venueName', e.target.value)}
              placeholder="Balai Kartini"
            />
          </div>
          <div className="field">
            <label>Dress Code Resepsi</label>
            <input
              type="text"
              value={data.dressCodeReception}
              onChange={(e) => set('dressCodeReception', e.target.value)}
              placeholder="Formal / Batik"
            />
          </div>
          <div className="field full">
            <label>Alamat Lengkap Gedung</label>
            <textarea
              rows={2}
              value={data.venueAddress}
              onChange={(e) => set('venueAddress', e.target.value)}
              placeholder="Jl. ..."
            />
          </div>
          <div className="field full">
            <label>Link Google Maps</label>
            <input
              type="url"
              value={data.mapsUrl}
              onChange={(e) => set('mapsUrl', e.target.value)}
              placeholder="https://maps.google.com/..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
