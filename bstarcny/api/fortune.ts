// Demo only. Share the existing hosted prototype's draw history across devices.
// Never forward cookies or client authorization headers to the prototype.
const endpoint = "https://bstar-fortune-cny-27.longapple1.chatgpt.site/api/fortune";

function reply(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "private, no-store" }
  });
}

export default {
  async fetch(request: Request) {
    if (request.method !== "POST") return reply({ error: "POST required" }, 405);
    if (!request.headers.get("content-type")?.startsWith("application/json"))
      return reply({ error: "JSON required" }, 415);
    const body = await request.json().catch(() => null);
    const name = typeof body?.name === "string" ? body.name.trim().toUpperCase() : "";
    const action = body?.action;
    if (action !== "verify" && action !== "draw") return reply({ error: "Invalid action" }, 400);
    if (!/^(?:BSTAR00[1-5]|BSTAR202[789]|PLAYER(?!000)[0-9]{3})$/.test(name))
      return reply({ invalid: true }, 403);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        redirect: "error",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ name, action }),
        signal: AbortSignal.timeout(9500)
      });
      if (!response.headers.get("content-type")?.includes("application/json"))
        return reply({ error: "Unexpected response from the prototype" }, 502);
      const data = await response.json();
      if (response.status === 403 && data?.invalid) return reply({ invalid: true }, 403);
      if (!response.ok || data?.account !== name)
        return reply({ error: "Prototype verification unavailable" }, 502);
      return reply({ account: name, record: data.record, existing: data.existing });
    } catch {
      return reply({ error: "Could not connect to the prototype" }, 503);
    }
  }
};
