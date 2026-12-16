

export async function onRequest({ request, env }) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8"
  };

  if (request.method === "GET") {
    const { results } = await env.DB.prepare(`
      SELECT q.id, q.text, q.created_at,
        a.answer, a.created_at AS answered_at
      FROM questions q
      LEFT JOIN answers a ON a.question_id = q.id
      ORDER BY q.id DESC
    `).all();

    return Response.json(results, { headers });
  }

  if (request.method === "POST") {
    const data = await request.json();

    if (data.action === "ask") {
      const text = String(data.text || "").trim();
      if (!text || text.length > 1000) {
        return Response.json({ error: "متن نامعتبر است" }, { status: 400, headers });
      }

      await env.DB.prepare(
        "INSERT INTO questions (text) VALUES (?)"
      ).bind(text).run();

      return Response.json({ success: true }, { headers });
    }

    if (data.action === "answer") {
      const answer = String(data.answer || "").trim();
      const id = Number(data.question_id);

      if (!answer || answer.length > 2000 || !Number.isInteger(id)) {
        return Response.json({ error: "پاسخ نامعتبر است" }, { status: 400, headers });
      }

      await env.DB.prepare(
        "INSERT INTO answers (question_id, answer) VALUES (?, ?)"
      ).bind(id, answer).run();

      return Response.json({ success: true }, { headers });
    }
  }

  return Response.json({ error: "درخواست نامعتبر" }, { status: 405, headers });
}
