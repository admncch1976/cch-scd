// Forwards requests to Apps Script. Set APPS_SCRIPT_URL in Vercel.
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  try {
    const body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
    const r = await fetch(process.env.APPS_SCRIPT_URL, { method: 'POST', body });
    res.status(200).json(await r.json());
  } catch (e) {
    res.status(502).json({ error: 'upstream' });
  }
};
