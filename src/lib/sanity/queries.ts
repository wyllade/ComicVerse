import { client } from "./client";

const seriesFields = `
  _id,
  _type,
  title,
  slug,
  cover,
  banner,
  description,
  type,
  status,
  genres[]->{_id, name, slug},
  tags[]->{_id, name, slug},
  authors[]->{_id, name, slug, image},
  artists[]->{_id, name, slug, image},
  publisher->{_id, name, slug},
  year,
  rating,
  views,
  popularity,
  characters[]->{_id, name, slug, image},
  powerSystems[]->{_id, name, slug},
  arcs[]->{_id, title, slug, order},
  organizations[]->{_id, name, slug},
  seo
`;

export const seriesQuery = `*[_type == "series" && slug.current == $slug][0] { ${seriesFields} }`;

export const seriesListQuery = `*[_type == "series"] | order(popularity desc) { ${seriesFields} }`;

export const seriesByTypeQuery = `*[_type == "series" && type == $type] | order(popularity desc) { ${seriesFields} }`;

export const seriesByGenreQuery = `*[_type == "series" && references($genreId)] | order(popularity desc) { ${seriesFields} }`;

export const trendingQuery = `*[_type == "series"] | order(popularity desc) [0...20] { ${seriesFields} }`;

export const highestRatedQuery = `*[_type == "series"] | order(rating desc) [0...20] { ${seriesFields} }`;

export const newestQuery = `*[_type == "series"] | order(year desc) [0...20] { ${seriesFields} }`;

const characterFields = `
  _id,
  _type,
  name,
  slug,
  image,
  description,
  series[]->{_id, title, slug},
  abilities,
  affiliation->{_id, name, slug},
  powerSystem->{_id, name, slug},
  age,
  aliases,
  rivals[]->{_id, name, slug, image},
  allies[]->{_id, name, slug, image}
`;

export const characterQuery = `*[_type == "character" && slug.current == $slug][0] { ${characterFields} }`;

export const charactersBySeriesQuery = `*[_type == "character" && references($seriesId)] { ${characterFields} }`;

const authorFields = `
  _id,
  _type,
  name,
  slug,
  image,
  bio,
  birthDate,
  website,
  works[]->{_id, title, slug, cover, type}
`;

export const authorQuery = `*[_type == "author" && slug.current == $slug][0] { ${authorFields} }`;

const publisherFields = `
  _id,
  _type,
  name,
  slug,
  country,
  website,
  logo
`;

export const publisherQuery = `*[_type == "publisher" && slug.current == $slug][0] { ${publisherFields} }`;

export const publishersListQuery = `*[_type == "publisher"] | order(name asc) { ${publisherFields} }`;

const powerSystemFields = `
  _id,
  _type,
  name,
  slug,
  description,
  icon,
  series[]->{_id, title, slug, cover},
  characters[]->{_id, name, slug, image},
  relatedSystems[]->{_id, name, slug},
  levels
`;

export const powerSystemQuery = `*[_type == "powerSystem" && slug.current == $slug][0] { ${powerSystemFields} }`;

export const searchSeriesQuery = `*[_type == "series" && title match $q] | order(popularity desc) [0...20] { ${seriesFields} }`;

export const searchCharactersQuery = `*[_type == "character" && name match $q] | order(name asc) [0...20] { ${characterFields} }`;

export async function getSeries(slug: string) {
  return client.fetch(seriesQuery, { slug });
}

export async function getTrending() {
  return client.fetch(trendingQuery);
}

export async function getHighestRated() {
  return client.fetch(highestRatedQuery);
}

export async function getNewest() {
  return client.fetch(newestQuery);
}

export async function getCharacter(slug: string) {
  return client.fetch(characterQuery, { slug });
}

export async function getAuthor(slug: string) {
  return client.fetch(authorQuery, { slug });
}

export async function getPublisher(slug: string) {
  return client.fetch(publisherQuery, { slug });
}

export async function getPowerSystem(slug: string) {
  return client.fetch(powerSystemQuery, { slug });
}
