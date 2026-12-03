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

export async function updatePageSeo(
  pageId: string,
  seoTitle: string,
  seoDescription: string,
): Promise<void> {
  await requireAdminSession();

  if (!pageId) throw new Error('Invalid page id.');

  const { error } = await supabaseAdmin()
    .from('pages')
    .update({
      seo_title: seoTitle.trim() || null,
      seo_description: seoDescription.trim() || null,
    })
    .eq('id', pageId);

  if (error) {
    console.error('[pages] updatePageSeo failed:', error);
    throw new Error('Failed to save SEO fields.');
  }

  revalidatePath(`/admin/pages/${pageId}`);
  revalidatePath('/', 'layout');
}
