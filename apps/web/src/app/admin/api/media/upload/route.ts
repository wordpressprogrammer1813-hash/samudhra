import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { detectImageFormat, detectVideoFormat } from '@/lib/image-magic';
import { createMediaFromUpload } from '@/lib/media';

const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB

export async function POST(request: Request) {
  // Defense-in-depth: verify admin session and live token version directly in the route handler
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get('file');

  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: 'Choose a file to upload.' }, { status: 400 });
  }

  const headerBytes = new Uint8Array(await file.slice(0, 16).arrayBuffer());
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
  if (file.size > maxBytes) {
    return NextResponse.json(
      { error: `File must be ${detectedVideo ? '50 MB' : '10 MB'} or smaller.` },
      { status: 413 },
    );
  }

  try {
    const item = await createMediaFromUpload(file, detected);
    revalidatePath('/admin/media');
    return NextResponse.json({ item });
  } catch (error) {
    console.error('[media] upload failed:', error);
    return NextResponse.json({ error: 'Upload failed.' }, { status: 500 });
  }
}
