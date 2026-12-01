import { cookies, headers } from 'next/headers';
import { ADMIN_SESSION_COOKIE, verifySessionToken } from '@/lib/admin-session';
import { supabaseAdmin } from '@/lib/supabase-admin';

const SESSION_VERSION_KEY = 'admin_session_version';
const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_LOGIN_FAILURES = 5;
const loginFailures = new Map<string, { count: number; resetAt: number }>();

export async function getSessionVersion(): Promise<number> {
  const { data, error } = await supabaseAdmin()
    .from('settings')
    .select('value')
    .eq('key', SESSION_VERSION_KEY)
    .maybeSingle();

  if (error) {
    console.error('[admin auth] failed to read session version:', error);
    return 1;
  }

  const v = (data?.value as { version?: number } | null)?.version;
  return typeof v === 'number' && Number.isFinite(v) && v >= 1 ? v : 1;
}

export async function bumpSessionVersion(): Promise<void> {
  const current = await getSessionVersion();
  const { error } = await supabaseAdmin()
    .from('settings')
    .upsert({ key: SESSION_VERSION_KEY, value: { version: current + 1 } }, { onConflict: 'key' });
  if (error) {
    console.error('[admin auth] failed to bump session version:', error);
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const secret = process.env.SESSION_SECRET;
  if (!secret) return false;

  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return false;

  const version = await getSessionVersion();
  return verifySessionToken(token, secret, version);
}

/**
 * Defense-in-depth session guard for Server Actions and Route Handlers.
 * Verifies HMAC signature, expiration, and live token version against Supabase.
 */
export async function requireAdminSession(): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    throw new Error('Unauthorized');
  }
}

export async function getClientIp(): Promise<string> {
  const hdrs = await headers();
  const forwarded = hdrs.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return hdrs.get('x-real-ip')?.trim() || 'unknown';
}

export function isLoginRateLimited(ip: string, now = Date.now()): boolean {
  const entry = loginFailures.get(ip);
  if (!entry) return false;
  if (now >= entry.resetAt) {
    loginFailures.delete(ip);
    return false;
  }
  return entry.count >= MAX_LOGIN_FAILURES;
}

export function recordLoginFailure(ip: string, now = Date.now()): void {
  if (loginFailures.size > 1000) {
    for (const [key, val] of loginFailures.entries()) {
      if (now >= val.resetAt) loginFailures.delete(key);
    }
  }

  const current = loginFailures.get(ip);
  if (!current || now >= current.resetAt) {
    loginFailures.set(ip, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
  } else {
    current.count += 1;
  }
}

export function clearLoginFailures(ip: string): void {
  loginFailures.delete(ip);
}
