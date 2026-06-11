import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { urlFor } from "@/lib/sanity/image";
import { CharacterCard } from "@/components/cards/CharacterCard";
import type { SanityCharacter } from "@/types/sanity";

interface CharacterBioProps {
  character: SanityCharacter;
}

export function CharacterBio({ character }: CharacterBioProps) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-6 md:flex-row">
        <div className="relative h-72 w-72 shrink-0 overflow-hidden rounded-xl">
          {character.image && (
            <Image
              src={urlFor(character.image).width(288).height(288).url()}
              alt={character.name}
              fill
              className="object-cover"
              priority
            />
          )}
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">{character.name}</h1>
          {character.aliases?.length > 0 && (
            <p className="text-muted-foreground">
              Also known as: {character.aliases.join(", ")}
            </p>
          )}
          {character.age && <p>Age: {character.age}</p>}
          <p>{character.description?.[0]?.children?.[0]?.text}</p>
          <div className="flex flex-wrap gap-2">
            {character.series?.map((s: Record<string, unknown>) => (
              <Badge key={s._id as string} variant="secondary">{s.title as string}</Badge>
            ))}
          </div>
        </div>
      </div>

      {character.abilities?.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold">Abilities</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {character.abilities.map((ability) => (
              <div key={ability._key} className="rounded-lg border p-4">
                <h3 className="font-medium">{ability.name}</h3>
                {ability.description && (
                  <p className="mt-1 text-sm text-muted-foreground">{ability.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {character.allies?.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold">Allies</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(character.allies as unknown as SanityCharacter[]).map((ally) => (
              <CharacterCard key={ally._id} character={ally} />
            ))}
          </div>
        </div>
      )}

      {character.rivals?.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold">Rivals</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(character.rivals as unknown as SanityCharacter[]).map((rival) => (
              <CharacterCard key={rival._id} character={rival} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
