import React, { useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';

export default function Navbar({
  brandName = 'Parra Digital',
  copy,
  isDark = false,
  onToggleLang,
  onToggleTheme,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-canvas/90 backdrop-blur-md border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-ink font-display font-bold tracking-tight text-lg shrink-0"
        >
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-sm bg-accent inline-block"
          />
          <span>{brandName}</span>
        </a>

        <nav aria-label={copy.primaryNavLabel} className="hidden md:flex items-center gap-7">
          {copy.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? copy.switchToLightLabel : copy.switchToDarkLabel}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg bg-surface border border-hairline text-ink hover:border-accent hover:text-accent transition-colors"
          >
            {isDark ? (
              <Sun aria-hidden="true" className="w-4 h-4 text-accent" />
            ) : (
              <Moon aria-hidden="true" className="w-4 h-4 text-accent" />
            )}
            <span>{isDark ? copy.lightModeButton : copy.darkModeButton}</span>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label={copy.switchLanguageLabel}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg bg-surface border border-hairline text-ink hover:border-accent hover:text-accent transition-colors"
          >
            <Globe aria-hidden="true" className="w-4 h-4 text-accent" />
            <span lang={copy.switchLanguageTargetLang}>{copy.switchLanguageButton}</span>
          </button>

          <a
            href="#contact"
            className="px-4 py-2 text-sm font-medium rounded-lg bg-ink text-on-ink hover:bg-accent hover:text-on-accent transition-colors"
          >
            {copy.bookCall}
          </a>
        </div>

        <div className="flex md:hidden items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? copy.switchToLightLabel : copy.switchToDarkLabel}
            className="p-2 rounded-lg bg-surface border border-hairline text-ink hover:border-accent hover:text-accent transition-colors"
          >
            {isDark ? (
              <Sun aria-hidden="true" className="w-4 h-4 text-accent" />
            ) : (
              <Moon aria-hidden="true" className="w-4 h-4 text-accent" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label={copy.switchLanguageLabel}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-surface border border-hairline text-ink hover:border-accent hover:text-accent transition-colors"
          >
            <Globe aria-hidden="true" className="w-3.5 h-3.5 text-accent" />
            <span lang={copy.switchLanguageTargetLang}>{copy.switchLanguageButton}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.closeMenu : copy.openMenu}
            className="p-2 rounded-lg text-ink-muted hover:text-ink hover:bg-subtle transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label={copy.mobileNavLabel}
          className="md:hidden border-t border-hairline bg-surface px-5 py-4 space-y-2"
        >
          {copy.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-ink-muted hover:text-ink"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-hairline">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-4 py-2.5 text-sm font-medium rounded-lg bg-ink text-on-ink hover:bg-accent hover:text-on-accent transition-colors"
            >
              {copy.bookCall}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
