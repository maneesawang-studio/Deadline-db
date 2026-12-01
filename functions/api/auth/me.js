import { getCurrentUser, json } from "../../_shared/auth.js";

export async function onRequestGet({ request, env }) {
  const user = await getCurrentUser(env.DB, request);
  return user
    ? json({ user: { id: user.id, email: user.email } })
    : json({ user: null }, 401);
}
