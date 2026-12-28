import { extractTikTokUrl, scrapeAmPreset } from '../lib/ampreset.js';

export const config = { maxDuration: 60 };



export default async function handler(req, res) {
  const input = String(req.query.url || '').slice(0, 500);
  if (!extractTikTokUrl(input)) {
    res.status(400).json({ error: 'Masukkan link TikTok yang valid.' });
    return;
  }
  try {
    res.status(200).json(await scrapeAmPreset(input, { timeoutMs: 45000 }));
  } catch (err) {
    console.error('[preset]', err);
    res.status(502).json({ error: err?.message || 'Gagal mencari preset.' });
  }
}
