import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

interface SectionProps {
  title: string;
  href?: string;
  children: ReactNode;
}

export function Section({ title, href, children }: SectionProps) {
  return (
    <section className="container mx-auto px-4">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">{title}</h2>
        {href && (
          <Link
            href={href}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            View All <ChevronRight className="h-4 w-4" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
