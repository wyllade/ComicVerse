import { CollectionGrid } from "@/features/collections/CollectionGrid";

export default function CollectionsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Collections</h1>
        <p className="mt-2 text-muted-foreground">Organize series into custom collections</p>
      </div>
      <CollectionGrid collections={[]} />
    </div>
  );
}
