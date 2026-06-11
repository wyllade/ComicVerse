import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const achievementCategories = [
  { name: "Onboarding", color: "bg-blue-500" },
  { name: "Milestone", color: "bg-green-500" },
  { name: "Engagement", color: "bg-purple-500" },
  { name: "Genre", color: "bg-orange-500" },
  { name: "Social", color: "bg-pink-500" },
  { name: "Explorer", color: "bg-cyan-500" },
];

export default function AchievementsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Achievements</h1>
        <p className="mt-2 text-muted-foreground">Unlock achievements as you explore</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievementCategories.map((cat) => (
          <Card key={cat.name}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <span className={`h-3 w-3 rounded-full ${cat.color}`} />
                {cat.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">No achievements unlocked yet.</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
