// Vercel serverless function: a tiny, private bridge between the app and Google Sheets.
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const url = process.env.APPS_SCRIPT_URL;
  const pin = process.env.APP_PIN;

  if (!url) return res.status(500).json({ ok: false, error: 'APPS_SCRIPT_URL is not set in Vercel → Settings → Environment Variables' });
  if (pin && String(req.headers['x-app-pin'] || '') !== String(pin)) return res.status(401).json({ ok: false, error: 'wrong code' });
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'POST only' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  body = body || {};

  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body),
      redirect: 'follow'
    });
    const text = await r.text();
    let data;
    try { data = JSON.parse(text); }
    catch (e) {
      return res.status(502).json({ ok: false, error: 'Google sent back something unexpected. Check the Apps Script is deployed as a Web app with access "Anyone".', detail: text.slice(0, 200) });
    }
    return res.status(200).json(data);
  } catch (e) {
    return res.status(502).json({ ok: false, error: 'Could not reach Google: ' + e.message });
  }
};
