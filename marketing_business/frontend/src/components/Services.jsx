import React from 'react';
import {
  Megaphone,
  Code2,
  BarChart3,
  Globe,
  Workflow,
  SearchCheck,
  ArrowUpRight,
} from 'lucide-react';

const ICON_MAP = {
  'paid-ads': Megaphone,
  websites: Code2,
  analytics: BarChart3,
  bilingual: Globe,
  automation: Workflow,
  'local-seo': SearchCheck,
};

export default function Services({ services, onSelectService }) {
  return (
    <section id="services" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-2.5">
            Services
          </p>
          <h2 className="section-heading font-bold text-ink mb-4">
            Practical marketing systems built on clean engineering.
          </h2>
          <p className="text-base text-ink-muted max-w-[58ch]">
            Every service is scoped around measurable outcomes—faster landing pages,
            cleaner conversion tracking, and campaigns you can actually evaluate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = ICON_MAP[service.id] || Code2;
            return (
              <article
                key={service.id}
                className="bg-surface border border-hairline rounded-2xl p-6 flex flex-col justify-between shadow-card hover:border-ink/25 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="p-2.5 rounded-lg bg-subtle text-accent">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
                      {service.eyebrow}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-ink mb-2.5">{service.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed mb-5">
                    {service.summary}
                  </p>

                  <ul className="space-y-2 border-t border-hairline pt-4 mb-6">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="text-xs text-ink-muted flex items-start gap-2 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-accent/70 mt-1.5 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-dark self-start transition-colors"
                >
                  <span>Discuss {service.eyebrow.toLowerCase()}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
