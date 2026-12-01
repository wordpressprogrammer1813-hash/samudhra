'use server';

import { revalidatePath } from 'next/cache';
import { requireAdminSession } from '@/lib/admin-auth';
import { supabaseAdmin } from '@/lib/supabase-admin';

const MAX_CONTENT_BYTES = 512 * 1024;

export async function updateSectionContent(
  sectionId: string,
  pageId: string,
  content: Record<string, unknown>,
): Promise<void> {
  await requireAdminSession();

  if (!sectionId || !pageId || typeof content !== 'object' || content === null || Array.isArray(content)) {
    throw new Error('Invalid section payload.');
  }

  if (Buffer.byteLength(JSON.stringify(content), 'utf8') > MAX_CONTENT_BYTES) {
    throw new Error('Section content exceeds maximum allowed size.');
  }

  const { error } = await supabaseAdmin()
    .from('page_sections')
    .update({ content })
    .eq('id', sectionId);
  if (error) {
    console.error('[pages] updateSectionContent failed:', error);
    throw new Error('Failed to save section changes.');
  }

  revalidatePath(`/admin/pages/${pageId}`);
  revalidatePath('/', 'layout');
}
