
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const expected = context.env.ACCESS_KEY;

  const cookies = context.request.headers.get("Cookie") || "";
  const authorized = cookies
    .split(";")
    .some(cookie => cookie.trim() === `site_access=${expected}`);

  if (expected && authorized) {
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

 
