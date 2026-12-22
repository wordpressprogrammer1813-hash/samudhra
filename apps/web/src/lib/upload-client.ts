import type { MediaItem } from '@/lib/media';

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

/**
 * Uploads directly to Supabase Storage via a server-validated signed URL.
 * Bypasses Next.js / Vercel 4.5 MB request body limits while preserving
 * magic-byte validation and real XHR upload progress.
 */
export async function uploadFileWithProgress(
  file: File,
  onProgress: (percent: number) => void,
): Promise<MediaItem> {
  const headerSlice = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  const urlRes = await fetch('/admin/api/media/upload-url', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fileName: file.name,
      sizeBytes: file.size,
      headerBase64: bytesToBase64(headerSlice),
    }),
  });

  const urlText = await urlRes.text();
  let urlBody: {
    signedUrl?: string;
    path?: string;
    contentType?: string;
    error?: string;
  } = {};
  try {
    urlBody = JSON.parse(urlText);
  } catch {
    // non-JSON response (e.g. 404 HTML or proxy error)
  }
  if (!urlRes.ok || !urlBody.signedUrl || !urlBody.path || !urlBody.contentType) {
    throw new Error(urlBody.error ?? `Could not start upload (HTTP ${urlRes.status}).`);
  }

  await new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('PUT', urlBody.signedUrl!);
    xhr.setRequestHeader('Content-Type', urlBody.contentType!);

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve();
      } else {
        reject(new Error(`Storage upload failed (${xhr.status}).`));
      }
    };

    xhr.onerror = () => reject(new Error('Upload failed.'));
    xhr.send(file);
  });

  const completeRes = await fetch('/admin/api/media/complete', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      path: urlBody.path,
      title: file.name,
      contentType: urlBody.contentType,
      sizeBytes: file.size,
    }),
  });

  const completeBody = (await completeRes.json().catch(() => ({}))) as {
    item?: MediaItem;
    error?: string;
  };
  if (!completeRes.ok || !completeBody.item) {
    throw new Error(completeBody.error ?? 'Failed to save media record.');
  }

  return completeBody.item;
}
