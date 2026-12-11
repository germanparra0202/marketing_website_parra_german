import React from 'react';
import { ArrowRight, Check, Globe, BarChart3, Megaphone, Code2 } from 'lucide-react';

const CAPABILITY_ROWS = [
  {
    icon: Code2,
    label: 'Web Engineering',
    detail: 'Custom React & FastAPI sites built for speed and conversion',
  },
  {
    icon: Megaphone,
    label: 'Paid Acquisition',
    detail: 'Google Search & Meta Ads tied to real cost-per-lead targets',
  },
  {
    icon: BarChart3,
    label: 'Clear Attribution',
    detail: 'Verified GA4, pixel tracking & live executive reporting',
  },
  {
    icon: Globe,
    label: 'Bilingual Reach',
    detail: 'Native English & Spanish campaigns for Texas & national growth',
  },
];

export default function Hero({ onRequestAudit }) {
  return (
    <section id="top" className="pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-soft border border-accent-border text-accent text-xs font-semibold tracking-wide mb-6">
              <span>Austin, TX</span>
              <span aria-hidden="true">·</span>
              <span>English &amp; Español</span>
            </div>

            <h1 className="hero-heading font-extrabold text-ink mb-6">
              Websites and paid ads engineered to convert.
            </h1>

            <p className="text-base sm:text-lg text-ink-muted max-w-[54ch] mb-8">
              Parra Digital pairs custom web engineering with disciplined Google &amp; Meta
              advertising. No bloated templates, no vanity metrics—just fast sites, verified
              tracking, and predictable lead flow.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-accent hover:bg-accent-dark text-white text-sm font-medium transition-colors"
              >
                <span>View Pricing Tiers</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onRequestAudit}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-surface hover:bg-subtle text-ink border border-hairline text-sm font-medium transition-colors"
              >
                Request a Free Audit
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-accent" />
                Month-to-month flexibility
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-accent" />
                Zero ad-spend markups
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-accent" />
                You own 100% of code &amp; accounts
              </span>
            </div>
          </div>

          {/* Right structured studio overview panel */}
          <div className="lg:col-span-5">
            <div className="bg-surface border border-hairline rounded-2xl p-6 sm:p-7 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-hairline">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
                    Studio Focus
                  </p>
                  <p className="text-sm font-semibold text-ink mt-0.5">
                    End-to-End Digital Growth
                  </p>
                </div>
                <span className="shrink-0 whitespace-nowrap text-xs font-medium text-accent bg-accent-soft px-2.5 py-1 rounded-md border border-accent-border">
                  Q1 / Q2 Availability
                </span>
              </div>

              <ul className="divide-y divide-hairline">
                {CAPABILITY_ROWS.map((row) => {
                  const Icon = row.icon;
                  return (
                    <li key={row.label} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5">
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
                <span>Led directly by German Parra</span>
                <a href="#about" className="font-medium text-accent hover:underline">
                  Founder background →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet pedigree strip */}
        <div className="mt-14 pt-8 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs font-medium uppercase tracking-wider text-ink-soft">
            Engineering &amp; analytics background across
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
