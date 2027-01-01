import { useEffect, useState } from 'react';
import {
  Sparkles,
  Heart,
  CalendarDays,
  Image as ImageIcon,
  Palette,
  Bot,
  Send,
  Download,
  FileCode2,
  FolderOpen,
  Save,
  RotateCcw,
} from 'lucide-react';
import { DEFAULT_WEDDING_DATA } from './data/defaultData';
import PhonePreview from './components/PhonePreview';
import CoupleTab from './components/tabs/CoupleTab';
import EventsTab from './components/tabs/EventsTab';
import MediaTab from './components/tabs/MediaTab';
import ExtrasTab from './components/tabs/ExtrasTab';
import ChibiTab from './components/tabs/ChibiTab';
import WhatsappTab from './components/tabs/WhatsappTab';
import {
  exportNetlifyZip,
  exportSingleHtml,
  exportDraftJson,
  readDraftJson,
} from './utils/exportProject';

const STORAGE_KEY = 'undangan_nikah_generator_draft_v1';

const TABS = [
  { id: 'couple', label: 'Pasangan & Lokasi', icon: Heart },
  { id: 'events', label: 'Rangkaian Acara', icon: CalendarDays },
  { id: 'media', label: 'Foto & Musik', icon: ImageIcon },
  { id: 'extras', label: 'Tema & Visual', icon: Palette },
  { id: 'chibi', label: 'Chibi 3D AI', icon: Bot },
  { id: 'whatsapp', label: 'Kirim WA Tamu', icon: Send },
];

function loadInitialData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_WEDDING_DATA;
    const parsed = JSON.parse(raw);
    const merged = { ...DEFAULT_WEDDING_DATA, ...parsed };
    // Pastikan templateId valid (book / envelope / nature / minang)
    if (!['book', 'envelope', 'nature', 'minang'].includes(merged.templateId)) {
      merged.templateId = 'book';
    }
    // Jika draft lama belum punya Proxy URL aman, aktifkan Cloudflare Worker Proxy default
    if (!parsed.chibiProxyUrl) {
      merged.chibiAiMode = 'proxy';
      merged.chibiProxyUrl = DEFAULT_WEDDING_DATA.chibiProxyUrl;
    }
    return merged;
  } catch {
    return DEFAULT_WEDDING_DATA;
  }
}

export default function App() {
  const [data, setData] = useState(loadInitialData);
  const [activeTab, setActiveTab] = useState('couple');
  const [exporting, setExporting] = useState(false);
  const [notice, setNotice] = useState('');

  // Auto-save draft ke localStorage (jika file terlalu besar karena MP3/foto, simpan versi teksnya agar tidak error)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      try {
        const lite = { ...data, musicDataUrl: '' };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lite));
      } catch {
        // Quota full; user tetap bisa simpan via Export JSON
      }
    }
  }, [data]);

  const showNotice = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3600);
  };

  const handleExportZip = async () => {
    setExporting(true);
    try {
      await exportNetlifyZip(data);
      showNotice('File ZIP siap! Upload langsung ke Cloudflare Pages atau ekstrak ke repo GitHub.');
    } catch (err) {
      showNotice(err.message || 'Gagal membuat ZIP.');
    } finally {
      setExporting(false);
    }
  };

  const handleImportJson = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const imported = await readDraftJson(file);
      setData({ ...DEFAULT_WEDDING_DATA, ...imported });
      showNotice('Draft JSON berhasil dimuat!');
    } catch (err) {
      showNotice(err.message);
    } finally {
      e.target.value = '';
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset semua data ke contoh awal (Hary & Eva)?')) {
      setData(DEFAULT_WEDDING_DATA);
      localStorage.removeItem(STORAGE_KEY);
      showNotice('Data dikembalikan ke contoh awal.');
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">
            <Sparkles size={18} />
          </div>
          <div>
            <h1>Undangan Nikah Generator</h1>
            <p>Interaktif · Auto-Save Draft · Siap Deploy Cloudflare Pages &amp; GitHub</p>
          </div>
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="btn"
            onClick={() => {
              exportDraftJson(data);
              showNotice('Draft proyek disimpan ke file .json');
            }}
            title="Simpan data proyek ke JSON (cocok untuk arsip klien)"
          >
            <Save size={14} /> Simpan JSON
          </button>

          <label className="btn" style={{ cursor: 'pointer' }} title="Muat file draft JSON">
            <FolderOpen size={14} /> Muat JSON
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleImportJson}
              style={{ display: 'none' }}
            />
          </label>

          <button
            type="button"
            className="btn"
            onClick={() => {
              exportSingleHtml(data);
              showNotice('Berhasil export 1 file index.html standalone.');
            }}
            title="Download 1 file index.html tunggal"
          >
            <FileCode2 size={14} /> 1 File HTML
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={handleExportZip}
            disabled={exporting}
            title="Download paket ZIP (index.html + photos/ + song.mp3 + chibi.webp) siap Cloudflare Pages / GitHub"
          >
            <Download size={14} /> {exporting ? 'Membuat ZIP...' : 'Export ZIP (Cloudflare)'}
          </button>

          <button
            type="button"
            className="btn btn-danger"
            onClick={handleReset}
            title="Reset ke contoh awal"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </header>

      <div className="workspace">
        <div className="editor-panel">
          <nav className="tabs-bar" aria-label="Menu Editor">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={14} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="editor-scroll">
            {notice && <div className="status-banner">{notice}</div>}

            {activeTab === 'couple' && <CoupleTab data={data} onChange={setData} />}
            {activeTab === 'events' && <EventsTab data={data} onChange={setData} />}
            {activeTab === 'media' && <MediaTab data={data} onChange={setData} />}
            {activeTab === 'extras' && <ExtrasTab data={data} onChange={setData} />}
            {activeTab === 'chibi' && <ChibiTab data={data} onChange={setData} />}
            {activeTab === 'whatsapp' && <WhatsappTab data={data} onChange={setData} />}
          </div>
        </div>

        <PhonePreview data={data} />
      </div>
    </div>
  );
}
