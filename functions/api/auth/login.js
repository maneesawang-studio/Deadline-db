import { getCookie, hashPassword, json, readJson, sessionCookie } from "../../_shared/auth.js";

export async function onRequestPost({ request, env }) {
  const input = await readJson(request);
  const email = typeof input?.email === "string" ? input.email.trim().toLowerCase() : "";
  const password = typeof input?.password === "string" ? input.password : "";
  if (!email || !password) return json({ error: "Email and password are required." }, 400);

  const user = await env.DB
    .prepare("SELECT id, email, password_hash, password_salt FROM users WHERE email = ?")
    .bind(email)
    .first();
  if (!user) return json({ error: "Email or password is incorrect." }, 401);

  const candidate = await hashPassword(password, user.password_salt);
  if (candidate.hash !== user.password_hash) {
    return json({ error: "Email or password is incorrect." }, 401);
  }

  const oldToken = getCookie(request, "deadline_session");
  if (oldToken) {
    await env.DB.prepare("DELETE FROM sessions WHERE id = ?").bind(oldToken).run();
  }

  const sessionId = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
  await env.DB.prepare(
    "INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)",
  ).bind(sessionId, user.id, expiresAt).run();

  return json(
    { user: { id: user.id, email: user.email } },
    200,
    { "set-cookie": sessionCookie(sessionId) },
  );
}
