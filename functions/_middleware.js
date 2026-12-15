// Sends www.hallsplumbingllc.com to hallsplumbingllc.com (one address for Google). 15 Dec 2026.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "www.hallsplumbingllc.com") {
    url.hostname = "hallsplumbingllc.com";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
