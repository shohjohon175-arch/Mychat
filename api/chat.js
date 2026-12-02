module.exports = async (req, res) => {
  const URL = "https://supabase.co";
  const KEY = "sb_publishable_RUN3x6qX3wobdGXXXvl4aA_w0G-ArTh";
  const headers = {
    "apikey": KEY,
    "Authorization": "Bearer " + KEY,
    "Content-Type": "application/json",
    "Prefer": "return=representation"
  };

  try {
    if (req.method === "POST") {
      const body = typeof req.body === "string" ? req.body : JSON.stringify(req.body);
      const r = await fetch(URL, { method: "POST", headers, body });
      const data = await r.text();
      return res.status(r.status).send(data);
    } else {
      const q = req.query.q || "select=*&order=id.asc";
      const r = await fetch(URL + "?" + q, { headers });
      const data = await r.text();
      return res.status(r.status).send(data);
    }
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};
