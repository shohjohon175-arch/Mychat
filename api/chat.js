export default async function handler(req, res) {
  const BASE = "https://googleapis.com";
  const rawUrl = req.url || "";
  const idx = rawUrl.indexOf("path=");
  const path = idx !== -1 ? decodeURIComponent(rawUrl.slice(idx + 5)) : "";
  const url = BASE + path;

  try {
    const options = {
      method: req.method,
      headers: { "Content-Type": "application/json" }
    };
    if (req.method === "POST" && req.body) {
      options.body = typeof req.body === "string" ? req.body : JSON.stringify(req.body);
    }
    const response = await fetch(url, options);
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
