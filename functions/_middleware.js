const CANONICAL_HOST = "deadline-db.pages.dev";

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const isDeploymentDomain = url.hostname.endsWith(".deadline-db.pages.dev");

  if (!isDeploymentDomain) {
    return next();
  }

  if (url.pathname === "/service-worker.js") {
    return next();
  }

  url.hostname = CANONICAL_HOST;
  url.protocol = "https:";
  const status = request.method === "GET" || request.method === "HEAD" ? 301 : 308;
  return Response.redirect(url.toString(), status);
}
