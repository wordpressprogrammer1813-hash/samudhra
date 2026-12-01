-- Samudra Supabase Performance Indexes
-- Run this in Samudra's Supabase Dashboard -> SQL Editor.

create index if not exists idx_pages_slug_published
  on public.pages (slug, is_published);

create index if not exists idx_page_sections_page_visible_key
  on public.page_sections (page_id, is_visible, key, position);

create index if not exists idx_menus_handle
  on public.menus (handle);

create index if not exists idx_menu_items_menu_position
  on public.menu_items (menu_id, position);

create index if not exists idx_settings_key
  on public.settings (key);

create index if not exists idx_media_created_at
  on public.media (created_at desc);
