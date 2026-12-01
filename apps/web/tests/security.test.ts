import assert from 'node:assert/strict';
import test from 'node:test';
import { hashAdminKey, verifyAdminKey } from '../src/lib/admin-key.ts';
import { createSessionToken, verifySessionToken } from '../src/lib/admin-session.ts';
import { detectImageFormat } from '../src/lib/image-magic.ts';
import { sanitizeHref, sanitizeImageUrl } from '../src/lib/safe-url.ts';

test('session tokens verify with valid secret and reject tampering or revoked versions', () => {
  const secret = 'test-session-secret-32-chars-minimum';
  const tokenV1 = createSessionToken(secret, 1);

  assert.equal(verifySessionToken(tokenV1, secret), true);
  assert.equal(verifySessionToken(tokenV1, secret, 1), true);
  assert.equal(verifySessionToken(tokenV1, secret, 2), false);
  assert.equal(verifySessionToken(tokenV1, 'wrong-secret', 1), false);
  assert.equal(verifySessionToken(`${tokenV1}x`, secret, 1), false);
  assert.equal(verifySessionToken(undefined, secret, 1), false);
});

test('scrypt admin key hashing verifies only matching keys', () => {
  const stored = hashAdminKey('super-secret-passphrase');
  assert.equal(verifyAdminKey('super-secret-passphrase', stored), true);
  assert.equal(verifyAdminKey('wrong-passphrase', stored), false);
  assert.equal(verifyAdminKey('super-secret-passphrase', 'malformed'), false);
});

test('detectImageFormat validates magic bytes and rejects spoofed HTML/SVG', () => {
  const pngHeader = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
  const jpegHeader = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
  const htmlBytes = new TextEncoder().encode('<html><script>alert(1)</script></html>');
  const svgBytes = new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"></svg>');

  assert.deepEqual(detectImageFormat(pngHeader), { mime: 'image/png', ext: 'png' });
  assert.deepEqual(detectImageFormat(jpegHeader), { mime: 'image/jpeg', ext: 'jpg' });
  assert.equal(detectImageFormat(htmlBytes), null);
  assert.equal(detectImageFormat(svgBytes), null);
});

test('URL sanitizers block XSS protocols and CSS url() breakouts', () => {
  assert.equal(sanitizeHref('javascript:alert(1)'), '#');
  assert.equal(sanitizeHref('data:text/html,<script>alert(1)</script>'), '#');
  assert.equal(sanitizeHref('/menu#thali'), '/menu#thali');
  assert.equal(sanitizeHref('https://samudhra.com'), 'https://samudhra.com');

  assert.equal(sanitizeImageUrl("https://cdn.example.com/a.jpg')"), '');
  assert.equal(sanitizeImageUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeImageUrl('https://cdn.example.com/dish.webp'), 'https://cdn.example.com/dish.webp');
});
