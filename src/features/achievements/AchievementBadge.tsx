import { Award } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface AchievementBadgeProps {
  achievement: {
    title: string;
    description?: string;
    icon_url?: string;
  };
}

export function AchievementBadge({ achievement }: AchievementBadgeProps) {
  return (
    <Tooltip>
      <TooltipTrigger>
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <Award className="h-8 w-8 text-primary" />
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p className="font-medium">{achievement.title}</p>
        {achievement.description && (
          <p className="text-xs text-muted-foreground">{achievement.description}</p>
        )}
      </TooltipContent>
    </Tooltip>
  );
}
