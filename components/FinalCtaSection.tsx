import { JoinCommunityLink } from './JoinCommunityLink';
import { SectionContainer } from './SectionContainer';

export function FinalCtaSection() {
  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="bg-[var(--bg-ink)] py-18 text-white sm:py-22 lg:py-28"
    >
      <SectionContainer>
        <div className="max-w-[680px]">
          <h2
            id="final-cta-heading"
            className="font-display text-[1.875rem] font-medium leading-[1.12] tracking-[-0.025em] text-white text-balance sm:text-[2.375rem] lg:text-[2.75rem]"
          >
            Find one way AI could make your business run better.
          </h2>

          <p className="mt-4 text-[1rem] leading-[1.62] text-[#d4d4dc] text-pretty sm:text-[1.125rem]">
            Start with a task you want to improve, learn what&apos;s possible,
            and take your next step alongside other local business owners.
          </p>

          <div className="mt-8">
            <JoinCommunityLink
              ctaLocation="final_cta"
              variant="onDark"
              fullWidthOnMobile
            />
            <p className="mt-3 text-[0.875rem] leading-normal text-[#a9a9b6]">
              Free online community. Hosted on Whop.
            </p>
          </div>

          <p className="mt-12 border-t border-white/15 pt-6 text-[0.9375rem] font-medium tracking-[0.01em] text-[#e8e8ee]">
            Find the bottleneck. Fix the process. Automate the rest.
          </p>
        </div>
      </SectionContainer>
    </section>
  );
}
