import { notFound } from "next/navigation";
import { getCharacter } from "@/lib/sanity";
import { CharacterBio } from "@/features/characters/CharacterBio";

export default async function CharacterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const character = await getCharacter(slug);

  if (!character) notFound();

  return (
    <div className="container mx-auto px-4 py-8">
      <CharacterBio character={character} />
    </div>
  );
}
