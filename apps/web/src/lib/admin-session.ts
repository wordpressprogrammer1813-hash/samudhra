import { createHmac, timingSafeEqual } from 'node:crypto';

export const ADMIN_SESSION_COOKIE = 'samudhra_admin_session';
export const ADMIN_SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

function sign(payload: string, secret: string): string {
  return createHmac('sha256', secret).update(payload).digest('base64url');
}

/** HMAC-signed, expiring, versioned token so logout/rotation revokes prior tokens. */
export function createSessionToken(secret: string, version = 1): string {
  const exp = Math.floor(Date.now() / 1000) + ADMIN_SESSION_TTL_SECONDS;
  const payload = Buffer.from(JSON.stringify({ exp, v: version })).toString('base64url');
  return `${payload}.${sign(payload, secret)}`;
}

export function verifySessionToken(
  token: string | undefined,
  secret: string,
  expectedVersion?: number,
): boolean {
  if (!token) return false;

  const [payload, sig] = token.split('.');
  if (!payload || !sig) return false;

  const expectedSig = sign(payload, secret);
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }

  try {
    const { exp, v } = JSON.parse(Buffer.from(payload, 'base64url').toString()) as {
      exp: number;
      v?: number;
    };
    if (typeof exp !== 'number' || exp <= Math.floor(Date.now() / 1000)) {
      return false;
    }
    if (expectedVersion !== undefined && v !== expectedVersion) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}
