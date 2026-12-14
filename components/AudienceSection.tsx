import { Check } from 'lucide-react';
import { SectionContainer } from './SectionContainer';

const FIT_CRITERIA = [
  'You own or operate a local business.',
  'You want to understand how AI can help with your everyday work.',
  "You're interested in saving time or improving how your business operates.",
  'You want practical guidance without needing a technical background.',
  "You're willing to explore what works and share what you learn.",
] as const;

export function AudienceSection() {
  return (
    <section
      aria-labelledby="audience-heading"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20 lg:py-26"
    >
      <SectionContainer>
        <div className="max-w-[680px]">
          <h2
            id="audience-heading"
            className="font-display text-[1.75rem] font-medium leading-[1.14] tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-[2.125rem] lg:text-[2.5rem]"
          >
            Built for people who run local businesses.
          </h2>

          <p className="mt-4 text-[1rem] leading-[1.62] text-[var(--text-secondary)] text-pretty sm:text-[1.0625rem]">
            Whether you&apos;re managing a crew, meeting customers, handling
            appointments, or running the entire business yourself, AI should
            make your work easier to manage.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: audience fit */}
          <div className="lg:col-span-7">
            <h3 className="text-[1.125rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)]">
              This community is for you if:
            </h3>

            <ul className="mt-4 space-y-3" role="list">
              {FIT_CRITERIA.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[1rem] leading-[1.6] text-[var(--text-primary)]"
                >
                  <Check
                    className="mt-[0.26rem] h-4 w-4 shrink-0 text-[var(--action-primary)]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-7 border-t border-[var(--border-subtle)] pt-5 text-[0.9375rem] leading-[1.62] text-[var(--text-secondary)] text-pretty sm:text-[1rem]">
              Especially relevant for contractors, home service businesses,
              property managers, real estate professionals, local service
              providers, and independent business owners.
            </p>
          </div>

          {/* Right column: local relevance & community expectations */}
          <div className="border-t border-[var(--border-default)] pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:border-[var(--border-subtle)] lg:pl-10 lg:pt-0">
            <h3 className="text-[1.125rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)]">
              Learn alongside business owners nearby.
            </h3>

            <p className="mt-3 text-[0.9375rem] leading-[1.62] text-[var(--text-secondary)] text-pretty sm:text-[1rem]">
              Local owners often face similar challenges. Learning alongside
              people who understand your market can make ideas more relevant and
              easier to apply.
            </p>

            <p className="mt-4 text-[0.9375rem] leading-[1.62] text-[var(--text-primary)] text-pretty sm:text-[1rem]">
              Open to owners throughout Roscoe, Rockford, Rockton, Loves Park,
              Machesney Park, South Beloit, Winnebago County, and the greater
              Stateline region.
            </p>

            <div className="mt-7 border-t border-[var(--border-subtle)] pt-5">
              <p className="text-[0.875rem] leading-[1.6] text-[var(--text-tertiary)] text-pretty">
                The focus is useful education and respectful discussion. Keep
                confidential customer information, sales solicitations, and
                competitively sensitive business information out of community
                conversations.
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
