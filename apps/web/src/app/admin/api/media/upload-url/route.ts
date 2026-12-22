import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { detectImageFormat, detectVideoFormat } from '@/lib/image-magic';
import { createSignedMediaUpload } from '@/lib/media';

const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  let body: { fileName?: string; sizeBytes?: number; headerBase64?: string };
  try {
    body = (await request.json()) as {
      fileName?: string;
      sizeBytes?: number;
      headerBase64?: string;
    };
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const fileName = typeof body.fileName === 'string' ? body.fileName : '';
  const sizeBytes = typeof body.sizeBytes === 'number' ? body.sizeBytes : 0;
  const headerBase64 = typeof body.headerBase64 === 'string' ? body.headerBase64 : '';

  if (!fileName || sizeBytes <= 0 || !headerBase64) {
    return NextResponse.json({ error: 'Choose a file to upload.' }, { status: 400 });
  }

  const headerBytes = new Uint8Array(Buffer.from(headerBase64, 'base64').subarray(0, 16));
  const detectedImage = detectImageFormat(headerBytes);
  const detectedVideo = detectedImage ? null : detectVideoFormat(headerBytes);
  const detected = detectedImage ?? detectedVideo;

  if (!detected) {
    return NextResponse.json(
      {
        error:
          'Unsupported or invalid file. Upload JPEG, PNG, WebP, AVIF, GIF, or MP4/WebM/MOV/OGG video.',
      },
      { status: 415 },
    );
  }

  const maxBytes = detectedVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
  if (sizeBytes > maxBytes) {
    return NextResponse.json(
      { error: `File must be ${detectedVideo ? '50 MB' : '10 MB'} or smaller.` },
      { status: 413 },
    );
  }

  try {
    const signed = await createSignedMediaUpload(fileName, detected);
    return NextResponse.json(signed);
  } catch (error) {
    console.error('[media] signed upload URL failed:', error);
    return NextResponse.json({ error: 'Could not start upload.' }, { status: 500 });
  }
}
