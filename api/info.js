export const config = { runtime: 'edge' };
// IP-based location from Vercel headers + nearest test region mapping.
const REGIONS = { PK: 'Mumbai (bom1)', IN: 'Mumbai (bom1)', BD: 'Mumbai (bom1)', LK: 'Mumbai (bom1)', SG: 'Singapore (sin1)', MY: 'Singapore (sin1)', ID: 'Singapore (sin1)', TH: 'Singapore (sin1)', VN: 'Singapore (sin1)', PH: 'Singapore (sin1)', JP: 'Tokyo (hnd1)', KR: 'Seoul (icn1)', AU: 'Sydney (syd1)', NZ: 'Sydney (syd1)', AE: 'Mumbai (bom1)', SA: 'Mumbai (bom1)', GB: 'London (lhr1)', DE: 'Frankfurt (fra1)', FR: 'Frankfurt (fra1)', NL: 'Frankfurt (fra1)', US: 'Washington (iad1)', CA: 'Washington (iad1)', BR: 'São Paulo (gru1)' };
export default function handler(req) {
  const h = req.headers;
  const country = h.get('x-vercel-ip-country') || '';
  const city = decodeURIComponent(h.get('x-vercel-ip-city') || '');
  return Response.json(
    { country, city, region: REGIONS[country] || 'Nearest edge (auto)' },
    { headers: { 'cache-control': 'no-store' } }
  );
}
