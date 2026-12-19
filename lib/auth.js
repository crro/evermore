export const AUTH_COOKIE_NAME = 'evermore-auth';

function getSecret() {
  return process.env.EVERMORE_SESSION_SECRET || '';
}

export function getConfiguredPassword() {
  return process.env.EVERMORE_PASSWORD || '';
}

export function safeCompare(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') {
    return false;
  }
  if (a.length !== b.length) {
    return false;
  }
  let mismatch = 0;
  for (let i = 0; i < a.length; i += 1) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

function getCrypto() {
  if (typeof globalThis.crypto !== 'undefined' && globalThis.crypto.subtle) {
    return globalThis.crypto;
  }
  return null;
}

function toHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

async function deriveToken(password, secret) {
  const cryptoRef = getCrypto();
  if (!cryptoRef) {
    return null;
  }

  const encoder = new TextEncoder();
  const key = await cryptoRef.subtle.importKey(
    'raw',
    encoder.encode(secret),
    {
      name: 'HMAC',
      hash: 'SHA-256',
    },
    false,
    ['sign']
  );

  const signature = await cryptoRef.subtle.sign('HMAC', key, encoder.encode(password));
  return toHex(signature);
}

export async function createSessionToken() {
  const password = getConfiguredPassword();
  const secret = getSecret();

  if (!password || !secret) {
    return null;
  }

  return deriveToken(password, secret);
}

export async function verifySessionToken(token) {
  if (!token) {
    return false;
  }

  const password = getConfiguredPassword();
  const secret = getSecret();

  if (!password || !secret) {
    return false;
  }

  const expectedToken = await deriveToken(password, secret);

  if (!expectedToken) {
    return false;
  }

  return safeCompare(token, expectedToken);
}

export function hasAuthenticationConfig() {
  return Boolean(getConfiguredPassword() && getSecret());
}
