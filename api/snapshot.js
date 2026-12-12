// Open /api/snapshot to download patients.json (the list to load with the app).
module.exports = async (req, res) => {
  try {
    const r = await fetch(process.env.APPS_SCRIPT_URL, { method: 'POST', body: JSON.stringify({ action: 'sync', since: '' }) });
    const d = await r.json();
    if (!d.patients) return res.status(200).json(d);
    res.setHeader('Content-Disposition', 'attachment; filename=patients.json');
    res.status(200).json({ tabs: d.tabs, patients: d.patients });
  } catch (e) { res.status(200).json({ error: 'Could not read the list: check APPS_SCRIPT_URL' }); }
};
