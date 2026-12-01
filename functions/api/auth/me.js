import { getCurrentUser, json, readJson } from "../../_shared/auth.js";

export async function onRequestGet({ request, env }) {
  const user = await getCurrentUser(env.DB, request);
  return user
    ? json({ user: { id: user.id, email: user.email, language: user.language } })
    : json({ user: null }, 401);
}

export async function onRequestPatch({ request, env }) {
  const user = await getCurrentUser(env.DB, request);
  if (!user) return json({ error: "Please sign in." }, 401);

  const input = await readJson(request);
  if (input?.language !== "en" && input?.language !== "th") {
    return json({ error: "Language must be en or th." }, 400);
  }

  await env.DB
    .prepare("UPDATE users SET preferred_language = ? WHERE id = ?")
    .bind(input.language, user.id)
    .run();

  return json({
    user: { id: user.id, email: user.email, language: input.language },
  });
}
