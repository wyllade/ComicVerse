import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/lib/sanity/image";
import type { SanityCharacter } from "@/types/sanity";

interface CharacterCardProps {
  character: SanityCharacter;
}

export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <Link
      href={`/characters/${character.slug.current}`}
      className="group flex items-center gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50"
    >
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
        {character.image && (
          <Image
            src={urlFor(character.image).width(64).height(64).url()}
            alt={character.name}
            fill
            className="object-cover"
          />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-medium group-hover:text-primary">{character.name}</h3>
        {character.series?.length > 0 && (
          <p className="text-sm text-muted-foreground">
            {character.series.map((s: Record<string, unknown>) => (s as { title: string }).title).join(", ")}
          </p>
        )}
      </div>
    </Link>
  );
}
