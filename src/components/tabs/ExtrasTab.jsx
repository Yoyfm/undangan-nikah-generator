import { Plus, Trash2, Wand2, LayoutTemplate } from 'lucide-react';
import {
  TEMPLATE_DESIGNS,
  THEME_PRESETS,
  QUOTE_PRESETS,
  FONT_PAIRINGS,
  FRAME_STYLES,
  PARTICLE_MODES,
  STYLE_PRESETS,
} from '../../data/defaultData';

export default function ExtrasTab({ data, onChange }) {
  const set = (key, val) => onChange({ ...data, [key]: val });
  const accounts = data.giftAccounts || [];

  const handleQuotePreset = (presetId) => {
    const found = QUOTE_PRESETS.find((q) => q.id === presetId);
    onChange({
      ...data,
      quotePreset: presetId,
      quoteText: found ? found.text : '',
      quoteSource: found ? found.source : '',
    });
  };

  const addAccount = () => {
    set('giftAccounts', [
      ...accounts,
      { id: `g-${Date.now()}`, bank: 'BCA', accountNumber: '', accountHolder: '' },
    ]);
  };

  const updateAccount = (idx, patch) => {
    set(
      'giftAccounts',
      accounts.map((a, i) => (i === idx ? { ...a, ...patch } : a))
    );
  };

  const removeAccount = (idx) => {
    set(
      'giftAccounts',
      accounts.filter((_, i) => i !== idx)
    );
  };

  return (
    <div>
      {/* Pemilih Desain Template (5 Desain Berbeda Total) */}
      <div className="section-card">
        <h3>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <LayoutTemplate size={15} /> Pilih Desain Template ({TEMPLATE_DESIGNS.length} Gaya Berbeda)
          </span>
        </h3>
        <p className="hint" style={{ marginBottom: 12 }}>
          Setiap template punya animasi pembuka &amp; struktur layout yang 100% berbeda. Data pasangan, foto, musik, &amp; Chibi 3D AI otomatis ikut berpindah!
        </p>
        <div className="template-grid">
          {TEMPLATE_DESIGNS.map((tpl) => {
            const isActive = (data.templateId || 'book') === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                className={`template-card ${isActive ? 'active' : ''}`}
                onClick={() => set('templateId', tpl.id)}
              >
                <div className="template-card-top">
                  <div className="template-emoji" style={{ background: tpl.accentBg }}>
                    {tpl.emoji}
                  </div>
                  <span className="template-badge">{tpl.badge}</span>
                </div>
                <strong>{tpl.name}</strong>
                <span>{tpl.desc}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1-Klik Style Preset */}
      <div className="section-card">
        <h3>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Wand2 size={14} /> 1-Klik Style Preset (Kombinasi Serasi)
          </span>
        </h3>
        <div className="theme-grid">
          {STYLE_PRESETS.map((sp) => (
            <button
              key={sp.id}
              type="button"
              className="theme-chip"
              onClick={() => onChange({ ...data, ...sp.patch })}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>{sp.name}</div>
                <div style={{ fontSize: 10.5, color: 'var(--muted)' }}>{sp.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Tema Warna */}
      <div className="section-card">
        <h3>Tema Klasik &amp; Modern Visual FX</h3>
        <div className="theme-grid">
          {Object.values(THEME_PRESETS)
            .filter((th) => !th.limited)
            .map((th) => (
              <button
                key={th.id}
                type="button"
                className={`theme-chip ${data.themeId === th.id ? 'active' : ''}`}
                onClick={() => set('themeId', th.id)}
              >
                <div className="theme-swatches">
                  <span style={{ background: th.primary }} />
                  <span style={{ background: th.gold }} />
                  <span style={{ background: th.blush }} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{th.name}</div>
                  {th.tagline && <div style={{ fontSize: 10.5, color: 'var(--muted)' }}>{th.tagline}</div>}
                </div>
              </button>
            ))}
        </div>

        <div style={{ marginTop: 14, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#9c7426',
              background: '#fbf3df',
              border: '1px solid #e6ce96',
              padding: '3px 9px',
              borderRadius: 999,
            }}
          >
            ✦ Limited Edition Luxury
          </span>
          <span className="hint" style={{ margin: 0 }}>
            Termasuk Dark Velvet Mode &amp; kilauan foil emas di buku 3D
          </span>
        </div>

        <div className="theme-grid">
          {Object.values(THEME_PRESETS)
            .filter((th) => th.limited)
            .map((th) => (
              <button
                key={th.id}
                type="button"
                className={`theme-chip ${data.themeId === th.id ? 'active' : ''}`}
                onClick={() => set('themeId', th.id)}
                style={{
                  borderColor: data.themeId === th.id ? '#b8914c' : '#e6d7bd',
                  background: data.themeId === th.id ? '#fdf9ef' : '#fffdf8',
                }}
              >
                <div className="theme-swatches">
                  <span style={{ background: th.primary }} />
                  <span style={{ background: th.gold }} />
                  <span style={{ background: th.ivory }} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#2a1d20' }}>{th.name}</div>
                  {th.tagline && (
                    <div style={{ fontSize: 10.5, color: '#8f6b29', marginTop: 1 }}>{th.tagline}</div>
                  )}
                </div>
              </button>
            ))}
        </div>
      </div>

      {/* Font, Bingkai & Partikel Mewah */}
      <div className="section-card">
        <h3>Font Mewah, Ornamen Bingkai &amp; Efek Partikel</h3>
        <div className="field-grid">
          <div className="field">
            <label>Pasangan Font</label>
            <select value={data.fontId || 'classic'} onChange={(e) => set('fontId', e.target.value)}>
              {Object.values(FONT_PAIRINGS).map((f) => (
                <option key={f.id} value={f.id}>{f.name} — {f.desc}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Ornamen Bingkai Utama</label>
            <select value={data.frameId || 'arch'} onChange={(e) => set('frameId', e.target.value)}>
              {Object.values(FRAME_STYLES).map((fr) => (
                <option key={fr.id} value={fr.id}>{fr.name}</option>
              ))}
            </select>
          </div>
          <div className="field full">
            <label>Efek Partikel Animasi</label>
            <select value={data.particleMode || 'petals'} onChange={(e) => set('particleMode', e.target.value)}>
              {Object.values(PARTICLE_MODES).map((pm) => (
                <option key={pm.id} value={pm.id}>{pm.name} — {pm.desc}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Live Streaming */}
      <div className="section-card">
        <h3>
          <span>Live Streaming (YouTube / Zoom / IG Live)</span>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={!!data.enableLivestream}
              onChange={(e) => set('enableLivestream', e.target.checked)}
            />
            Aktifkan
          </label>
        </h3>
        {data.enableLivestream && (
          <div className="field-grid">
            <div className="field">
              <label>Platform</label>
              <input
                type="text"
                value={data.livestreamPlatform || ''}
                onChange={(e) => set('livestreamPlatform', e.target.value)}
                placeholder="YouTube Live / Zoom"
              />
            </div>
            <div className="field">
              <label>Jam Siaran</label>
              <input
                type="text"
                value={data.livestreamTime || ''}
                onChange={(e) => set('livestreamTime', e.target.value)}
                placeholder="08.00 WIB"
              />
            </div>
            <div className="field full">
              <label>Link Live Streaming</label>
              <input
                type="url"
                value={data.livestreamUrl || ''}
                onChange={(e) => set('livestreamUrl', e.target.value)}
                placeholder="https://youtube.com/live/..."
              />
            </div>
          </div>
        )}
      </div>

      {/* Quote / Ayat Pembuka */}
      <div className="section-card">
        <h3>Ayat Suci / Quote Pembuka</h3>
        <div className="field-grid one-col">
          <div className="field">
            <label>Pilih Preset</label>
            <select
              value={data.quotePreset || 'none'}
              onChange={(e) => handleQuotePreset(e.target.value)}
            >
              {QUOTE_PRESETS.map((q) => (
                <option key={q.id} value={q.id}>{q.label}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Teks Kutipan (kosongkan untuk menyembunyikan)</label>
            <textarea
              rows={3}
              value={data.quoteText || ''}
              onChange={(e) => set('quoteText', e.target.value)}
              placeholder="Tulis ayat atau kutipan romantis..."
            />
          </div>
          <div className="field">
            <label>Sumber Kutipan</label>
            <input
              type="text"
              value={data.quoteSource || ''}
              onChange={(e) => set('quoteSource', e.target.value)}
              placeholder="Contoh: QS. Ar-Rum: 21"
            />
          </div>
        </div>
      </div>

      {/* Amplop Digital */}
      <div className="section-card">
        <h3>
          <span>Amplop Digital / Wedding Gift</span>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={!!data.enableGift}
              onChange={(e) => set('enableGift', e.target.checked)}
            />
            Aktifkan
          </label>
        </h3>

        {data.enableGift && (
          <div className="field-grid one-col">
            {accounts.map((acc, idx) => (
              <div
                key={acc.id || idx}
                style={{
                  background: '#fff',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  padding: 10,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <strong style={{ fontSize: 12, color: 'var(--primary)' }}>Rekening #{idx + 1}</strong>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    onClick={() => removeAccount(idx)}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
                <div className="field-grid">
                  <div className="field">
                    <label>Bank / E-Wallet</label>
                    <input
                      type="text"
                      value={acc.bank}
                      onChange={(e) => updateAccount(idx, { bank: e.target.value })}
                      placeholder="BCA / Mandiri / GoPay"
                    />
                  </div>
                  <div className="field">
                    <label>Nomor Rekening</label>
                    <input
                      type="text"
                      value={acc.accountNumber}
                      onChange={(e) => updateAccount(idx, { accountNumber: e.target.value })}
                      placeholder="1234567890"
                    />
                  </div>
                  <div className="field full">
                    <label>Atas Nama</label>
                    <input
                      type="text"
                      value={acc.accountHolder}
                      onChange={(e) => updateAccount(idx, { accountHolder: e.target.value })}
                      placeholder="Nama pemilik rekening"
                    />
                  </div>
                </div>
              </div>
            ))}

            <button type="button" className="btn btn-sm" onClick={addAccount} style={{ alignSelf: 'flex-start' }}>
              <Plus size={14} /> Tambah Rekening
            </button>

            <div className="field">
              <label>Alamat Kirim Kado Fisik (opsional)</label>
              <textarea
                rows={2}
                value={data.giftAddress || ''}
                onChange={(e) => set('giftAddress', e.target.value)}
                placeholder="Kosongkan jika tidak perlu alamat kirim kado"
              />
            </div>
          </div>
        )}
      </div>

      {/* RSVP WhatsApp */}
      <div className="section-card">
        <h3>
          <span>RSVP &amp; Ucapan via WhatsApp</span>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={!!data.enableRsvp}
              onChange={(e) => set('enableRsvp', e.target.checked)}
            />
            Aktifkan
          </label>
        </h3>
        {data.enableRsvp && (
          <div className="field">
            <label>Nomor WhatsApp Penerima RSVP (format 628...)</label>
            <input
              type="tel"
              value={data.rsvpWhatsapp || ''}
              onChange={(e) => set('rsvpWhatsapp', e.target.value)}
              placeholder="6281234567890"
            />
            <p className="hint">
              Saat tamu mengisi konfirmasi kehadiran &amp; ucapan, tombol langsung membuka WhatsApp dengan pesan terformat rapi ke nomor ini.
            </p>
          </div>
        )}
      </div>

      {/* Open Graph & Branding Jasa */}
      <div className="section-card">
        <h3>Preview Link WA (Open Graph) &amp; Credit Jasa</h3>
        <div className="field-grid one-col">
          <div className="field">
            <label>URL Website Setelah Deploy (Cloudflare Pages / Domain)</label>
            <input
              type="url"
              value={data.publishedUrl || ''}
              onChange={(e) => set('publishedUrl', e.target.value)}
              placeholder="https://hary-eva.pages.dev"
            />
            <p className="hint">
              Dipakai otomatis untuk tag thumbnail <code>og:image</code> saat link dibagikan di WhatsApp dan untuk Bulk WA Generator.
            </p>
          </div>
          <div className="field">
            <label>Deskripsi Preview Link WA</label>
            <input
              type="text"
              value={data.ogDescription || ''}
              onChange={(e) => set('ogDescription', e.target.value)}
              placeholder="Kami mengundang Anda untuk menghadiri hari bahagia kami."
            />
          </div>
          <div className="field">
            <label>Credit Footer (opsional untuk Jasa Undangan)</label>
            <input
              type="text"
              value={data.creditText || ''}
              onChange={(e) => set('creditText', e.target.value)}
              placeholder="Kosongkan jika untuk pribadi · misal: Undangan digital oleh Studio Kamu"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
