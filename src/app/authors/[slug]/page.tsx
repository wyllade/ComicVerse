import { notFound } from "next/navigation";
import { getAuthor } from "@/lib/sanity";
import Image from "next/image";
import { urlFor } from "@/lib/sanity/image";

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = await getAuthor(slug);

  if (!author) notFound();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex gap-8">
        {author.image && (
          <div className="relative h-64 w-64 shrink-0 overflow-hidden rounded-xl">
            <Image
              src={urlFor(author.image).width(256).height(256).url()}
              alt={author.name}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div>
          <h1 className="text-4xl font-bold">{author.name}</h1>
          {author.bio && <p className="mt-4 text-muted-foreground">{author.bio}</p>}
          {author.website && (
            <a
              href={author.website}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-primary hover:underline"
            >
              Website
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
