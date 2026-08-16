import { Link } from "@tanstack/react-router";
import { KEYWORD_HUB_LINKS } from "@/lib/seo";

export function FooterSeoHub() {
  return (
    <nav
      aria-label="Popular logistics and tracking topics"
      className="relative border-t border-primary-foreground/15"
    >
      <div className="mx-auto max-w-6xl px-6 py-8">
        <h2 className="font-display text-xs font-bold tracking-widest uppercase opacity-70">
          Popular topics
        </h2>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs opacity-80">
          {KEYWORD_HUB_LINKS.map((link) => (
            <li key={link.label}>
              <Link to={link.to} className="transition-colors hover:text-accent">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
