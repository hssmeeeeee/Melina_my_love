
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const supplied = url.searchParams.get("key");
  const expected = context.env.ACCESS_KEY;

  if (!expected || supplied !== expected) {
    return new Response("این لینک معتبر نیست 🌸", {
      status: 404,
      headers: {
        "content-type": "text/plain; charset=utf-8"
      }
    });
  }

  return context.next();
}
