import type { APIRoute } from "astro";
import { buildSearchItems } from "./search-index.json";

export const GET: APIRoute = async () => {
  const items = await buildSearchItems();
  const body = `window.__CLASHTIZI_SEARCH__=${JSON.stringify(items)};`;
  return new Response(body, {
    headers: { "Content-Type": "application/javascript; charset=utf-8" },
  });
};
