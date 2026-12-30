import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPosts, languageFrom, text, url } from "../../lib/site";

export function getStaticPaths() {
  return [{ params: { lang: undefined } }, { params: { lang: "pt-br" } }];
}

export async function GET(context: APIContext) {
  const language = languageFrom(context.params.lang);
  const posts = await getPosts(language);
  return rss({
    title: `${text[language].title} | Fabri`,
    description: text[language].intro,
    site: new URL(url(language), context.site).href,
    xmlns: { atom: "http://www.w3.org/2005/Atom" },
    customData: `<language>${text[language].locale.toLowerCase()}</language><atom:link href="${new URL(url(language, "rss.xml"), context.site).href}" rel="self" type="application/rss+xml"/>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      categories: post.data.tags,
      link: url(language, `${post.slug}/`),
    })),
  });
}
