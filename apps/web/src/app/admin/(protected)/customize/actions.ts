'use server';

import { revalidatePath } from 'next/cache';
import { requireAdminSession } from '@/lib/admin-auth';
import { supabaseAdmin } from '@/lib/supabase-admin';
import type {
  HeaderButton,
  LayoutSettings,
  LocationGateSettings,
  SiteSettings,
} from '@/lib/settings';

async function patchSetting<T extends object>(key: string, patch: Partial<T>): Promise<void> {
  const db = supabaseAdmin();
  const { data, error: readError } = await db
    .from('settings')
    .select('value')
    .eq('key', key)
    .maybeSingle();
  if (readError) throw readError;

  const current = (data?.value as T) ?? {};
  const { error: writeError } = await db
    .from('settings')
    .update({ value: { ...current, ...patch } })
    .eq('key', key);
  if (writeError) throw writeError;
}

export interface CustomizeDraft {
  logoUrl: string | null;
  tagline: string;
  address: string;
  headerMenuId: string | null;
  headerButtons: [HeaderButton, HeaderButton];
  footerMenuIds: (string | null)[];
  locationGate: LocationGateSettings;
}

export async function saveCustomize(draft: CustomizeDraft): Promise<void> {
  await requireAdminSession();

  await Promise.all([
    patchSetting<SiteSettings>('site', {
      logoUrl: draft.logoUrl,
      tagline: draft.tagline,
      address: draft.address,
    }),
    patchSetting<LayoutSettings>('layout', {
      headerMenuId: draft.headerMenuId,
      headerButtons: draft.headerButtons,
      footerMenuIds: draft.footerMenuIds,
    }),
    patchSetting<LocationGateSettings>('locationGate', {
      enabled: draft.locationGate.enabled ?? true,
      cards: draft.locationGate.cards,
      menuId: draft.locationGate.menuId,
      socialLinks: draft.locationGate.socialLinks,
    }),
  ]);

  revalidatePath('/admin/customize');
  revalidatePath('/', 'layout');
}
