import Link from "next/link";
import { Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Collection {
  id: string;
  title: string;
  description: string;
}

interface CollectionGridProps {
  collections: Collection[];
}

export function CollectionGrid({ collections }: CollectionGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Link href="/dashboard/collections/new">
        <Card className="flex h-full min-h-[200px] cursor-pointer items-center justify-center border-dashed transition-colors hover:bg-muted/50">
          <CardContent className="flex flex-col items-center gap-2 pt-6">
            <Plus className="h-8 w-8 text-muted-foreground" />
            <p className="font-medium text-muted-foreground">New Collection</p>
          </CardContent>
        </Card>
      </Link>
      {collections?.map((collection) => (
        <Link key={collection.id} href={`/dashboard/collections/${collection.id}`}>
          <Card className="h-full transition-colors hover:bg-muted/50">
            <CardHeader>
              <CardTitle className="text-lg">{collection.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{collection.description}</p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
