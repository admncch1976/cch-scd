// Passes requests on to Apps Script. Set APPS_SCRIPT_URL in Vercel.
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!process.env.APPS_SCRIPT_URL) return res.status(200).json({ error: 'APPS_SCRIPT_URL is not set in Vercel' });
  try {
    const body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
    const r = await fetch(process.env.APPS_SCRIPT_URL, { method: 'POST', body });
    const text = await r.text();
    try { res.status(200).json(JSON.parse(text)); }
    catch (e) { res.status(200).json({ error: 'Apps Script sent no data: set Web app access to Anyone and deploy the latest version' }); }
  } catch (e) { res.status(200).json({ error: 'upstream' }); }
};
