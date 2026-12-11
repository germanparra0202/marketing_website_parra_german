import React from 'react';

export default function Footer({ profile, copy }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-hairline py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display font-bold text-ink text-sm">
            {profile.brand_name}
          </p>
          <p className="text-xs text-ink-soft mt-1">
            {copy.tagline} · {profile.location}
          </p>
        </div>

        <nav
          aria-label={copy.navLabel}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-muted"
        >
          {copy.links.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-ink-soft">
          © {year} {profile.brand_name}. {copy.builtBy(profile.founder_name)}
        </p>
      </div>
    </footer>
  );
}
