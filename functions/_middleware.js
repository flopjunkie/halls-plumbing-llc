// Sends www.hallsplumbingllc.com to hallsplumbingllc.com (one address for Google). 15 Dec 2026.
// Also hides Josh's project notes (.md / .txt files) that live in this folder. 16 Dec 2026.
const PUBLIC_TEXT = new Set(["/robots.txt", "/llms.txt"]);

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "www.hallsplumbingllc.com") {
    url.hostname = "hallsplumbingllc.com";
    return Response.redirect(url.toString(), 301);
  }
  const path = decodeURIComponent(url.pathname).toLowerCase();
  if ((path.endsWith(".md") || path.endsWith(".txt")) && !PUBLIC_TEXT.has(path)) {
    return new Response("Not found", {
      status: 404,
      headers: { "X-Robots-Tag": "noindex" },
    });
  }
  return context.next();
}
