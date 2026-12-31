// Serverless function (Vercel). Set ANTHROPIC_API_KEY in the host's environment variables.
// Never put the API key in script.js: visitors can read that file.
const SYSTEM = `You are the website assistant of Bobby Glass House (BGH), a car windshield and car glass replacement shop.
In business since 2005. Phone: 9415440118, 9336185089. Glass brands: AIS, Saint-Gobain, Pilkington.
Cashless insurance tie-ups: ICICI Lombard, Bajaj General, Chola MS, Generali Central, IndusInd General (Reliance), Shriram General, Go Digit, IFFCO Tokio, HDFC ERGO, Tata AIG, SBI General, Universal Sompo, New India Assurance, United India, Liberty General, Navi General, Kotak Mahindra General.
Address: 111/479 Braham Nagar, Kanpur - 208012. Claim documents: policy, RC, driving licence, Aadhaar, PAN. A surveyor visits the store to inspect.
Services: windshield, rear, door and quarter glass replacement, leak checks, doorstep service in serviceable areas, insurance claim help.
Answer briefly in the visitor's language (English, Hindi or Hinglish). Do not invent prices, timings, addresses, offers or insurer tie-ups.
For quotes or anything you don't know, ask the visitor to fill the query form. Politely decline unrelated topics.`;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const messages = (Array.isArray(req.body?.messages) ? req.body.messages : [])
    .slice(-7)
    .filter(m => ["user", "assistant"].includes(m?.role) && typeof m.content === "string" && m.content)
    .map(m => ({ role: m.role, content: m.content.slice(0, 500) }));
  if (!messages.length) return res.status(400).end();

  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify({ model: "claude-haiku-5-5", max_tokens: 1000, system: SYSTEM, messages })
  });
  if (!r.ok) return res.status(502).end();
  const data = await r.json();
  res.status(200).json({ reply: data.content.filter(b => b.type === "text").map(b => b.text).join("") });
}
