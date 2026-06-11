export interface TypesenseSeries {
  id: string;
  title: string;
  slug: string;
  description: string;
  type: string;
  status: string;
  genres: string[];
  tags: string[];
  authors: string[];
  artists: string[];
  publisher: string;
  year: number;
  rating: number;
  popularity: number;
  cover_url?: string;
}

export interface TypesenseCharacter {
  id: string;
  name: string;
  slug: string;
  description: string;
  series: string[];
  affiliation?: string;
  abilities: string[];
  image_url?: string;
}

export interface TypesenseAuthor {
  id: string;
  name: string;
  slug: string;
  bio?: string;
  works: string[];
  image_url?: string;
}

export interface TypesensePublisher {
  id: string;
  name: string;
  slug: string;
  country?: string;
  website?: string;
}

export interface TypesenseUser {
  id: string;
  username: string;
  display_name?: string;
  bio?: string;
}

export type TypesenseDocument =
  | TypesenseSeries
  | TypesenseCharacter
  | TypesenseAuthor
  | TypesensePublisher
  | TypesenseUser;

export interface TypesenseSearchResult<T> {
  hits: {
    document: T;
    text_match: number;
    highlight?: Record<string, string>;
  }[];
  found: number;
  page: number;
  out_of: number;
}

export interface TypesenseSearchParams {
  q: string;
  query_by: string;
  filter_by?: string;
  sort_by?: string;
  facet_by?: string;
  max_facet_values?: number;
  page?: number;
  per_page?: number;
}
