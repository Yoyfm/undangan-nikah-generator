import { useMemo, useState } from 'react';
import { RotateCcw, ExternalLink, Smartphone, User } from 'lucide-react';
import { buildInvitationByTemplate } from '../engine/templateRouter';

export default function PhonePreview({ data }) {
  const [reloadKey, setReloadKey] = useState(0);
  const [previewGuest, setPreviewGuest] = useState('Bapak Andi & Keluarga');

  const htmlDoc = useMemo(
    () => buildInvitationByTemplate(data, { mode: 'preview', previewGuest }),
    [data, previewGuest]
  );

  const openInNewTab = () => {
    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank', 'noopener');
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };

  return (
    <div className="preview-panel">
      <div className="preview-toolbar">
        <div className="preview-title">
          <Smartphone size={16} />
          <span>Live Preview HP</span>
        </div>
        <div className="preview-controls">
          <div className="guest-input-wrap" title="Simulasi nama tamu (?to=...)">
            <User size={13} />
            <input
              type="text"
              value={previewGuest}
              onChange={(e) => setPreviewGuest(e.target.value)}
              placeholder="Nama tamu..."
            />
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setReloadKey((k) => k + 1)}
            title="Ulang animasi buku dari awal"
          >
            <RotateCcw size={15} />
            <span>Ulang</span>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={openInNewTab}
            title="Buka preview penuh di tab baru"
          >
            <ExternalLink size={15} />
            <span>Tab Baru</span>
          </button>
        </div>
      </div>

      <div className="phone-stage">
        <div className="phone-bezel">
          <div className="phone-notch" />
          <iframe
            key={`${data.templateId || 'book'}-${reloadKey}`}
            title="Preview Undangan Nikah"
            className="phone-iframe"
            srcDoc={htmlDoc}
            sandbox="allow-scripts allow-same-origin allow-popups allow-downloads allow-forms"
          />
        </div>
      </div>
    </div>
  );
}
