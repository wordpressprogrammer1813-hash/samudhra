import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { detectImageFormat } from '@/lib/image-magic';
import { createMediaFromUpload } from '@/lib/media';

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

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

  if (file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json({ error: 'File must be 10 MB or smaller.' }, { status: 413 });
  }

  const headerBytes = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  const detected = detectImageFormat(headerBytes);
  if (!detected) {
    return NextResponse.json(
      { error: 'Unsupported or invalid image file. Upload JPEG, PNG, WebP, AVIF, or GIF.' },
      { status: 415 },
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
