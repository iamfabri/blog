import { getCollection } from "astro:content";

// The folder name inside content/posts is also the language prefix in the address.
export const languages = ["en", "pt-br"] as const;
export type Language = (typeof languages)[number];

export const text = {
  en: {
    locale: "en-US",
    label: "EN",
    title: "Blog",
    intro: "Technology, teaching, travel and life.",
    home: "Home",
    all: "All posts",
    tagged: "Posts tagged",
    article: "Article",
    note: "Note",
    theme: "Light or dark theme",
  },
  "pt-br": {
    locale: "pt-BR",
    label: "PT-BR",
    title: "Blog",
    intro: "Tecnologia, ensino, viagens e vida.",
    home: "Início",
    all: "Todos os textos",
    tagged: "Textos com",
    article: "Artigo",
    note: "Nota",
    theme: "Tema claro ou escuro",
  },
} as const;

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Address of a page in a language. English lives at the root of the blog. */
export function url(language: Language, path = "") {
  return `${base}/${language === "en" ? "" : "pt-br/"}${path}`;
}

export function asset(path: string) {
  return `${base}/${path}`;
}

/** Posts of one language, newest first. */
export async function getPosts(language: Language) {
  const posts = await getCollection("posts", ({ id }) => id.startsWith(`${language}/`));
  return posts
    .map((post) => ({ ...post, slug: post.id.slice(language.length + 1) }))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(date: Date, language: Language) {
  return date.toLocaleDateString(text[language].locale, { dateStyle: "medium", timeZone: "UTC" });
}

export function languageFrom(param: string | undefined): Language {
  return param === "pt-br" ? "pt-br" : "en";
}
