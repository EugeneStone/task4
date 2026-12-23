
const enc = new TextEncoder();

const toHex = (buf) =>
  [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');

function randomKey() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return toHex(bytes);
}

async function sign(key, msg) {
  const k = await crypto.subtle.importKey(
    'raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  return toHex(await crypto.subtle.sign('HMAC', k, enc.encode(msg)));
}

export async function commit(move) {
  const key = randomKey();
  return { move, key, hmac: await sign(key, move) };
}

export function verify(move, key, hmac) {
  return sign(key, move).then(h => h === hmac);
}