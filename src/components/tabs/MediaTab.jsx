import { useState } from 'react';
import { Upload, Star, Trash2, Music, PlayCircle } from 'lucide-react';
import { compressImageFile, readAudioFile } from '../../utils/mediaCompressor';

export default function MediaTab({ data, onChange }) {
  const [compressing, setCompressing] = useState(false);
  const [compressNote, setCompressNote] = useState('');
  const photos = data.photos || [];

  const handlePhotoUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setCompressing(true);
    setCompressNote('');
    try {
      const remainingSlots = Math.max(0, 8 - photos.length);
      const selected = files.slice(0, remainingSlots || files.length);
      let totalOrig = 0;
      let totalComp = 0;
      const added = [];
      for (let i = 0; i < selected.length; i++) {
        const res = await compressImageFile(selected[i], { maxWidth: 1080, quality: 0.8 });
        totalOrig += res.originalKB;
        totalComp += res.compressedKB;
        const num = photos.length + i + 1;
        added.push({
          id: `p-${Date.now()}-${i}`,
          filename: `photo${num}.${res.ext}`,
          dataUrl: res.dataUrl,
          caption: `Momen bahagia #${num}`,
        });
      }
      // Jika masih pakai foto demo SVG semua, ganti dengan foto asli user
      const onlyDemo = photos.every((p) => p.dataUrl?.startsWith('data:image/svg+xml'));
      const nextPhotos = onlyDemo ? added : [...photos, ...added].slice(0, 8);
      // Rapikan nama file photo1..photoN
      const normalized = nextPhotos.map((p, idx) => ({
        ...p,
        filename: `photo${idx + 1}.${p.dataUrl?.startsWith('data:image/jpeg') ? 'jpg' : 'webp'}`,
      }));
      onChange({
        ...data,
        photos: normalized,
        heroPhotoIndex: onlyDemo ? 0 : Math.min(data.heroPhotoIndex || 0, normalized.length - 1),
      });
      setCompressNote(
        `Berhasil kompres ${added.length} foto: ${totalOrig} KB → ${totalComp} KB (ringan untuk HP!).`
      );
    } catch (err) {
      setCompressNote(err.message || 'Gagal memproses foto.');
    } finally {
      setCompressing(false);
      e.target.value = '';
    }
  };

  const updateCaption = (idx, caption) => {
    const next = photos.map((p, i) => (i === idx ? { ...p, caption } : p));
    onChange({ ...data, photos: next });
  };

  const removePhoto = (idx) => {
    const next = photos.filter((_, i) => i !== idx);
    onChange({
      ...data,
      photos: next,
      heroPhotoIndex: Math.min(data.heroPhotoIndex || 0, Math.max(0, next.length - 1)),
    });
  };

  const handleAudioUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await readAudioFile(file);
    onChange({
      ...data,
      musicMode: 'mp3',
      musicFileName: res.fileName,
      musicOriginalName: `${res.originalName} (${res.sizeMB} MB)`,
      musicDataUrl: res.dataUrl,
    });
    e.target.value = '';
  };

  return (
    <div>
      <div className="section-card">
        <h3>
          <span>Foto Mempelai ({photos.length}/8)</span>
          <label className="btn btn-primary btn-sm" style={{ cursor: 'pointer' }}>
            <Upload size={14} /> {compressing ? 'Mengompres...' : 'Upload Foto'}
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoUpload}
              style={{ display: 'none' }}
            />
          </label>
        </h3>
        <p className="hint" style={{ marginBottom: 10 }}>
          Paling bagus 4–8 foto tegak (portrait). Foto otomatis di-resize &amp; kompres ke WebP ringan.
          Klik tombol bintang untuk memilih foto background bingkai emas di Halaman Pertama.
        </p>

        {compressNote && <div className="status-banner">{compressNote}</div>}

        <div className="photo-grid">
          {photos.map((p, idx) => {
            const isHero = (data.heroPhotoIndex || 0) === idx;
            return (
              <div key={p.id || idx} className={`photo-item ${isHero ? 'is-hero' : ''}`}>
                <div className="photo-thumb-wrap">
                  <img src={p.dataUrl} alt={p.caption || `Foto ${idx + 1}`} />
                  {isHero && <span className="hero-badge">★ Foto #1 (Hero)</span>}
                </div>
                <div className="photo-meta">
                  <input
                    type="text"
                    value={p.caption || ''}
                    onChange={(e) => updateCaption(idx, e.target.value)}
                    placeholder="Caption Kisah Kami..."
                  />
                  <div className="photo-actions">
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => onChange({ ...data, heroPhotoIndex: idx })}
                      disabled={isHero}
                    >
                      <Star size={12} /> {isHero ? 'Utama' : 'Jadikan #1'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      onClick={() => removePhoto(idx)}
                      disabled={photos.length <= 1}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="section-card">
        <h3>Musik Latar</h3>
        <div className="field-grid one-col">
          <div className="field">
            <label>Sumber Musik</label>
            <select
              value={data.musicMode}
              onChange={(e) => onChange({ ...data, musicMode: e.target.value })}
            >
              <option value="mp3">File MP3 (putar otomatis fade-in + loop di dalam undangan)</option>
              <option value="youtube">Link YouTube (muncul tombol &quot;Lagu Kami&quot;)</option>
              <option value="none">Tanpa Musik</option>
            </select>
          </div>

          {data.musicMode === 'mp3' && (
            <div className="field">
              <label>Upload File MP3</label>
              <label className="btn" style={{ justifyContent: 'center', cursor: 'pointer' }}>
                <Music size={15} />
                {data.musicDataUrl
                  ? `Terpasang: ${data.musicOriginalName || data.musicFileName}`
                  : 'Pilih file MP3 dari perangkat...'}
                <input
                  type="file"
                  accept="audio/mpeg,audio/mp3,audio/*"
                  onChange={handleAudioUpload}
                  style={{ display: 'none' }}
                />
              </label>
              <p className="hint">
                Tips: pakai MP3 ukuran 2–5 MB biar undangan tetep ngebut saat diupload ke Netlify.
              </p>
            </div>
          )}

          {data.musicMode === 'youtube' && (
            <div className="field">
              <label>Link Lagu YouTube</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <PlayCircle size={18} color="#b4233b" />
                <input
                  type="url"
                  value={data.youtubeUrl || ''}
                  onChange={(e) => onChange({ ...data, youtubeUrl: e.target.value })}
                  placeholder="https://www.youtube.com/watch?v=..."
                />
              </div>
              <p className="hint">
                Sesuai catatan PDF: link YouTube tidak bisa diputar di dalam halaman, jadi tampil tombol melayang &quot;Lagu Kami&quot; yang membuka YouTube di tab baru.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
