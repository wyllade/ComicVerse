import { createClient } from "@sanity/client";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

type SanityDoc = {
  _type: string;
  [key: string]: unknown;
};

async function createDocument(doc: SanityDoc) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result = await client.create(doc as any);
  console.log(`Created ${doc._type}: ${doc.title || doc.name} (${result._id})`);
  return result;
}

async function seed() {
  console.log("Seeding Sanity...");

  // Genres
  const genreNames = [
    "Action", "Adventure", "Comedy", "Drama", "Fantasy", "Horror",
    "Mystery", "Romance", "Sci-Fi", "Thriller", "Murim", "Martial Arts",
    "Isekai", "Regression", "Reincarnation", "System", "Dungeon",
    "Academy", "Supernatural", "Psychological", "Historical",
  ];

  const genres = await Promise.all(
    genreNames.map((name) =>
      createDocument({
        _type: "genre",
        name,
        slug: { _type: "slug", current: name.toLowerCase().replace(/\s+/g, "-") },
        description: `${name} genre`,
      }),
    ),
  );

  const genreMap = Object.fromEntries(genres.map((g) => [g.name, g._id]));

  // Tags
  const tagNames = [
    { name: "Power Fantasy", category: "thematic" },
    { name: "Weak to Strong", category: "trope" },
    { name: "Leveling Up", category: "narrative" },
    { name: "Harem", category: "trope" },
    { name: "Anti-Hero", category: "trope" },
    { name: "Time Travel", category: "narrative" },
    { name: "Parallel World", category: "setting" },
    { name: "Gods & Monsters", category: "thematic" },
    { name: "Politics", category: "thematic" },
    { name: "War", category: "thematic" },
  ];

  const tags = await Promise.all(
    tagNames.map((t) =>
      createDocument({
        _type: "tag",
        name: t.name,
        slug: { _type: "slug", current: t.name.toLowerCase().replace(/\s+/g, "-") },
        category: t.category,
      }),
    ),
  );

  const tagMap = Object.fromEntries(tags.map((t) => [t.name, t._id]));

  // Power Systems
  const powerSystemData = [
    {
      name: "Mana",
      levels: [
        { _key: "e", name: "E-Rank", rank: 1 },
        { _key: "d", name: "D-Rank", rank: 2 },
        { _key: "c", name: "C-Rank", rank: 3 },
        { _key: "b", name: "B-Rank", rank: 4 },
        { _key: "a", name: "A-Rank", rank: 5 },
        { _key: "s", name: "S-Rank", rank: 6 },
        { _key: "national", name: "National Level", rank: 7 },
      ],
    },
    {
      name: "Qi",
      levels: [
        { _key: "1", name: "Qi Refining", rank: 1 },
        { _key: "2", name: "Foundation", rank: 2 },
        { _key: "3", name: "Core Formation", rank: 3 },
        { _key: "4", name: "Nascent Soul", rank: 4 },
        { _key: "5", name: "Transcendence", rank: 5 },
      ],
    },
  ];

  const powerSystems = await Promise.all(
    powerSystemData.map((ps) =>
      createDocument({
        _type: "powerSystem",
        name: ps.name,
        slug: { _type: "slug", current: ps.name.toLowerCase() },
        description: `The ${ps.name} power system.`,
        levels: ps.levels,
      }),
    ),
  );

  const psMap = Object.fromEntries(powerSystems.map((ps) => [ps.name, ps._id]));

  // Publishers
  const publisher = await createDocument({
    _type: "publisher",
    name: "Webtoon Originals",
    slug: { _type: "slug", current: "webtoon-originals" },
    country: "South Korea",
    website: "https://webtoon.com",
  });

  // Authors
  const author = await createDocument({
    _type: "author",
    name: "Chugong",
    slug: { _type: "slug", current: "chugong" },
    works: [] as string[],
  });

  // Characters
  const characterData = [
    {
      name: "Sung Jinwoo",
      aliases: ["Shadow Monarch", "The Weakest Hunter"],
      age: 24,
      abilities: [
        { _key: "shadow", name: "Shadow Extraction", description: "Extract shadows from defeated enemies", powerLevel: 9 },
        { _key: "monarch", name: "Monarch's Domain", description: "Domain where shadows grow stronger", powerLevel: 10 },
        { _key: "stealth", name: "Stealth", description: "Become invisible", powerLevel: 7 },
      ],
    },
    {
      name: "Cha Hae-In",
      aliases: ["The Huntress"],
      age: 26,
      abilities: [
        { _key: "mana", name: "Mana Detection", description: "Can sense mana particles", powerLevel: 8 },
      ],
    },
  ];

  const characters = await Promise.all(
    characterData.map((c) =>
      createDocument({
        _type: "character",
        name: c.name,
        slug: { _type: "slug", current: c.name.toLowerCase().replace(/\s+/g, "-") },
        aliases: c.aliases,
        age: c.age,
        abilities: c.abilities,
        powerSystem: { _type: "reference", _ref: psMap["Mana"] },
      }),
    ),
  );

  const charMap = Object.fromEntries(characters.map((c) => [c.name, c._id]));

  // Series
  const soloLeveling = await createDocument({
    _type: "series",
    title: "Solo Leveling",
    slug: { _type: "slug", current: "solo-leveling" },
    type: "manhwa",
    status: "completed",
    year: 2018,
    rating: 4.7,
    views: 25000000,
    popularity: 9800,
    genres: [
      { _type: "reference", _ref: genreMap["Action"] },
      { _type: "reference", _ref: genreMap["Fantasy"] },
      { _type: "reference", _ref: genreMap["Dungeon"] },
      { _type: "reference", _ref: genreMap["System"] },
    ],
    tags: [
      { _type: "reference", _ref: tagMap["Power Fantasy"] },
      { _type: "reference", _ref: tagMap["Weak to Strong"] },
      { _type: "reference", _ref: tagMap["Leveling Up"] },
    ],
    authors: [{ _type: "reference", _ref: author._id }],
    publisher: { _type: "reference", _ref: publisher._id },
    characters: Object.values(charMap).map((id) => ({ _type: "reference", _ref: id })),
    powerSystems: [{ _type: "reference", _ref: psMap["Mana"] }],
    seo: {
      metaTitle: "Solo Leveling - ComicVerse",
      metaDescription: "Read about Solo Leveling, the story of Sung Jinwoo, the Shadow Monarch.",
      keywords: ["solo leveling", "sung jinwoo", "shadow monarch", "manhwa"],
    },
  });

  // Add the series to character works
  await client
    .patch(author._id)
    .setIfMissing({ works: [] })
    .append("works", [{ _type: "reference", _ref: soloLeveling._id }])
    .commit();

  console.log("\nSeed complete!");
  console.log(`Created: ${genres.length} genres, ${tags.length} tags, ${powerSystems.length} power systems`);
  console.log(`Created: ${characters.length} characters, 1 author, 1 publisher, 1 series`);
}

seed().catch(console.error);
