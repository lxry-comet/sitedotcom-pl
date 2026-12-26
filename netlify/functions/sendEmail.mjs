import nodemailer from "nodemailer";

const LIMITS = { name: 100, email: 200, topic: 150, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

// usuwa nowe linie (ochrona nagłówków maila przed wstrzykiwaniem)
const oneLine = (s) => String(s ?? "").replace(/[\r\n]+/g, " ").trim();

// ---------- Kanał 1: zapis do Supabase (najpewniejszy, nic nie ginie) ----------
async function saveToDb(d) {
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) return "skipped";

  const headers = {
    "Content-Type": "application/json",
    apikey: SUPABASE_SERVICE_ROLE_KEY,
    Prefer: "return=minimal",
  };
  // stare klucze (JWT) wymagają Authorization, nowe sb_secret_... nie
  if (!SUPABASE_SERVICE_ROLE_KEY.startsWith("sb_")) {
    headers.Authorization = `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`;
  }

  const res = await fetch(`${SUPABASE_URL}/rest/v1/contact_submissions`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      name: d.name,
      email: d.email,
      topic: d.topic || null,
      message: d.message,
      consent: true,
    }),
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  return "ok";
}

// ---------- Kanał 2: e-mail przez Gmail SMTP ----------
async function sendMail(d) {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return "skipped";

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: 465,
    secure: true,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    // twarde limity czasu, żeby funkcja nigdy nie "wisiała"
    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: 6000,
  });

  await transporter.sendMail({
    from: `"Formularz SiteDotCom" <${SMTP_USER}>`,
    to: SMTP_USER,
    replyTo: d.email,
    subject: `Nowa wiadomość: ${d.topic || "bez tematu"} (${d.name})`,
    text:
      `Imię: ${d.name}\nE-mail: ${d.email}\nTemat: ${d.topic || "-"}\n` +
      `Zgoda na kontakt: TAK\n\n${d.message}`,
  });
  return "ok";
}

// ---------- Kanał 3: powiadomienie w Telegramie (zawsze z pełną treścią) ----------
async function notifyTelegram(d, status) {
  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return "skipped";

  const warn =
    status.email === "failed" || status.db === "failed" ? "⚠️ UWAGA: problem z zapisem/mailem!\n" : "";
  const text =
    `${warn}📩 Nowa wiadomość ze strony\n\n` +
    `Imię: ${d.name}\nE-mail: ${d.email}\nTemat: ${d.topic || "-"}\n\n${d.message}\n\n` +
    `[mail: ${status.email} | baza: ${status.db}]`;

  const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: text.slice(0, 4000) }),
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`Telegram ${res.status}: ${await res.text()}`);
  return "ok";
}

const label = (r) => (r.status === "fulfilled" ? r.value : "failed");

export default async (req) => {
  if (req.method !== "POST") return json({ ok: false, error: "method_not_allowed" }, 405);

  // ----- parsowanie i walidacja -----
  let body;
  try {
    const raw = await req.text();
    if (raw.length > 20000) return json({ ok: false, error: "too_large" }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "bad_json" }, 400);
  }

  // honeypot: bot wypełnił ukryte pole, udajemy sukces i nic nie robimy
  if (body.website) return json({ ok: true });

  const d = {
    name: oneLine(body.name).slice(0, LIMITS.name),
    email: oneLine(body.email).slice(0, LIMITS.email),
    topic: oneLine(body.topic).slice(0, LIMITS.topic),
    message: String(body.message ?? "").trim().slice(0, LIMITS.message),
  };

  if (!d.name || !d.message || !EMAIL_RE.test(d.email)) {
    return json({ ok: false, error: "invalid_data" }, 400);
  }
  if (body.consent !== true) {
    return json({ ok: false, error: "consent_required" }, 400);
  }

  // ----- baza i mail równolegle -----
  const [dbRes, mailRes] = await Promise.allSettled([saveToDb(d), sendMail(d)]);
  const status = { db: label(dbRes), email: label(mailRes) };

  if (dbRes.status === "rejected") console.error("DB error:", dbRes.reason);
  if (mailRes.status === "rejected") console.error("Mail error:", mailRes.reason);

  // ----- Telegram na końcu, z informacją co się udało -----
  const tgRes = await Promise.allSettled([notifyTelegram(d, status)]);
  status.telegram = label(tgRes[0]);
  if (tgRes[0].status === "rejected") console.error("Telegram error:", tgRes[0].reason);

  const anyOk = Object.values(status).includes("ok");

  if (!anyOk) {
    // ostatnia deska ratunku: treść zostaje w logach Netlify (Logs → Functions)
    console.error("ALL CHANNELS FAILED. Submission:", JSON.stringify(d));
    return json({ ok: false, error: "delivery_failed" }, 502);
  }

  return json({ ok: true });
};