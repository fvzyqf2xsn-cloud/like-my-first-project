import fs from "node:fs";
import path from "node:path";
import os from "node:os";

export const runtime = "nodejs";

const EMAIL_RE = /\S+@\S+\.\S+/;

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = String(body.email || "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return Response.json({ error: "Invalid email." }, { status: 400 });
  }

  const record = {
    email,
    source: body.source || "unknown",
    meta: body.meta || null,
    at: new Date().toISOString(),
  };

  // Always log — on Vercel this shows up in your project's runtime logs.
  console.log("[subscribe]", JSON.stringify(record));

  // (1) Forward to a destination of your choice if configured. This is the
  //     simplest way to collect emails for real: point EMAILS_WEBHOOK_URL at a
  //     Google Sheet (via Apps Script), Zapier, Make, or any form backend.
  //     No API key needed for the Google Sheets route — see SETUP.md.
  if (process.env.EMAILS_WEBHOOK_URL) {
    try {
      await fetch(process.env.EMAILS_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
    } catch (err) {
      console.error("[subscribe] webhook forward failed:", err?.message);
    }
  }

  // (2) Local development convenience: also append to a file you can open.
  //     (On Vercel the filesystem is read-only except /tmp, so this is a
  //     best-effort write that's ignored if it fails.)
  try {
    const dir =
      process.env.NODE_ENV === "production"
        ? os.tmpdir()
        : path.join(process.cwd(), "data");
    fs.mkdirSync(dir, { recursive: true });
    fs.appendFileSync(path.join(dir, "emails.jsonl"), JSON.stringify(record) + "\n");
  } catch {
    // ignore — the log + webhook above are the durable paths
  }

  return Response.json({ ok: true });
}
