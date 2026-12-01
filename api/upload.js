export const config = { runtime: 'edge' };
// Reads and discards the request body, returns byte count. Body capped by client chunks (~256 KB each).
export default async function handler(req) {
  if (req.method !== 'POST') return new Response('POST only', { status: 405 });
  let total = 0;
  const reader = req.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > 25 * 1024 * 1024) { try { await reader.cancel(); } catch {} break; }
  }
  return Response.json({ bytes: total }, { headers: { 'cache-control': 'no-store' } });
}
