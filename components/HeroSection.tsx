import { ArrowDown, Check } from 'lucide-react';
import { FounderCredibility } from './FounderCredibility';
import { JoinCommunityLink } from './JoinCommunityLink';
import { SectionContainer } from './SectionContainer';

const HERO_BENEFITS = [
  'Start with the problems your business already has.',
  'Learn through practical examples and everyday use cases.',
  "Build confidence using AI, even if you're completely new to it.",
] as const;

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-[var(--bg-primary)] pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-20 lg:pb-24"
    >
      <SectionContainer>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-[0.75rem] font-semibold tracking-[0.11em] uppercase text-[var(--action-primary)]">
              FREE ONLINE COMMUNITY FOR STATELINE BUSINESS OWNERS
            </p>

            <h1
              id="hero-heading"
              className="font-display mt-3.5 text-[2.25rem] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)] text-balance sm:text-[2.875rem] lg:text-[3.375rem]"
            >
              Learn how to put AI to work in your business.
            </h1>

            <p className="mt-5 max-w-[60ch] text-[1.0625rem] leading-[1.6] text-[var(--text-secondary)] text-pretty sm:text-[1.125rem]">
              Discover practical ways to use AI to save time, handle leads,
              improve customer communication, and simplify everyday work. Join a
              free online community built for local business owners who want to
              know where to start and what actually makes sense for their
              businesses.
            </p>

            <ul className="mt-6 space-y-2.5" role="list">
              {HERO_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-[0.9375rem] leading-[1.55] text-[var(--text-primary)] sm:text-[1rem]"
                >
                  <Check
                    className="mt-[0.22rem] h-4 w-4 shrink-0 text-[var(--action-primary)]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div
              id="hero-cta-sentinel"
              className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6"
            >
              <JoinCommunityLink
                ctaLocation="hero"
                variant="primary"
                fullWidthOnMobile
              />

              <a
                href="#inside"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-[0.9375rem] font-medium text-[var(--text-primary)] underline decoration-[var(--border-default)] underline-offset-4 transition-colors duration-150 hover:text-[var(--action-primary)] hover:decoration-[var(--action-primary)] sm:justify-start"
              >
                <span>See how it works</span>
                <ArrowDown
                  className="h-4 w-4 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </div>

            <p className="mt-3 text-[0.875rem] leading-normal text-[var(--text-tertiary)]">
              Free membership. Hosted on Whop.
            </p>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <FounderCredibility />
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
