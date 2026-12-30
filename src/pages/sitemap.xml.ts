import type { APIContext } from "astro";
import { getPosts, languages, url } from "../lib/site";

export async function GET({ site }: APIContext) {
  const paths = await Promise.all(
    languages.map(async (language) => {
      const posts = await getPosts(language);
      const tags = [...new Set(posts.flatMap((post) => post.data.tags))];
      const pages = ["", ...posts.map((post) => `${post.slug}/`), ...tags.map((tag) => `tags/${tag}/`), "contact/", "privacy/"];
      return pages.map((page) => url(language, page));
    }),
  );
  const entries = paths.flat().map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
