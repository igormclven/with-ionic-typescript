export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://with-ionic-typescript.vercel.app"
).replace(/\/+$/, "");

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
