import { ClockoutWordmark } from './ClockoutWordmark';
import { JoinCommunityLink } from './JoinCommunityLink';
import { SectionContainer } from './SectionContainer';

export function Header() {
  return (
    <header
      id="top"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      <SectionContainer className="flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          aria-label="Clockout, return to top"
          className="inline-flex min-h-[44px] items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--action-primary)]"
        >
          <ClockoutWordmark />
        </a>
        <JoinCommunityLink ctaLocation="header" variant="header" />
      </SectionContainer>
    </header>
  );
}
