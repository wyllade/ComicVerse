import { notFound } from "next/navigation";
import { getPublisher } from "@/lib/sanity";
import Image from "next/image";
import { urlFor } from "@/lib/sanity/image";

export default async function PublisherPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const publisher = await getPublisher(slug);

  if (!publisher) notFound();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-6">
        {publisher.logo && (
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
            <Image
              src={urlFor(publisher.logo).width(80).height(80).url()}
              alt={publisher.name}
              fill
              className="object-contain"
            />
          </div>
        )}
        <div>
          <h1 className="text-4xl font-bold">{publisher.name}</h1>
          {publisher.country && (
            <p className="mt-2 text-muted-foreground">{publisher.country}</p>
          )}
          {publisher.website && (
            <a
              href={publisher.website}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-primary hover:underline"
            >
              Visit Website
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
