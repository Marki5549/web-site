// security.txt (RFC 9116). Expires рахується від дати збірки: щоразу, коли сайт перезбирають, строк оновлюється.
// Якщо сайт не перезбирали довше за півроку, поле застаріє — тому перезбирайте хоча б раз на кілька місяців.
import type { APIRoute } from "astro";
import { SITE_URL, SECURITY_EMAIL } from "../../config";
import { href } from "../../i18n/ui";

export const GET: APIRoute = () => {
  const expires = new Date(Date.now() + 180 * 24 * 3600 * 1000).toISOString().replace(/\.\d+Z$/, "Z");
  const body = [
    `Contact: mailto:${SECURITY_EMAIL}`,
    `Expires: ${expires}`,
    "Preferred-Languages: uk, en",
    `Canonical: ${new URL("/.well-known/security.txt", SITE_URL).href}`,
    `Policy: ${new URL(href("en", "responsible-disclosure"), SITE_URL).href}`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
