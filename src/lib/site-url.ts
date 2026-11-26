export const DEFAULT_SITE_URL = "https://ayman-home-madaba.example";

export function getSiteUrl(): string {
  const raw = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    DEFAULT_SITE_URL
  ).trim();

  try {
    new URL(raw);
    let normalized = raw;
    while (normalized.endsWith("/")) {
      normalized = normalized.slice(0, -1);
    }
    return normalized;
  } catch {
    return DEFAULT_SITE_URL;
  }
}
