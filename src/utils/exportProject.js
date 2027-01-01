import JSZip from 'jszip';
import { buildInvitationByTemplate } from '../engine/templateRouter';
import { CHIBI_3D_ASSETS } from '../data/chibiAssets';

function slugify(str = '') {
  return String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'undangan-nikah';
}

function dataUrlToUint8Array(dataUrl) {
  const commaIdx = dataUrl.indexOf(',');
  const base64 = dataUrl.slice(commaIdx + 1);
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2500);
}

/**
 * Export ZIP siap drag-and-drop ke Netlify Drop (index.html di root ZIP,
 * folder photos/ berisi foto terkompresi, dan song.mp3 jika ada).
 */
export async function exportNetlifyZip(data) {
  const zip = new JSZip();
  const html = buildInvitationByTemplate(data, { mode: 'zip' });
  zip.file('index.html', html);

  const photosFolder = zip.folder('photos');
  const photos = data.photos || [];
  photos.forEach((p, idx) => {
    if (p.dataUrl && !p.dataUrl.startsWith('data:image/svg+xml')) {
      const name = p.filename || `photo${idx + 1}.webp`;
      photosFolder.file(name, dataUrlToUint8Array(p.dataUrl));
    }
  });

  if (data.musicMode === 'mp3' && data.musicDataUrl && data.musicDataUrl.includes(';base64,')) {
    zip.file(data.musicFileName || 'song.mp3', dataUrlToUint8Array(data.musicDataUrl));
  }

  if (data.enableChibi) {
    const chibiDataUrl =
      data.chibiPreset === 'custom' && data.chibiCustomDataUrl
        ? data.chibiCustomDataUrl
        : CHIBI_3D_ASSETS[data.chibiPreset] || CHIBI_3D_ASSETS.modern;
    if (chibiDataUrl && chibiDataUrl.includes(';base64,')) {
      const ext = chibiDataUrl.startsWith('data:image/gif') ? 'gif' : 'webp';
      zip.file(`chibi.${ext}`, dataUrlToUint8Array(chibiDataUrl));
    }
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  const slug = slugify(`${data.groomName}-${data.brideName}`);
  triggerDownload(blob, `undangan-${slug}.zip`);
}

/**
 * Export 1 file HTML standalone (foto & audio tertanam langsung).
 */
export function exportSingleHtml(data) {
  const html = buildInvitationByTemplate(data, { mode: 'standalone' });
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  triggerDownload(blob, 'index.html');
}

/**
 * Simpan data proyek ke file .json (cocok buat simpan data banyak klien).
 */
export function exportDraftJson(data) {
  const slug = slugify(`${data.groomName}-${data.brideName}`);
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  triggerDownload(blob, `draft-${slug}.json`);
}

export function readDraftJson(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file JSON.'));
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        resolve(parsed);
      } catch {
        reject(new Error('Format file JSON tidak valid.'));
      }
    };
    reader.readAsText(file);
  });
}
