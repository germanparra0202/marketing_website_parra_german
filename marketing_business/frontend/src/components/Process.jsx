import React from 'react';

export default function Process({ steps }) {
  return (
    <section id="process" className="py-20 sm:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-2.5">
            How We Work
          </p>
          <h2 className="section-heading font-bold text-ink mb-3">
            A calm, structured path from audit to measurable growth.
          </h2>
          <p className="text-base text-ink-muted">
            Most campaigns waste budget because tracking and landing pages are treated as
            an afterthought. We fix the foundation first.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item) => (
            <li
              key={item.step}
              className="bg-surface border border-hairline rounded-2xl p-6 shadow-card"
            >
              <span className="inline-block font-display text-xs font-bold tracking-wider text-accent bg-accent-soft px-2.5 py-1 rounded-md mb-4 tabular-nums">
                Step {item.step}
              </span>
              <h3 className="text-base font-bold text-ink mb-2">{item.title}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
