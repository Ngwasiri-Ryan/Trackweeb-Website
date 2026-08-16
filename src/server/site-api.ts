import { sendContactInquiryEmails, type ContactInquiryInput } from "./email";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "content-type",
};

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: corsHeaders });
}

function isContactInquiry(body: unknown): body is ContactInquiryInput & { type?: string } {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.name === "string" &&
    typeof b.email === "string" &&
    typeof b.origin === "string" &&
    typeof b.destination === "string" &&
    typeof b.details === "string"
  );
}

/** Site-owned API routes under /api/site/* (handled before NestJS proxy). */
export async function handleSiteApiRequest(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  if (!url.pathname.startsWith("/api/site/")) return null;

  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (url.pathname === "/api/site/email" && request.method === "POST") {
    try {
      const body = (await request.json()) as unknown;
      if (!isContactInquiry(body)) {
        return json({ sent: false, error: "Invalid contact inquiry payload" }, 400);
      }

      const result = await sendContactInquiryEmails({
        name: body.name.trim(),
        email: body.email.trim(),
        phone: body.phone?.trim() || undefined,
        company: body.company?.trim() || undefined,
        origin: body.origin.trim(),
        destination: body.destination.trim(),
        details: body.details.trim(),
      });

      return json(result, result.sent ? 200 : 502);
    } catch (err) {
      return json(
        { sent: false, error: err instanceof Error ? err.message : "Bad request" },
        400,
      );
    }
  }

  return json({ error: "Not found" }, 404);
}
