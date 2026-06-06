type FAQItem = {
  question: string;
  answer: string;
};

export function FAQSection({ items, title = "Common questions" }: { items: FAQItem[]; title?: string }) {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm uppercase tracking-[0.2em] text-soft">FAQ</p>
        <h2 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-6xl">{title}</h2>
        <div className="mt-10 divide-y divide-ink/10 rounded-lg border border-ink/[0.08] bg-paper shadow-soft">
          {items.map((item) => (
            <div key={item.question} className="p-6 sm:p-8">
              <h3 className="font-serif text-2xl leading-tight text-ink">{item.question}</h3>
              <p className="mt-4 text-base leading-8 text-slate">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
