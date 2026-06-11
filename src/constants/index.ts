export * from "./genres";
export * from "./readingStatus";
export * from "./series";

export const SITE_CONFIG = {
  name: "ComicVerse",
  tagline: "Discover, track, review, and explore",
  description:
    "Discover, track, review, and explore Manga, Manhwa, Manhua, Webtoons, and Western Comics.",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ogImage: "/images/og.png",
  links: {
    twitter: "https://twitter.com/comicverse",
    github: "https://github.com/comicverse",
  },
};

export const NAV_ITEMS = [
  { label: "Explore", href: "/explore" },
  { label: "Leaderboards", href: "/leaderboards" },
] as const;

export const ITEMS_PER_PAGE = 20;
export const SEARCH_DEBOUNCE_MS = 300;
