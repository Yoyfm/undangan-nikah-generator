import { useState } from 'react';
import { Upload, Copy, Check, ShieldAlert, Sparkles, Eye, EyeOff, Zap } from 'lucide-react';
import { CHIBI_3D_ASSETS } from '../../data/chibiAssets';

const PRESET_LIST = [
  { id: 'modern', name: 'Chibi 3D Modern', desc: 'Tuxedo & Gaun Pengantin' },
  { id: 'kebaya', name: 'Chibi 3D Adat Kebaya', desc: 'Beskap Blangkon & Kebaya' },
  { id: 'muslim', name: 'Chibi 3D Muslim', desc: 'Baju Koko Peci & Hijab' },
];

const WORKER_SCRIPT = `// Cloudflare Worker Proxy gratis & aman untuk Chibi 3D AI Undangan Nikah
// 1. Deploy ke Cloudflare Workers (dash.cloudflare.com -> Workers & Pages -> Create)
// 2. Tambahkan Secret: OPENAI_API_KEY (serta plain text: OPENAI_BASE_URL & OPENAI_MODEL)
function cleanReply(raw) {
  let text = String(raw || '').replace(/<think>[\\s\\S]*?<\\/think>/gi, '').trim();
  if (text.includes('<think>')) text = text.split('<think>')[0].trim();
  return text;
}

export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: cors });

    const { question, systemPrompt } = await request.json();
    const finalSystem = [
      'ATURAN WAJIB:',
      '1. Jawab LANGSUNG dengan jawaban akhir dalam Bahasa Indonesia (maksimal 2-3 kalimat singkat). DILARANG menulis analisis, catatan internal, proses berpikir, atau Bahasa Inggris.',
      '2. Jika tamu bertanya SEPUTAR PERNIKAHAN: jawab jelas, ramah, hangat, dan akurat.',
      '3. Jika tamu bertanya DI LUAR KONTEKS PERNIKAHAN: jangan kaku/formal! Balas santai, luwes, witty, asik seperti teman ngobrol di WA/Threads (tetap sopan).',
      systemPrompt || '',
    ].filter(Boolean).join('\\n');

    const baseUrl = (env.OPENAI_BASE_URL || 'https://nbytes.id/v1').replace(/\\/$/, '');
    const model = env.OPENAI_MODEL || 'deepseek-v4.1-flash-1017-hemat';
    const res = await fetch(baseUrl + '/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + env.OPENAI_API_KEY,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: finalSystem },
          { role: 'user', content: String(question || '').slice(0, 400) },
        ],
        max_tokens: 1024,
        temperature: 0.8,
      }),
    });
    const data = await res.json();
    const reply = cleanReply(data?.choices?.[0]?.message?.content || '');
    return new Response(JSON.stringify({ reply }), {
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  },
};`;

function isAnimatedOrGif(file, arrayBuffer) {
  if (file.type === 'image/gif' || /\.gif$/i.test(file.name)) return true;
  if (file.type === 'image/webp' || /\.webp$/i.test(file.name)) {
    // Cek chunk "ANIM" di header WebP (menandakan Animated WebP)
    const bytes = new Uint8Array(arrayBuffer.slice(0, 128));
    for (let i = 0; i < bytes.length - 3; i++) {
      if (bytes[i] === 0x41 && bytes[i + 1] === 0x4e && bytes[i + 2] === 0x49 && bytes[i + 3] === 0x4d) {
        return true;
      }
    }
  }
  return false;
}

function readCustomChibiFile(file, size = 280) {
  return new Promise((resolve, reject) => {
    const abReader = new FileReader();
    abReader.onerror = () => reject(new Error('Gagal membaca gambar Chibi.'));
    abReader.onload = () => {
      const keepAnimated = isAnimatedOrGif(file, abReader.result);
      const dataReader = new FileReader();
      dataReader.onerror = () => reject(new Error('Gagal membaca gambar Chibi.'));
      dataReader.onload = () => {
        if (keepAnimated) {
          resolve({ dataUrl: dataReader.result, animated: true });
          return;
        }
        const img = new Image();
        img.onerror = () => reject(new Error('Format gambar tidak valid.'));
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const ratio = Math.min(size / img.width, size / img.height);
          const w = Math.round(img.width * ratio);
          const h = Math.round(img.height * ratio);
          ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
          let dataUrl = canvas.toDataURL('image/webp', 0.88);
          if (!dataUrl.startsWith('data:image/webp')) {
            dataUrl = canvas.toDataURL('image/png');
          }
          resolve({ dataUrl, animated: false });
        };
        img.src = dataReader.result;
      };
      dataReader.readAsDataURL(file);
    };
    abReader.readAsArrayBuffer(file);
  });
}

export default function ChibiTab({ data, onChange }) {
  const [copiedWorker, setCopiedWorker] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState('');
  const set = (key, val) => onChange({ ...data, [key]: val });

  const testProxyConnection = async () => {
    const url = (data.chibiProxyUrl || '').trim();
    if (!url) {
      setTestResult('Isi URL Endpoint Proxy terlebih dahulu.');
      return;
    }
    setTesting(true);
    setTestResult('');
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: 'Jawab singkat 1 kalimat: Halo, koneksi proxy berhasil!',
          systemPrompt: 'Kamu asisten undangan pernikahan yang ramah.',
        }),
      });
      if (!res.ok) {
        const errTxt = await res.text();
        setTestResult(`Gagal (HTTP ${res.status}): ${errTxt.slice(0, 120)}`);
      } else {
        const json = await res.json();
        setTestResult(`✓ Proxy aman terhubung! Balasan AI: "${(json?.reply || 'OK').trim()}"`);
      }
    } catch (err) {
      setTestResult(`Gagal terhubung ke Proxy: ${err.message}`);
    } finally {
      setTesting(false);
    }
  };

  const testOpenAiConnection = async () => {
    const base = (data.chibiOpenAiUrl || '').trim().replace(/\/$/, '');
    const key = (data.chibiOpenAiKey || '').trim();
    const model = (data.chibiOpenAiModel || '').trim();
    if (!base || !key || !model) {
      setTestResult('Lengkapi URL Endpoint, API Key, dan nama Model dulu ya.');
      return;
    }
    setTesting(true);
    setTestResult('');
    try {
      const endpoint = base.endsWith('/chat/completions') ? base : `${base}/chat/completions`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model,
          messages: [{ role: 'user', content: 'Jawab singkat: Halo, koneksi berhasil!' }],
          max_tokens: 40,
        }),
      });
      if (!res.ok) {
        const errTxt = await res.text();
        setTestResult(`Gagal (HTTP ${res.status}): ${errTxt.slice(0, 120)}`);
      } else {
        const json = await res.json();
        const msg = json?.choices?.[0]?.message?.content || 'OK';
        setTestResult(`✓ Koneksi berhasil! Balasan AI: "${msg.trim()}"`);
      }
    } catch (err) {
      setTestResult(`Gagal terhubung (cek CORS / internet): ${err.message}`);
    } finally {
      setTesting(false);
    }
  };

  const handleCustomUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { dataUrl } = await readCustomChibiFile(file, 280);
      onChange({ ...data, chibiPreset: 'custom', chibiCustomDataUrl: dataUrl });
    } catch (err) {
      alert(err.message);
    } finally {
      e.target.value = '';
    }
  };

  const copyWorker = () => {
    navigator.clipboard?.writeText(WORKER_SCRIPT);
    setCopiedWorker(true);
    setTimeout(() => setCopiedWorker(false), 2000);
  };

  return (
    <div>
      <div className="section-card">
        <h3>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={15} /> Karakter Chibi 3D &amp; AI Concierge
          </span>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={!!data.enableChibi}
              onChange={(e) => set('enableChibi', e.target.checked)}
            />
            Aktifkan
          </label>
        </h3>

        {!data.enableChibi ? (
          <p className="hint">Aktifkan untuk menampilkan karakter Chibi 3D mengambang yang menyambut &amp; menjawab pertanyaan tamu.</p>
        ) : (
          <>
            <p className="hint" style={{ marginBottom: 12 }}>
              Pilih salah satu preset Chibi 3D bawaan (gaya figurine Pixar/Pop-Mart transparan) atau upload karakter Chibi 3D custom wajah pengantin!
            </p>

            <div className="theme-grid" style={{ marginBottom: 12 }}>
              {PRESET_LIST.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`theme-chip ${data.chibiPreset === item.id ? 'active' : ''}`}
                  onClick={() => set('chibiPreset', item.id)}
                  style={{ alignItems: 'center' }}
                >
                  <img
                    src={CHIBI_3D_ASSETS[item.id]}
                    alt={item.name}
                    style={{ width: 52, height: 52, objectFit: 'contain', flexShrink: 0 }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 700 }}>{item.name}</div>
                    <div style={{ fontSize: 10.5, color: 'var(--muted)' }}>{item.desc}</div>
                  </div>
                </button>
              ))}

              <label
                className={`theme-chip ${data.chibiPreset === 'custom' ? 'active' : ''}`}
                style={{ cursor: 'pointer', alignItems: 'center' }}
              >
                {data.chibiCustomDataUrl ? (
                  <img
                    src={data.chibiCustomDataUrl}
                    alt="Custom Chibi"
                    style={{ width: 52, height: 52, objectFit: 'contain', flexShrink: 0 }}
                  />
                ) : (
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 12,
                      background: '#f3ebe4',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--primary)',
                      flexShrink: 0,
                    }}
                  >
                    <Upload size={20} />
                  </div>
                )}
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>Upload Custom Chibi 3D</div>
                  <div style={{ fontSize: 10.5, color: 'var(--muted)' }}>GIF / Animated WebP / PNG</div>
                </div>
                <input
                  type="file"
                  accept="image/gif,image/webp,image/png,image/*"
                  onChange={handleCustomUpload}
                  style={{ display: 'none' }}
                />
              </label>
            </div>

            <div className="field-grid">
              <div className="field">
                <label>Nama Asisten Chibi</label>
                <input
                  type="text"
                  value={data.chibiName || ''}
                  onChange={(e) => set('chibiName', e.target.value)}
                  placeholder="Asisten Hary & Eva"
                />
              </div>
              <div className="field">
                <label>Batas Pertanyaan per Tamu</label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={data.chibiMaxQuestions ?? 10}
                  onChange={(e) => set('chibiMaxQuestions', Math.max(1, Math.min(50, Number(e.target.value) || 10)))}
                  style={{
                    width: '100%',
                    padding: '9px 11px',
                    borderRadius: 9,
                    border: '1px solid var(--border)',
                    fontSize: 13,
                  }}
                />
              </div>
              <div className="field full">
                <label>Balon Sapaan Pembuka</label>
                <textarea
                  rows={2}
                  value={data.chibiGreeting || ''}
                  onChange={(e) => set('chibiGreeting', e.target.value)}
                  placeholder="Hai {nama}! Aku asisten 3D {mempelai}..."
                />
                <p className="hint">Pakai <code>{'{nama}'}</code> (otomatis nama tamu dari <code>?to=</code>) dan <code>{'{mempelai}'}</code>.</p>
              </div>
              <div className="field full">
                <label>Info Tambahan / FAQ (Dibaca oleh Chibi AI)</label>
                <textarea
                  rows={3}
                  value={data.chibiExtraFaq || ''}
                  onChange={(e) => set('chibiExtraFaq', e.target.value)}
                  placeholder="Info parkir, boleh bawa anak, musholla, hotel terdekat, dll."
                />
              </div>
            </div>
          </>
        )}
      </div>

      {data.enableChibi && (
        <div className="section-card">
          <h3>Otak AI (API Key / Proxy / Smart Fallback)</h3>
          <div className="field-grid one-col">
            <div className="field">
              <label>Mode Kecerdasan Chibi</label>
              <select
                value={data.chibiAiMode || 'proxy'}
                onChange={(e) => set('chibiAiMode', e.target.value)}
              >
                <option value="proxy">Proxy Cloudflare Worker (Rekomendasi · API Key 100% Aman!)</option>
                <option value="openai">Custom / OpenAI-Compatible API (Direct — Ganti API Key Manual)</option>
                <option value="gemini">Google Gemini API Key (Direct)</option>
                <option value="fallback">Smart Concierge Lokal (Gratis, Tanpa API)</option>
              </select>
            </div>

            {data.chibiAiMode === 'openai' && (
              <>
                <div className="field">
                  <label>URL Endpoint (Base URL /v1)</label>
                  <input
                    type="url"
                    value={data.chibiOpenAiUrl || ''}
                    onChange={(e) => set('chibiOpenAiUrl', e.target.value)}
                    placeholder="https://nbytes.id/v1"
                  />
                </div>
                <div className="field">
                  <label>API Key (bisa diganti kapan saja)</label>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <input
                      type={showKey ? 'text' : 'password'}
                      value={data.chibiOpenAiKey || ''}
                      onChange={(e) => set('chibiOpenAiKey', e.target.value)}
                      placeholder="Masukkan API Key..."
                      style={{
                        flex: 1,
                        padding: '9px 11px',
                        borderRadius: 9,
                        border: '1px solid var(--border)',
                        fontSize: 13,
                      }}
                    />
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => setShowKey((v) => !v)}
                      title={showKey ? 'Sembunyikan API Key' : 'Lihat API Key'}
                    >
                      {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>
                <div className="field">
                  <label>Nama Model</label>
                  <input
                    type="text"
                    value={data.chibiOpenAiModel || ''}
                    onChange={(e) => set('chibiOpenAiModel', e.target.value)}
                    placeholder="deepseek-v4.1-flash-1017-hemat"
                  />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={testOpenAiConnection}
                    disabled={testing}
                  >
                    <Zap size={13} /> {testing ? 'Mengetes...' : 'Tes Koneksi API'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() =>
                      onChange({
                        ...data,
                        chibiOpenAiUrl: 'https://nbytes.id/v1',
                        chibiOpenAiModel: 'deepseek-v4.1-flash-1017-hemat',
                      })
                    }
                  >
                    Isi Default nbytes.id
                  </button>
                </div>
                {testResult && (
                  <div className="status-banner" style={{ marginBottom: 0 }}>
                    {testResult}
                  </div>
                )}
                <div
                  style={{
                    display: 'flex',
                    gap: 8,
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: '#fff8eb',
                    border: '1px solid #ecd29b',
                    fontSize: 11.5,
                    color: '#6b4c14',
                    lineHeight: 1.5,
                  }}
                >
                  <ShieldAlert size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    <strong>Catatan:</strong> Otomatis memanggil <code>/chat/completions</code>. Jika terjadi kendala sinyal/kuota/CORS, Chibi otomatis jatuh ke <em>Smart Fallback</em> agar tamu tidak pernah melihat error.
                  </span>
                </div>
              </>
            )}

            {data.chibiAiMode === 'gemini' && (
              <>
                <div className="field">
                  <label>Google Gemini API Key</label>
                  <input
                    type="text"
                    value={data.chibiGeminiKey || ''}
                    onChange={(e) => set('chibiGeminiKey', e.target.value)}
                    placeholder="AIzaSy..."
                  />
                </div>
                <div className="field">
                  <label>Model Gemini</label>
                  <select
                    value={data.chibiGeminiModel || 'gemini-2.5-flash'}
                    onChange={(e) => set('chibiGeminiModel', e.target.value)}
                  >
                    <option value="gemini-2.5-flash">gemini-2.5-flash (Cepat &amp; Hemat)</option>
                    <option value="gemini-2.0-flash">gemini-2.0-flash</option>
                  </select>
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: 8,
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: '#fff8eb',
                    border: '1px solid #ecd29b',
                    fontSize: 11.5,
                    color: '#6b4c14',
                    lineHeight: 1.5,
                  }}
                >
                  <ShieldAlert size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    <strong>Tips Keamanan:</strong> Batasi API Key di Google AI Studio pakai <em>HTTP Referrer</em> khusus domain Cloudflare Pages kamu (misal <code>https://hary-eva.pages.dev/*</code>). Kalau offline/limit, Chibi otomatis jatuh ke Smart Fallback!
                  </span>
                </div>
              </>
            )}

            {data.chibiAiMode === 'proxy' && (
              <>
                <div className="field">
                  <label>URL Endpoint Proxy (Cloudflare Worker / Netlify Function)</label>
                  <input
                    type="url"
                    value={data.chibiProxyUrl || ''}
                    onChange={(e) => set('chibiProxyUrl', e.target.value)}
                    placeholder="https://chibi-ai.kamu.workers.dev"
                  />
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={testProxyConnection}
                    disabled={testing}
                  >
                    <Zap size={13} /> {testing ? 'Mengetes...' : 'Tes Koneksi Proxy'}
                  </button>
                  <button type="button" className="btn btn-sm" onClick={copyWorker}>
                    {copiedWorker ? <Check size={13} /> : <Copy size={13} />}
                    {copiedWorker ? 'Skrip Worker Tersalin!' : 'Salin Skrip Cloudflare Worker'}
                  </button>
                </div>
                {testResult && (
                  <div className="status-banner" style={{ marginBottom: 0 }}>
                    {testResult}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
