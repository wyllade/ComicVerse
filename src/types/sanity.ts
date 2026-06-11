import type { SeriesType, SeriesStatus, SEOData } from "./common";

export interface SanityImage {
  _type: "image";
  asset: { _ref: string; _type: "reference" };
  hotspot?: { x: number; y: number; width: number; height: number };
}

export interface SanityReference {
  _ref: string;
  _type: "reference";
}

export interface RichText {
  _type: "block";
  children: { _type: "span"; text: string }[];
  markDefs?: { _key: string; _type: string; href?: string }[];
}

export interface Ability {
  _key: string;
  name: string;
  description?: string;
  powerLevel?: number;
}

export interface PowerLevel {
  _key: string;
  name: string;
  description?: string;
  rank: number;
}

export interface SanitySeries {
  _id: string;
  _type: "series";
  title: string;
  slug: { current: string };
  cover?: SanityImage;
  banner?: SanityImage;
  description: RichText[];
  type: SeriesType;
  status: SeriesStatus;
  genres: { _ref: string; _type: "reference" }[];
  tags: { _ref: string; _type: "reference" }[];
  authors: { _ref: string; _type: "reference" }[];
  artists: { _ref: string; _type: "reference" }[];
  publisher?: { _ref: string; _type: "reference" };
  year: number;
  rating: number;
  views: number;
  popularity: number;
  characters: { _ref: string; _type: "reference" }[];
  powerSystems: { _ref: string; _type: "reference" }[];
  arcs: { _ref: string; _type: "reference" }[];
  organizations: { _ref: string; _type: "reference" }[];
  seo?: SEOData;
}

export interface SanityCharacter {
  _id: string;
  _type: "character";
  name: string;
  slug: { current: string };
  image?: SanityImage;
  description: RichText[];
  series: { _ref: string; _type: "reference" }[];
  abilities: Ability[];
  affiliation?: { _ref: string; _type: "reference" };
  powerSystem?: { _ref: string; _type: "reference" };
  age?: number;
  aliases: string[];
  rivals: { _ref: string; _type: "reference" }[];
  allies: { _ref: string; _type: "reference" }[];
}

export interface SanityAuthor {
  _id: string;
  _type: "author";
  name: string;
  slug: { current: string };
  image?: SanityImage;
  bio: RichText[];
  birthDate?: string;
  website?: string;
  works: { _ref: string; _type: "reference" }[];
}

export interface SanityPublisher {
  _id: string;
  _type: "publisher";
  name: string;
  slug: { current: string };
  country?: string;
  website?: string;
  logo?: SanityImage;
}

export interface SanityGenre {
  _id: string;
  _type: "genre";
  name: string;
  slug: { current: string };
  description?: string;
  image?: SanityImage;
}

export interface SanityTag {
  _id: string;
  _type: "tag";
  name: string;
  slug: { current: string };
  category?: string;
}

export interface SanityPowerSystem {
  _id: string;
  _type: "powerSystem";
  name: string;
  slug: { current: string };
  description: RichText[];
  icon?: SanityImage;
  series: { _ref: string; _type: "reference" }[];
  characters: { _ref: string; _type: "reference" }[];
  relatedSystems: { _ref: string; _type: "reference" }[];
  levels: PowerLevel[];
}

export interface SanityArc {
  _id: string;
  _type: "arc";
  title: string;
  slug: { current: string };
  series: { _ref: string; _type: "reference" };
  description: RichText[];
  chapters?: string;
  order: number;
}

export interface SanityOrganization {
  _id: string;
  _type: "organization";
  name: string;
  slug: { current: string };
  series: { _ref: string; _type: "reference" }[];
  description: RichText[];
  members: { _ref: string; _type: "reference" }[];
}

export interface SanitySEOPage {
  _id: string;
  _type: "seoPage";
  title: string;
  slug: { current: string };
  content: RichText[];
  seo?: SEOData;
  relatedSeries: { _ref: string; _type: "reference" }[];
}

export type SanityDocument =
  | SanitySeries
  | SanityCharacter
  | SanityAuthor
  | SanityPublisher
  | SanityGenre
  | SanityTag
  | SanityPowerSystem
  | SanityArc
  | SanityOrganization
  | SanitySEOPage;
