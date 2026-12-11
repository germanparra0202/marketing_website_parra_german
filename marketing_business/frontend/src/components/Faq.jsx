import React from 'react';
import { ChevronDown } from 'lucide-react';

export default function Faq({ faqs }) {
  return (
    <section id="faq" className="py-20 sm:py-24 border-b border-hairline">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-2.5">
            FAQ
          </p>
          <h2 className="section-heading font-bold text-ink">
            Straight answers before we talk.
          </h2>
        </div>

        <div className="divide-y divide-hairline border-y border-hairline">
          {faqs.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display font-semibold text-base text-ink hover:text-accent transition-colors">
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="faq-chevron w-4 h-4 text-ink-soft shrink-0 transition-transform duration-200"
                />
              </summary>
              <p className="mt-3 text-sm text-ink-muted leading-relaxed max-w-[62ch]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
