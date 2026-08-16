export type EmailResult = { sent: boolean; error?: string };

export async function sendContactInquiryEmail(params: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  origin: string;
  destination: string;
  details: string;
}): Promise<EmailResult> {
  try {
    const res = await fetch("/api/site/email", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ type: "contact_inquiry", ...params }),
    });

    const data = (await res.json()) as EmailResult;
    if (!res.ok) {
      return { sent: false, error: data.error ?? `Email API error ${res.status}` };
    }
    return data;
  } catch (err) {
    return { sent: false, error: err instanceof Error ? err.message : "Email request failed" };
  }
}
