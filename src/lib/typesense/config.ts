export const typesenseCollections = {
  series: {
    name: "series",
    fields: [
      { name: "id", type: "string" },
      { name: "title", type: "string" },
      { name: "slug", type: "string" },
      { name: "description", type: "string" },
      { name: "type", type: "string", facet: true },
      { name: "status", type: "string", facet: true },
      { name: "genres", type: "string[]", facet: true },
      { name: "tags", type: "string[]", facet: true },
      { name: "authors", type: "string[]", facet: true },
      { name: "artists", type: "string[]", facet: true },
      { name: "publisher", type: "string", facet: true },
      { name: "year", type: "int32", facet: true },
      { name: "rating", type: "float" },
      { name: "popularity", type: "int32" },
      { name: "cover_url", type: "string", optional: true },
    ],
    default_sorting_field: "popularity",
  },

  characters: {
    name: "characters",
    fields: [
      { name: "id", type: "string" },
      { name: "name", type: "string" },
      { name: "slug", type: "string" },
      { name: "description", type: "string" },
      { name: "series", type: "string[]", facet: true },
      { name: "affiliation", type: "string", facet: true, optional: true },
      { name: "abilities", type: "string[]" },
      { name: "image_url", type: "string", optional: true },
    ],
    default_sorting_field: "name",
  },

  authors: {
    name: "authors",
    fields: [
      { name: "id", type: "string" },
      { name: "name", type: "string" },
      { name: "slug", type: "string" },
      { name: "bio", type: "string", optional: true },
      { name: "works", type: "string[]", facet: true },
      { name: "image_url", type: "string", optional: true },
    ],
    default_sorting_field: "name",
  },

  publishers: {
    name: "publishers",
    fields: [
      { name: "id", type: "string" },
      { name: "name", type: "string" },
      { name: "slug", type: "string" },
      { name: "country", type: "string", facet: true, optional: true },
      { name: "website", type: "string", optional: true },
    ],
  },

  users: {
    name: "users",
    fields: [
      { name: "id", type: "string" },
      { name: "username", type: "string" },
      { name: "display_name", type: "string", optional: true },
      { name: "bio", type: "string", optional: true },
    ],
  },
} as const;

export type TypesenseCollectionName = keyof typeof typesenseCollections;
