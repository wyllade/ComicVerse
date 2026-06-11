import Typesense from "typesense";

const host = process.env.NEXT_PUBLIC_TYPESENSE_HOST!;
const apiKey = process.env.TYPESENSE_API_KEY!;
const port = Number(process.env.TYPESENSE_PORT || "443");
const protocol = (process.env.TYPESENSE_PROTOCOL || "https") as "http" | "https";

export const searchClient = new Typesense.Client({
  nodes: [{ host, port, protocol }],
  apiKey,
  connectionTimeoutSeconds: 2,
});

export function createSearchClient() {
  return searchClient;
}
