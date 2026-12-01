import { getCurrentUser, hashPassword, json, readJson, sessionCookie } from "../../_shared/auth.js";

export async function onRequestPost({ request, env }) {
  const input = await readJson(request);
  const email = typeof input?.email === "string" ? input.email.trim().toLowerCase() : "";
  const password = typeof input?.password === "string" ? input.password : "";
  const confirmPassword = typeof input?.confirmPassword === "string"
    ? input.confirmPassword
    : "";
  if (password !== confirmPassword) {
    return json({ error: "Passwords do not match." }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "Enter a valid email address." }, 400);
  }
  if (password.length < 8 || password.length > 128) {
    return json({ error: "Password must be 8 to 128 characters." }, 400);
  }

  const existing = await env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
  if (existing) return json({ error: "This email is already registered." }, 409);

  const userId = crypto.randomUUID();
  const sessionId = crypto.randomUUID();
  const passwordResult = await hashPassword(password);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO users (id, email, password_hash, password_salt) VALUES (?, ?, ?, ?)",
    ).bind(userId, email, passwordResult.hash, passwordResult.salt),
    env.DB.prepare(
      "INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)",
    ).bind(sessionId, userId, expiresAt),
  ]);

  return json(
    { user: { id: userId, email } },
    201,
    { "set-cookie": sessionCookie(sessionId) },
  );
}
