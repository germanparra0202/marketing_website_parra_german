import React from 'react';
import { MapPin, Languages, Briefcase, GraduationCap, Quote } from 'lucide-react';

const CREDENTIAL_ICONS = [Briefcase, GraduationCap, Briefcase, Languages];

export default function AboutFounder({ profile }) {
  return (
    <section id="about" className="py-20 sm:py-24 bg-subtle/40 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Founder card column */}
          <div className="lg:col-span-5">
            <div className="bg-surface border border-hairline rounded-2xl p-6 shadow-card">
              <div className="flex items-center gap-4 pb-5 mb-5 border-b border-hairline">
                <img
                  src={profile.headshot_url}
                  alt={profile.founder_name}
                  width={72}
                  height={72}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border border-hairline shrink-0 block"
                />
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-ink">{profile.founder_name}</h3>
                  <p className="text-xs font-medium text-accent mt-0.5">
                    {profile.founder_title}
                  </p>
                  <p className="text-xs text-ink-soft mt-1.5 inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{profile.location}</span>
                  </p>
                </div>
              </div>

              <dl className="space-y-3.5">
                {profile.credentials.map((cred, index) => {
                  const Icon = CREDENTIAL_ICONS[index % CREDENTIAL_ICONS.length];
                  return (
                    <div key={cred.label} className="flex items-start gap-3">
                      <div className="p-1.5 rounded-md bg-subtle text-accent shrink-0 mt-0.5">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
                          {cred.label}
                        </dt>
                        <dd className="text-sm font-medium text-ink mt-0.5">
                          {cred.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>

          {/* Story column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-2.5">
              About the Founder
            </p>
            <h2 className="section-heading font-bold text-ink mb-5">
              {profile.headline}
            </h2>

            <div className="space-y-4 text-base text-ink-muted max-w-[60ch]">
              {profile.bio_paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Colleague & Client Endorsements */}
        <div className="mt-14 pt-12 border-t border-hairline">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft mb-6">
            What founders &amp; engineers say about working with German
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {profile.testimonials.map((item) => (
              <figure
                key={item.name}
                className="bg-surface border border-hairline rounded-2xl p-6 flex flex-col justify-between shadow-card"
              >
                <div>
                  <Quote
                    aria-hidden="true"
                    className="w-5 h-5 text-accent/40 mb-3"
                  />
                  <blockquote className="text-sm text-ink-muted leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-5 pt-4 border-t border-hairline">
                  <p className="text-sm font-semibold text-ink">{item.name}</p>
                  <p className="text-xs text-ink-soft mt-0.5">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
