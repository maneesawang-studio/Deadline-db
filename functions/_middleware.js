const CANONICAL_HOST = "dead2line.com";
const ALIAS_HOSTS = new Set(["www.dead2line.com", "deadline-db.pages.dev"]);

export async function onRequest({ request, next }) {
  const url = new URL(request.url);

  if (!ALIAS_HOSTS.has(url.hostname)) {
    return next();
  }

  url.hostname = CANONICAL_HOST;
  url.protocol = "https:";
  return Response.redirect(url.toString(), 308);
}
