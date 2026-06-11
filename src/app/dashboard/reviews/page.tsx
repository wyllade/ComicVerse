import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReviewsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Your Reviews</h1>
        <p className="mt-2 text-muted-foreground">Manage all your reviews in one place</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>My Reviews</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            You haven&apos;t written any reviews yet.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
