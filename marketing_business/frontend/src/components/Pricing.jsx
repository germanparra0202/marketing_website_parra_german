import React from 'react';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';

function formatPrice(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function Pricing({
  tiers,
  oneTimePackages,
  billingCycle,
  onBillingChange,
  onSelectTier,
}) {
  const isQuarterly = billingCycle === 'quarterly';

  return (
    <section
      id="pricing"
      className="py-20 sm:py-24 bg-subtle/60 border-y border-hairline"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header + Billing Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-2.5">
              Pricing Tiers
            </p>
            <h2 className="section-heading font-bold text-ink mb-3">
              Clear monthly tiers—no opaque agency fees.
            </h2>
            <p className="text-base text-ink-muted">
              Choose the pace that matches your business stage. Switch or pause with 30
              days&apos; notice.
            </p>
          </div>

          <div
            role="group"
            aria-label="Billing frequency"
            className="inline-flex items-center p-1 rounded-xl bg-surface border border-hairline self-start md:self-auto"
          >
            <button
              type="button"
              aria-pressed={!isQuarterly}
              onClick={() => onBillingChange('monthly')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                !isQuarterly
                  ? 'bg-ink text-white'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={isQuarterly}
              onClick={() => onBillingChange('quarterly')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                isQuarterly
                  ? 'bg-ink text-white'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <span>Quarterly</span>
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded ${
                  isQuarterly
                    ? 'bg-white/15 text-white'
                    : 'bg-accent-soft text-accent'
                }`}
              >
                Save 15%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Retainer Cards using Subgrid on desktop */}
        <div className="pricing-grid grid grid-cols-1 gap-6">
          {tiers.map((tier) => {
            const activePrice = isQuarterly
              ? tier.quarterly_monthly_price
              : tier.monthly_price;
            const monthlySavings = tier.monthly_price - tier.quarterly_monthly_price;

            return (
              <div
                key={tier.id}
                className={`pricing-card rounded-2xl p-6 sm:p-7 bg-surface border transition-colors ${
                  tier.recommended
                    ? 'border-accent shadow-featured ring-1 ring-accent/15'
                    : 'border-hairline shadow-card'
                }`}
              >
                {/* Row 1: Badge & Title */}
                <div className="pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-block whitespace-nowrap text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                        tier.recommended
                          ? 'bg-accent text-white'
                          : 'bg-subtle text-ink-muted'
                      }`}
                    >
                      {tier.badge}
                    </span>
                    <span className="text-[11px] text-ink-soft font-medium whitespace-nowrap">
                      {tier.turnaround}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-ink">{tier.name}</h3>
                  <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
                    {tier.tagline}
                  </p>
                </div>

                {/* Row 2: Price */}
                <div className="py-5 border-y border-hairline">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold text-ink font-display tabular-nums">
                      {formatPrice(activePrice)}
                    </span>
                    <span className="text-sm text-ink-soft font-medium">/ month</span>
                  </div>
                  <p className="text-xs text-ink-soft mt-1.5 tabular-nums">
                    {isQuarterly
                      ? `Billed quarterly (${formatPrice(activePrice * 3)}/qtr) — save ${formatPrice(monthlySavings)}/mo`
                      : `Month-to-month · or ${formatPrice(tier.quarterly_monthly_price)}/mo billed quarterly`}
                  </p>
                </div>

                {/* Row 3: Spend cap strip */}
                <div className="py-3.5 border-b border-hairline">
                  <p className="text-xs font-medium text-ink">{tier.ad_spend_cap}</p>
                </div>

                {/* Row 4: Features */}
                <ul className="py-5 space-y-3">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-ink-muted leading-snug"
                    >
                      <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Row 5: CTA */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectTier(tier.id, isQuarterly ? 'quarterly' : 'monthly')
                    }
                    className={`w-full py-3 px-4 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors ${
                      tier.recommended
                        ? 'bg-accent hover:bg-accent-dark text-white'
                        : 'bg-ink hover:bg-accent text-white'
                    }`}
                  >
                    <span>{tier.cta_label}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* One-time fixed scope packages */}
        <div className="mt-10 bg-surface border border-hairline rounded-2xl p-6 sm:p-7 shadow-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-5 border-b border-hairline">
            <div>
              <h3 className="text-base font-bold text-ink">
                Need a fixed-scope project instead of a retainer?
              </h3>
              <p className="text-sm text-ink-muted mt-0.5">
                Start with a standalone build or audit—no ongoing commitment required.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {oneTimePackages.map((pkg) => (
              <div
                key={pkg.id}
                className="p-4 rounded-xl bg-canvas border border-hairline flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <h4 className="text-sm font-bold text-ink">{pkg.name}</h4>
                    <span className="text-sm font-bold text-accent tabular-nums">
                      {pkg.price}
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-ink-soft mb-2">
                    Est. delivery: {pkg.timeline}
                  </p>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTier(pkg.id, 'one-time')}
                  className="text-xs font-semibold text-accent hover:text-accent-dark inline-flex items-center gap-1 self-start"
                >
                  <span>Inquire about this package</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-hairline flex items-start sm:items-center gap-2.5 text-xs text-ink-muted">
            <ShieldCheck className="w-4 h-4 text-accent shrink-0 mt-0.5 sm:mt-0" />
            <p>
              <strong>Transparent billing:</strong> Media budgets are paid directly to
              Google or Meta from your own ad account with zero percentage markups.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
