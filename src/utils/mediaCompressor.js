/**
 * Mengompres foto di browser menggunakan Canvas -> WebP/JPEG ringan
 * agar undangan cepat dibuka di jaringan seluler 4G.
 */
export function compressImageFile(file, { maxWidth = 1080, quality = 0.8 } = {}) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('File bukan gambar yang valid.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth || height > maxWidth) {
          const ratio = Math.min(maxWidth / width, maxWidth / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        let dataUrl = canvas.toDataURL('image/webp', quality);
        let ext = 'webp';
        if (!dataUrl.startsWith('data:image/webp')) {
          dataUrl = canvas.toDataURL('image/jpeg', quality);
          ext = 'jpg';
        }

        const base64Len = dataUrl.length - (dataUrl.indexOf(',') + 1);
        const compressedBytes = Math.round((base64Len * 3) / 4);

        resolve({
          dataUrl,
          ext,
          originalKB: Math.max(1, Math.round(file.size / 1024)),
          compressedKB: Math.max(1, Math.round(compressedBytes / 1024)),
        });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function readAudioFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file audio.'));
    reader.onload = () => {
      resolve({
        dataUrl: reader.result,
        fileName: 'song.mp3',
        originalName: file.name,
        sizeMB: (file.size / (1024 * 1024)).toFixed(2),
      });
    };
    reader.readAsDataURL(file);
  });
}
