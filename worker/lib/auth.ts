/** Constant-time string comparison, so token checks don't leak length/prefix. */
export function constantTimeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const x = enc.encode(a);
  const y = enc.encode(b);
  // Compare a fixed-length digest of both inputs so length differences don't short-circuit.
  let diff = x.length ^ y.length;
  const len = Math.max(x.length, y.length);
  for (let i = 0; i < len; i++) {
    diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  }
  return diff === 0;
}

export function readBearer(header: string | null | undefined): string {
  if (!header) return '';
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  return match ? match[1].trim() : '';
}

export function isAdmin(request: Request, adminToken: string | undefined): boolean {
  if (!adminToken || adminToken.length < 16) return false;
  const provided = readBearer(request.headers.get('Authorization'));
  if (!provided) return false;
  return constantTimeEqual(provided, adminToken);
}

/** CORS for the app (Capacitor/Cordova/file:// or a separate origin). */
export function corsHeaders(request: Request, allowedOrigins: string | undefined): Record<string, string> {
  const origin = request.headers.get('Origin') ?? '';
  const list = (allowedOrigins ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  const isAllowed =
    origin === '' ||
    list.includes('*') ||
    list.includes(origin) ||
    // Native app shells send null / file:// / capacitor:// origins.
    origin === 'null' ||
    /^capacitor:\/\//.test(origin) ||
    /^ionic:\/\//.test(origin);

  if (!isAllowed) return {};

  return {
    'Access-Control-Allow-Origin': origin || '*',
    'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}
