import { getCookie, json, sessionCookie } from "../../_shared/auth.js";

export async function onRequestPost({ request, env }) {
  const token = getCookie(request, "deadline_session");
  if (token) {
    await env.DB.prepare("DELETE FROM sessions WHERE id = ?").bind(token).run();
  }
  return json(
    { loggedOut: true },
    200,
    { "set-cookie": sessionCookie("", 0) },
  );
}
