import { Plus, Trash2 } from 'lucide-react';

const ATMOSPHERE_OPTIONS = [
  { value: 'lamaran', label: 'Lamaran (Nampan Seserahan)' },
  { value: 'siraman', label: 'Siraman (Air & Kelopak Bunga)' },
  { value: 'pengajian', label: 'Pengajian / Doa Bersama' },
  { value: 'midodareni', label: 'Malam Midodareni (Lilin & Hangat)' },
  { value: 'akad', label: 'Akad Nikah / Pemberkatan (Cincin & Gerbang)' },
];

export default function EventsTab({ data, onChange }) {
  const events = data.events || [];

  const updateEvent = (idx, patch) => {
    const next = events.map((ev, i) => (i === idx ? { ...ev, ...patch } : ev));
    onChange({ ...data, events: next });
  };

  const addEvent = () => {
    const next = [
      ...events,
      {
        id: `ev-${Date.now()}`,
        name: 'Acara Baru',
        atmosphere: 'akad',
        dayDate: data.receptionDayDate || 'Sabtu, 13 Februari 2027',
        time: '10.00 WIB',
        place: data.venueName || 'Lokasi Acara',
        dressCode: 'Batik / Formal',
        swatchColor: '#c9a25e',
        swatchLabel: 'Emas',
      },
    ];
    onChange({ ...data, events: next });
  };

  const removeEvent = (idx) => {
    onChange({ ...data, events: events.filter((_, i) => i !== idx) });
  };

  return (
    <div>
      <div className="section-card">
        <h3>
          <span>Rangkaian Acara ({events.length})</span>
          <button type="button" className="btn btn-primary btn-sm" onClick={addEvent}>
            <Plus size={14} /> Tambah Acara
          </button>
        </h3>
        <p className="hint" style={{ marginBottom: 12 }}>
          Acara yang nggak ada tinggal hapus aja. Setiap acara otomatis muncul jadi kartu 3D yang bisa di-swipe.
        </p>

        {events.map((ev, idx) => (
          <div
            key={ev.id || idx}
            style={{
              background: '#fff',
              border: '1px solid var(--border)',
              borderRadius: 12,
              padding: 13,
              marginBottom: 12,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <strong style={{ fontSize: 12.5, color: 'var(--primary)' }}>
                Acara #{idx + 1} — {ev.name}
              </strong>
              <button
                type="button"
                className="btn btn-sm btn-danger"
                onClick={() => removeEvent(idx)}
                title="Hapus acara"
              >
                <Trash2 size={13} /> Hapus
              </button>
            </div>

            <div className="field-grid">
              <div className="field">
                <label>Nama Acara</label>
                <input
                  type="text"
                  value={ev.name}
                  onChange={(e) => updateEvent(idx, { name: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Ilustrasi Suasana</label>
                <select
                  value={ev.atmosphere}
                  onChange={(e) => updateEvent(idx, { atmosphere: e.target.value })}
                >
                  {ATMOSPHERE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Hari &amp; Tanggal</label>
                <input
                  type="text"
                  value={ev.dayDate}
                  onChange={(e) => updateEvent(idx, { dayDate: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Jam</label>
                <input
                  type="text"
                  value={ev.time}
                  onChange={(e) => updateEvent(idx, { time: e.target.value })}
                />
              </div>
              <div className="field full">
                <label>Tempat</label>
                <input
                  type="text"
                  value={ev.place}
                  onChange={(e) => updateEvent(idx, { place: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Dress Code</label>
                <input
                  type="text"
                  value={ev.dressCode}
                  onChange={(e) => updateEvent(idx, { dressCode: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Warna Swatch Dress Code</label>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <input
                    type="color"
                    value={ev.swatchColor || '#c9a25e'}
                    onChange={(e) => updateEvent(idx, { swatchColor: e.target.value })}
                    style={{ width: 42, height: 34, border: '1px solid var(--border)', borderRadius: 8, padding: 2 }}
                  />
                  <input
                    type="text"
                    value={ev.swatchColor || '#c9a25e'}
                    onChange={(e) => updateEvent(idx, { swatchColor: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
