/**
 * Utility functions for robust image URL handling, conversion of cloud links,
 * and client-side image file processing.
 */

export function normalizeImageUrl(input: string): { url: string; warning?: string } {
  if (!input) return { url: '' };

  let trimmed = input.trim();

  // Remove surrounding quotes if user copied them
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    trimmed = trimmed.slice(1, -1).trim();
  }

  // Check if user accidentally pasted a local file path
  if (/^[a-zA-Z]:\\|^file:\/\/|^\/Users\/|^\/home\//i.test(trimmed)) {
    return {
      url: trimmed,
      warning: 'ที่อยู่รูปภาพนี้เป็นไฟล์ในเครื่องคอมพิวเตอร์ของคุณ กรุณาใช้ปุ่ม "เลือกไฟล์จากเครื่อง" เพื่ออัปโหลดโดยตรง'
    };
  }

  // Data URLs and blob URLs
  if (trimmed.startsWith('data:image/') || trimmed.startsWith('blob:')) {
    return { url: trimmed };
  }

  // Google Drive conversion
  // Matches: https://drive.google.com/file/d/FILE_ID/view...
  // Matches: https://drive.google.com/open?id=FILE_ID
  // Matches: https://drive.google.com/uc?id=FILE_ID
  const gDriveMatch = trimmed.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^&]*&)*id=)([a-zA-Z0-9_-]+)/i);
  if (gDriveMatch && gDriveMatch[1]) {
    const fileId = gDriveMatch[1];
    // Google Drive direct thumbnail CDN provides reliable public rendering without HTML page redirect
    return {
      url: `https://drive.google.com/thumbnail?id=${fileId}&sz=w2000`,
      warning: undefined
    };
  }

  // Google User Content / Google Photos direct links
  const lh3Match = trimmed.match(/lh[0-9]+\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]+)/i);
  if (lh3Match && lh3Match[1]) {
    return {
      url: `https://drive.google.com/thumbnail?id=${lh3Match[1]}&sz=w2000`
    };
  }

  // Dropbox conversion (replace dl=0 with raw=1)
  if (trimmed.includes('dropbox.com')) {
    let dropboxUrl = trimmed;
    if (dropboxUrl.includes('?dl=0')) {
      dropboxUrl = dropboxUrl.replace('?dl=0', '?raw=1');
    } else if (dropboxUrl.includes('&dl=0')) {
      dropboxUrl = dropboxUrl.replace('&dl=0', '&raw=1');
    } else if (!dropboxUrl.includes('raw=1')) {
      dropboxUrl += (dropboxUrl.includes('?') ? '&' : '?') + 'raw=1';
    }
    return { url: dropboxUrl };
  }

  // Imgur page to direct image
  const imgurMatch = trimmed.match(/https?:\/\/(?:www\.)?imgur\.com\/([a-zA-Z0-9]+)$/i);
  if (imgurMatch && imgurMatch[1] && !imgurMatch[1].includes('.')) {
    return { url: `https://i.imgur.com/${imgurMatch[1]}.jpg` };
  }

  return { url: trimmed };
}

/**
 * Format bytes into human readable string
 */
export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

/**
 * Read image file from user device and extract dimensions and base64 data URL
 */
export function readImageFile(file: File): Promise<{
  dataUrl: string;
  dimensions: string;
  sizeStr: string;
  filename: string;
}> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      return reject(new Error('กรุณาเลือกไฟล์ที่เป็นรูปภาพเท่านั้น (เช่น JPG, PNG, WebP)'));
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      const img = new Image();
      img.onload = () => {
        const dimensions = `${img.naturalWidth} x ${img.naturalHeight}`;
        const sizeStr = formatBytes(file.size);
        resolve({
          dataUrl,
          dimensions,
          sizeStr,
          filename: file.name
        });
      };
      img.onerror = () => {
        resolve({
          dataUrl,
          dimensions: '1920 x 1080',
          sizeStr: formatBytes(file.size),
          filename: file.name
        });
      };
      img.src = dataUrl;
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}
