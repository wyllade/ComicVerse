import { READING_STATUS_LABELS, READING_STATUS_ORDER } from "@/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ReadingListPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Reading List</h1>
        <p className="mt-2 text-muted-foreground">Track your series across different statuses</p>
      </div>
      <Tabs defaultValue="reading">
        <TabsList>
          {READING_STATUS_ORDER.map((status) => (
            <TabsTrigger key={status} value={status}>
              {READING_STATUS_LABELS[status]}
            </TabsTrigger>
          ))}
        </TabsList>
        {READING_STATUS_ORDER.map((status) => (
          <TabsContent key={status} value={status} className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{READING_STATUS_LABELS[status]}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Series with &ldquo;{READING_STATUS_LABELS[status]}&rdquo; status will appear here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
