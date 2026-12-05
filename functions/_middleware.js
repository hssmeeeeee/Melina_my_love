
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const cookie = context.request.headers.get("Cookie") || "";
  const expected = context.env.ACCESS_KEY;

  const authorized = cookie
    .split(";")
    .some(item => item.trim() === "site_access=" + expected);

  if (authorized) {
    return context.next();
  }

  const supplied = url.searchParams.get("key");

  if (expected && supplied === expected) {
    const response = await context.next();

    const headers = new Headers(response.headers);
    headers.append(
      "Set-Cookie",
      `site_access=${expected}; Path=/; HttpOnly; Secure; SameSite=Lax`
    );

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }

  return new Response("این لینک معتبر نیست 🌸", {
    status: 404,
    headers: {
      "Content-Type": "text/plain; charset=utf-8"
    }
  });
}
