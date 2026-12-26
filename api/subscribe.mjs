// D1 News sign up and unsubscribe. Runs on Vercel and talks to Sender.
// Needs one secret in Vercel: SENDER_TOKEN. Never write the token here: the repository is public.
const API = 'https://api.sender.net/v2/subscribers';
const GROUP = 'eV9yqX'; // Sender group "D1 News"
const HOSTS = ['www.d1propertygroup.com', 'd1propertygroup.com'];

async function sender(path, method, body) {
  return fetch(API + path, {
    method,
    headers: { Authorization: 'Bearer ' + process.env.SENDER_TOKEN, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(8000),
  });
}

async function unsubscribe(email) {
  const r = await sender('/' + encodeURIComponent(email), 'PATCH', { subscriber_status: 'UNSUBSCRIBED', trigger_automation: false });
  return r.ok || r.status === 404 ? 200 : 502; // an unknown address needs nothing
}

async function subscribe(email) {
  const found = await sender('/' + encodeURIComponent(email), 'GET');
  if (found.status === 404) {
    const r = await sender('', 'POST', { email, groups: [GROUP], trigger_automation: false });
    return r.ok ? 200 : 502;
  }
  if (!found.ok) return 502;
  const { data } = await found.json();
  // Someone who left before must write to us: another person could be typing their address.
  if (String(data?.status?.email).toLowerCase() !== 'active') return 409;
  // Adds the group and leaves the contact's other groups alone.
  const r = await sender('/groups/' + GROUP, 'POST', { subscribers: [email], trigger_automation: false });
  return r.ok ? 200 : 502;
}

export default async function handler(req, res) {
  const done = (code) => res.status(code).json({ ok: code === 200 });
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return done(405);
  let host = '';
  try { host = new URL(req.headers.origin).hostname; } catch {}
  if (!HOSTS.includes(host)) return done(403);
  let b = {};
  try { b = req.body || {}; } catch { return done(400); }
  if (b.company) return done(200); // hidden field that only robots fill in
  const email = String(b.email || '').trim().toLowerCase();
  if (email.length > 254 || !/^[^@\s\/]+@[^@\s\/]+\.[^@\s\/]{2,}$/.test(email)) return done(400);
  if (!process.env.SENDER_TOKEN) return done(503);
  try {
    return done(await (b.from === 'unsubscribe' ? unsubscribe(email) : subscribe(email)));
  } catch (err) {
    console.error('sender', err?.name); // no email in the logs
    return done(502);
  }
}
