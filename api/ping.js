export const config = { runtime: 'edge' };
export default function handler() {
  return new Response('ok', {
    headers: {
      'content-type': 'text/plain',
      'cache-control': 'no-store, no-cache, must-revalidate',
    },
  });
}
