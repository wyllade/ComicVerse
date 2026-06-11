import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FavoritesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Favorites</h1>
        <p className="mt-2 text-muted-foreground">Your favorite series, all in one place</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Favorites</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Start favoriting series to see them here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
