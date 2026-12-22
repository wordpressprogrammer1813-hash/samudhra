import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { registerUploadedMedia } from '@/lib/media';

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  let body: { path?: string; title?: string; contentType?: string; sizeBytes?: number };
  try {
    body = (await request.json()) as {
      path?: string;
      title?: string;
      contentType?: string;
      sizeBytes?: number;
    };
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const path = typeof body.path === 'string' ? body.path : '';
  const title = typeof body.title === 'string' ? body.title : '';
  const contentType = typeof body.contentType === 'string' ? body.contentType : '';
  const sizeBytes = typeof body.sizeBytes === 'number' ? body.sizeBytes : 0;

  if (!path || !title || !contentType || sizeBytes <= 0) {
    return NextResponse.json({ error: 'Missing upload metadata.' }, { status: 400 });
  }

  try {
    const item = await registerUploadedMedia({ path, title, contentType, sizeBytes });
    revalidatePath('/admin/media');
    return NextResponse.json({ item });
  } catch (error) {
    console.error('[media] register upload failed:', error);
    return NextResponse.json({ error: 'Failed to save media record.' }, { status: 500 });
  }
}
