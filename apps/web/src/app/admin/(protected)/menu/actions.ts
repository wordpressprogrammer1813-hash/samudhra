'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/admin-auth';
import { uniqueHandle } from '@/lib/menus';
import { sanitizeHref } from '@/lib/safe-url';
import { supabaseAdmin } from '@/lib/supabase-admin';

export interface CreateMenuState {
  error?: string;
}

export async function createMenu(
  _prev: CreateMenuState,
  formData: FormData,
): Promise<CreateMenuState> {
  await requireAdminSession();

  const name = String(formData.get('name') ?? '').trim().slice(0, 120);
  if (!name) return { error: 'Enter a menu name.' };

  const handle = await uniqueHandle(name);
  const { data, error } = await supabaseAdmin()
    .from('menus')
    .insert({ handle, name })
    .select('id')
    .single();

  if (error || !data) return { error: 'Could not create the menu.' };

  revalidatePath('/admin/menu');
  redirect(`/admin/menu/${data.id}`);
}

export async function deleteMenu(menuId: string): Promise<void> {
  await requireAdminSession();
  const { error } = await supabaseAdmin().from('menus').delete().eq('id', menuId);
  if (error) throw new Error('Could not delete menu.');
  revalidatePath('/admin/menu');
  redirect('/admin/menu');
}

export async function renameMenu(menuId: string, name: string): Promise<void> {
  await requireAdminSession();
  const trimmed = name.trim().slice(0, 120);
  if (!trimmed) return;
  const { error } = await supabaseAdmin().from('menus').update({ name: trimmed }).eq('id', menuId);
  if (error) throw new Error('Could not rename menu.');
  revalidatePath(`/admin/menu/${menuId}`);
  revalidatePath('/admin/menu');
}

export async function addMenuItem(input: {
  menuId: string;
  parentId: string | null;
  label: string;
  link: string;
}): Promise<void> {
  await requireAdminSession();

  const label = input.label.trim().slice(0, 120);
  if (!label) return;
  const safeLink = sanitizeHref(input.link, '#');

  const db = supabaseAdmin();
  const { data: siblings } = await db
    .from('menu_items')
    .select('position')
    .eq('menu_id', input.menuId)
    .is('parent_id', input.parentId)
    .order('position', { ascending: false })
    .limit(1);

  const nextPosition = (siblings?.[0]?.position ?? -1) + 1;

  const { error } = await db.from('menu_items').insert({
    menu_id: input.menuId,
    parent_id: input.parentId,
    label,
    link: safeLink,
    position: nextPosition,
  });
  if (error) throw new Error('Could not add menu item.');

  revalidatePath(`/admin/menu/${input.menuId}`);
}

export async function updateMenuItem(input: {
  id: string;
  menuId: string;
  label: string;
  link: string;
}): Promise<void> {
  await requireAdminSession();

  const label = input.label.trim().slice(0, 120);
  if (!label) return;
  const safeLink = sanitizeHref(input.link, '#');

  const { error } = await supabaseAdmin()
    .from('menu_items')
    .update({ label, link: safeLink })
    .eq('id', input.id);
  if (error) throw new Error('Could not update menu item.');

  revalidatePath(`/admin/menu/${input.menuId}`);
}

export async function deleteMenuItem(id: string, menuId: string): Promise<void> {
  await requireAdminSession();
  const { error } = await supabaseAdmin().from('menu_items').delete().eq('id', id);
  if (error) throw new Error('Could not delete menu item.');
  revalidatePath(`/admin/menu/${menuId}`);
}

export async function reorderMenuItems(menuId: string, orderedIds: string[]): Promise<void> {
  await requireAdminSession();
  const db = supabaseAdmin();
  const results = await Promise.all(
    orderedIds.map((id, position) =>
      db.from('menu_items').update({ position }).eq('id', id).eq('menu_id', menuId),
    ),
  );
  const failed = results.find((r) => r.error);
  if (failed?.error) throw new Error('Could not reorder menu items.');
  revalidatePath(`/admin/menu/${menuId}`);
}
