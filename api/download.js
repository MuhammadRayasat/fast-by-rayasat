export const config = { runtime: 'edge' };
// Streams random (incompressible, uncacheable) bytes. ?size= bytes, capped at 25 MB per request.
export default function handler(req) {
  const url = new URL(req.url);
  let size = parseInt(url.searchParams.get('size') || '1048576', 10);
  if (!Number.isFinite(size) || size < 1024) size = 1048576;
  size = Math.min(size, 25 * 1024 * 1024);
  const chunk = new Uint8Array(65536);
  let sent = 0;
  const stream = new ReadableStream({
    pull(controller) {
      if (sent >= size) { controller.close(); return; }
      const n = Math.min(chunk.length, size - sent);
      crypto.getRandomValues(chunk.subarray(0, n));
      controller.enqueue(chunk.slice(0, n));
      sent += n;
    },
  });
  return new Response(stream, {
    headers: {
      'content-type': 'application/octet-stream',
      'content-length': String(size),
      'cache-control': 'no-store, no-cache, must-revalidate',
      'content-encoding': 'identity',
    },
  });
}
