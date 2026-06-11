"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExplorerCanvas } from "@/components/explorer/ExplorerCanvas";
import { UniverseGraph } from "@/components/explorer/UniverseGraph";

interface ExplorerSectionProps {
  seriesId: string;
  seriesTitle: string;
}

export function ExplorerSection({ seriesId, seriesTitle }: ExplorerSectionProps) {
  const [mode, setMode] = useState<"explorer" | "universe">("explorer");

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">StoryVerse Explorer</h2>
        <Tabs value={mode} onValueChange={(v) => setMode(v as "explorer" | "universe")}>
          <TabsList>
            <TabsTrigger value="explorer">Explore</TabsTrigger>
            <TabsTrigger value="universe">Universe</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <Tabs value={mode}>
        <TabsContent value="explorer">
          <ExplorerCanvas seriesId={seriesId} seriesTitle={seriesTitle} />
        </TabsContent>
        <TabsContent value="universe">
          <UniverseGraph seriesId={seriesId} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
