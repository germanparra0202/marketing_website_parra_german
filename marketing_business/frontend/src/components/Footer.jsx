import React from 'react';

export default function Footer({ profile }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-hairline py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display font-bold text-ink text-sm">
            {profile.brand_name}
          </p>
          <p className="text-xs text-ink-soft mt-1">
            Web Engineering &amp; Performance Marketing · {profile.location}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-muted">
          <a href="#services" className="hover:text-ink">Services</a>
          <a href="#pricing" className="hover:text-ink">Pricing</a>
          <a href="#process" className="hover:text-ink">Process</a>
          <a href="#about" className="hover:text-ink">About</a>
          <a href="#contact" className="hover:text-ink">Contact</a>
        </nav>

        <p className="text-xs text-ink-soft">
          © {year} {profile.brand_name}. Built by {profile.founder_name}.
        </p>
      </div>
    </footer>
  );
}
