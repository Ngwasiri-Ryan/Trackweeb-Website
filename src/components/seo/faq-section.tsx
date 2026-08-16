import type { FaqItem } from "@/lib/seo";

export function FaqSection({
  title = "Frequently asked questions",
  subtitle,
  faqs,
}: {
  title?: string;
  subtitle?: string;
  faqs: FaqItem[];
}) {
  return (
    <section className="border-t border-border bg-secondary/30" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 id="faq-heading" className="font-display text-2xl font-bold sm:text-3xl">
          {title}
        </h2>
        {subtitle && <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{subtitle}</p>}
        <dl className="mt-8 grid gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.question} className="surface-card rounded-lg p-5">
              <dt className="font-display text-base font-bold">{faq.question}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
