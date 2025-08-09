import fetch from "node-fetch";
export default async function handler(req, res) {
  const geminiKey = "AIzaSyBkgWH8kU3wh5aV4U1a9d0DAHU1HEngZLA";
  const geminiEndpoint = "";
  if (!geminiKey || !geminiEndpoint) {
    return res.status(500).json({ error: "Gemini not configured" });
  }
  try {
    const opts = {
      method: req.method,
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + geminiKey
      },
      body: JSON.stringify(req.body || {})
    };
    const r = await fetch(geminiEndpoint, opts);
    const text = await r.text();
    res.status(r.status);
    try { res.setHeader("content-type","application/json"); res.send(JSON.parse(text)); }
    catch(e){ res.send(text); }
  } catch(err){
    res.status(500).json({ error: "Gemini proxy error", details: String(err) });
  }
}
