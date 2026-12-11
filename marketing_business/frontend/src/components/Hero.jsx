import React from 'react';
import { ArrowRight, Check, Globe, BarChart3, Megaphone, Code2 } from 'lucide-react';

const CAPABILITY_ICONS = {
  web: Code2,
  ads: Megaphone,
  attribution: BarChart3,
  bilingual: Globe,
};

export default function Hero({ copy, onRequestAudit }) {
  return (
    <section id="top" className="pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-soft border border-accent-border text-accent text-xs font-semibold tracking-wide mb-6">
              <span>{copy.locationBadge}</span>
              <span aria-hidden="true">·</span>
              <span>{copy.languageBadge}</span>
            </div>

            <h1 className="hero-heading font-extrabold text-ink mb-6">
              {copy.heading}
            </h1>

            <p className="text-base sm:text-lg text-ink-muted max-w-[54ch] mb-8">
              {copy.lead}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-accent hover:bg-accent-dark text-on-accent text-sm font-medium transition-colors"
              >
                <span>{copy.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onRequestAudit}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-surface hover:bg-subtle text-ink border border-hairline text-sm font-medium transition-colors"
              >
                {copy.secondaryCta}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-soft">
              {copy.guarantees.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-accent" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right structured studio overview panel */}
          <div className="lg:col-span-5">
            <div className="bg-surface border border-hairline rounded-2xl p-6 sm:p-7 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-hairline">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
                    {copy.studioEyebrow}
                  </p>
                  <p className="text-sm font-semibold text-ink mt-0.5">
                    {copy.studioTitle}
                  </p>
                </div>
                <span className="shrink-0 whitespace-nowrap text-xs font-medium text-accent bg-accent-soft px-2.5 py-1 rounded-md border border-accent-border">
                  {copy.availability}
                </span>
              </div>

              <ul className="divide-y divide-hairline">
                {copy.capabilities.map((row) => {
                  const Icon = CAPABILITY_ICONS[row.id] || Code2;
                  return (
                    <li
                      key={row.id}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5"
                    >
                      <div className="p-2 rounded-lg bg-subtle text-accent shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink">{row.label}</p>
                        <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">
                          {row.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 pt-4 border-t border-hairline flex items-center justify-between gap-4 text-xs text-ink-muted">
                <span>{copy.ledBy}</span>
                <a href="#about" className="font-medium text-accent hover:underline">
                  {copy.founderLink}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet pedigree strip */}
        <div className="mt-14 pt-8 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs font-medium uppercase tracking-wider text-ink-soft">
            {copy.pedigreeLabel}
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm font-semibold text-ink-muted">
            <span>Visa</span>
            <span className="text-hairline" aria-hidden="true">/</span>
            <span>IBM</span>
            <span className="text-hairline" aria-hidden="true">/</span>
            <span>University of Notre Dame</span>
            <span className="text-hairline" aria-hidden="true">/</span>
            <span>Ombre</span>
            <span className="text-hairline" aria-hidden="true">/</span>
            <span>Bloomberg Tech Lab</span>
          </div>
        </div>
      </div>
    </section>
  );
}
