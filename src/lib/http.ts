// Request helpers for the API routes: a bad body is the client's mistake (400), never a server crash (500).

/** The parsed JSON body if it is an object, otherwise null. */
export async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body: unknown = await req.json();
    return body && typeof body === "object" && !Array.isArray(body) ? (body as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export const badRequest = (error = "Invalid request body.") => Response.json({ error }, { status: 400 });

export const str = (v: unknown) => (typeof v === "string" ? v : "");
