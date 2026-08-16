/** Server-side brand (Resend, logs) — reads process.env at request time. */
function env(...keys: string[]): string | undefined {
  for (const key of keys) {
    const value = process.env[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return undefined;
}

const defaultName = "Trackweeb";

export function serverBrand() {
  const name = env("APP_NAME", "VITE_APP_NAME") ?? defaultName;
  return {
    name,
    supportEmail: env("SUPPORT_EMAIL", "VITE_SUPPORT_EMAIL") ?? `support@${brandHost(name)}`,
    fromEmail: env("RESEND_FROM_EMAIL") ?? `${name} <onboarding@resend.dev>`,
  };
}

function brandHost(name: string) {
  const url = env("VITE_SITE_URL", "SITE_URL");
  if (url) {
    try {
      return new URL(url).host;
    } catch {
      /* fall through */
    }
  }
  return `${name.toLowerCase().replace(/\s+/g, "")}.com`;
}
