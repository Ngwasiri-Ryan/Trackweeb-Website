import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export type BreadcrumbItem = {
  label: string;
  to?: string;
};

export function PageBreadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-border bg-secondary/40">
      <ol className="mx-auto flex max-w-6xl flex-wrap items-center gap-1 px-6 py-3 text-xs text-muted-foreground">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-1">
              {index > 0 && <ChevronRight className="size-3 shrink-0 opacity-50" aria-hidden />}
              {item.to && !isLast ? (
                <Link to={item.to} className="font-medium transition-colors hover:text-accent">
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? "font-semibold text-foreground" : "font-medium"} aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
