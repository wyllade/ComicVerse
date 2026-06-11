"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Heart,
  List,
  Star,
  Award,
  Settings,
  Library,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

const dashboardLinks = [
  { href: "/dashboard", label: "Overview", icon: BookOpen },
  { href: "/dashboard/list", label: "Reading List", icon: List },
  { href: "/dashboard/favorites", label: "Favorites", icon: Heart },
  { href: "/dashboard/collections", label: "Collections", icon: Library },
  { href: "/dashboard/reviews", label: "Reviews", icon: Star },
  { href: "/dashboard/achievements", label: "Achievements", icon: Award },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r bg-muted/30 lg:block">
      <div className="flex h-full flex-col gap-2 p-4">
        {dashboardLinks.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
