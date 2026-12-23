import { languageFor } from "../src/countries";

// Runs on Cloudflare for ofergrunfeld.com/ only: sends the visitor to the page in their country's language.
// Every language has its own address (/en/, /he/ ...), so links, search results and the language menu never pass here.
// If this function is down, Cloudflare serves dist/index.html, which is the English page.
export const onRequest = ({ request }: { request: Request & { cf?: { country?: string } } }) => {
  const url = new URL(request.url);
  // ?country=DE shows what a visitor from that country gets.
  const country = url.searchParams.get("country") ?? request.cf?.country;
  url.searchParams.delete("country");
  url.pathname = `/${languageFor(country, request.headers.get("Accept-Language"))}/`;
  return new Response(null, {
    status: 302,
    headers: { Location: url.pathname + url.search, "Cache-Control": "no-store" }
  });
};
