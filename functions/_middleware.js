const CANONICAL_HOST = "dead2line.com";

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const isPagesDomain =
    url.hostname === "deadline-db.pages.dev" ||
    url.hostname.endsWith(".deadline-db.pages.dev");

  if (url.hostname !== "www.dead2line.com" && !isPagesDomain) {
    return next();
  }

  url.hostname = CANONICAL_HOST;
  url.protocol = "https:";
  return Response.redirect(url.toString(), 308);
}
