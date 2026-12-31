import { useMemo, useState } from 'react';
import { Copy, Send, Check } from 'lucide-react';

const DEFAULT_TEMPLATE = `Kepada Yth.
Bapak/Ibu/Saudara/i {nama}

Tanpa mengurangi rasa hormat, perkenankan kami mengundang Anda untuk menghadiri acara pernikahan kami:
*{mempelai}*

Buka undangan digital di sini:
{link}

Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Terima kasih.`;

export default function WhatsappTab({ data, onChange }) {
  const [guestListRaw, setGuestListRaw] = useState(
    'Bapak Andi & Keluarga\nSiti Rahma\nRaka Pratama & Partner'
  );
  const [template, setTemplate] = useState(DEFAULT_TEMPLATE);
  const [copiedId, setCopiedId] = useState('');

  const baseUrl = (data.publishedUrl || 'https://nama-undangan.pages.dev').replace(/\/$/, '');
  const coupleLabel = `${data.groomName} & ${data.brideName}`;

  const guests = useMemo(() => {
    return guestListRaw
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((name, idx) => {
        const personalLink = `${baseUrl}/?to=${encodeURIComponent(name)}`;
        const message = template
          .replace(/\{nama\}/g, name)
          .replace(/\{mempelai\}/g, coupleLabel)
          .replace(/\{link\}/g, personalLink);
        const waShareUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
        return { id: `${idx}-${name}`, name, personalLink, message, waShareUrl };
      });
  }, [guestListRaw, template, baseUrl, coupleLabel]);

  const copyText = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 1800);
  };

  return (
    <div>
      <div className="section-card">
        <h3>Bulk Generator Link Tamu &amp; WhatsApp</h3>
        <div className="field-grid one-col">
          <div className="field">
            <label>Link Website Undangan (Cloudflare Pages / Domain)</label>
            <input
              type="url"
              value={data.publishedUrl || ''}
              onChange={(e) => onChange({ ...data, publishedUrl: e.target.value })}
              placeholder="https://hary-eva.pages.dev"
            />
          </div>
          <div className="field">
            <label>Daftar Nama Tamu (1 baris = 1 tamu)</label>
            <textarea
              rows={5}
              value={guestListRaw}
              onChange={(e) => setGuestListRaw(e.target.value)}
              placeholder={'Bapak Budi & Keluarga\nNadia Kusuma\n...'}
            />
          </div>
          <div className="field">
            <label>Template Pesan Pengantar WA</label>
            <textarea
              rows={6}
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
            />
            <p className="hint">
              Gunakan variabel <code>{'{nama}'}</code>, <code>{'{mempelai}'}</code>, dan <code>{'{link}'}</code>.
            </p>
          </div>
        </div>

        <div className="wa-list">
          {guests.map((g) => (
            <div key={g.id} className="wa-row">
              <div className="wa-row-info">
                <strong>{g.name}</strong>
                <small>{g.personalLink}</small>
              </div>
              <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => copyText(`link-${g.id}`, g.personalLink)}
                  title="Salin link personal"
                >
                  {copiedId === `link-${g.id}` ? <Check size={13} /> : <Copy size={13} />}
                  Link
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => copyText(`msg-${g.id}`, g.message)}
                  title="Salin seluruh teks WA"
                >
                  {copiedId === `msg-${g.id}` ? <Check size={13} /> : <Copy size={13} />}
                  Teks
                </button>
                <a
                  className="btn btn-primary btn-sm"
                  href={g.waShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none' }}
                >
                  <Send size={13} /> WA
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
