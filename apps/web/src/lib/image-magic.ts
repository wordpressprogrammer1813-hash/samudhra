export interface DetectedImageFormat {
  mime: 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp' | 'image/avif';
  ext: 'jpg' | 'png' | 'gif' | 'webp' | 'avif';
}

export interface DetectedVideoFormat {
  mime: 'video/mp4' | 'video/webm' | 'video/ogg' | 'video/quicktime';
  ext: 'mp4' | 'webm' | 'ogv' | 'mov';
}

export type DetectedMediaFormat = DetectedImageFormat | DetectedVideoFormat;

function matchesAscii(bytes: Uint8Array, offset: number, ascii: string): boolean {
  if (bytes.length < offset + ascii.length) return false;
  for (let i = 0; i < ascii.length; i += 1) {
    if (bytes[offset + i] !== ascii.charCodeAt(i)) return false;
  }
  return true;
}

/**
 * Inspects file magic bytes (first 12+ bytes) instead of trusting the
 * client-supplied `Content-Type` header or filename extension.
 */
export function detectImageFormat(bytes: Uint8Array): DetectedImageFormat | null {
  if (bytes.length < 12) return null;

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { mime: 'image/jpeg', ext: 'jpg' };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return { mime: 'image/png', ext: 'png' };
  }

  // GIF87a / GIF89a
  if (matchesAscii(bytes, 0, 'GIF87a') || matchesAscii(bytes, 0, 'GIF89a')) {
    return { mime: 'image/gif', ext: 'gif' };
  }

  // WebP: RIFF....WEBP
  if (matchesAscii(bytes, 0, 'RIFF') && matchesAscii(bytes, 8, 'WEBP')) {
    return { mime: 'image/webp', ext: 'webp' };
  }

  // AVIF / ISOBMFF: ....ftypavif / ....ftypavis
  if (
    matchesAscii(bytes, 4, 'ftyp') &&
    (matchesAscii(bytes, 8, 'avif') || matchesAscii(bytes, 8, 'avis'))
  ) {
    return { mime: 'image/avif', ext: 'avif' };
  }

  return null;
}

/**
 * Inspects file magic bytes for supported HTML5 video containers (MP4, WebM, Ogg, MOV).
 */
export function detectVideoFormat(bytes: Uint8Array): DetectedVideoFormat | null {
  if (bytes.length < 12) return null;

  // WebM / Matroska: 1A 45 DF A3
  if (bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3) {
    return { mime: 'video/webm', ext: 'webm' };
  }

  // Ogg: OggS
  if (matchesAscii(bytes, 0, 'OggS')) {
    return { mime: 'video/ogg', ext: 'ogv' };
  }

  // QuickTime MOV / ISO Base Media MP4: ....ftyp<brand>
  if (matchesAscii(bytes, 4, 'ftyp')) {
    if (matchesAscii(bytes, 8, 'qt  ')) {
      return { mime: 'video/quicktime', ext: 'mov' };
    }
    if (
      matchesAscii(bytes, 8, 'isom') ||
      matchesAscii(bytes, 8, 'iso2') ||
      matchesAscii(bytes, 8, 'mp41') ||
      matchesAscii(bytes, 8, 'mp42') ||
      matchesAscii(bytes, 8, 'avc1') ||
      matchesAscii(bytes, 8, 'M4V ') ||
      matchesAscii(bytes, 8, 'MSNV') ||
      matchesAscii(bytes, 8, 'dash')
    ) {
      return { mime: 'video/mp4', ext: 'mp4' };
    }
  }

  // Classic QuickTime atoms without ftyp (moov, wide, mdat, free)
  if (
    matchesAscii(bytes, 4, 'moov') ||
    matchesAscii(bytes, 4, 'wide') ||
    matchesAscii(bytes, 4, 'mdat')
  ) {
    return { mime: 'video/quicktime', ext: 'mov' };
  }

  return null;
}
