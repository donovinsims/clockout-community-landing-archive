'use client';

import { useEffect, useState } from 'react';
import { JoinCommunityLink } from './JoinCommunityLink';

export function StickyMobileCta() {
  const [heroPassed, setHeroPassed] = useState(false);
  const [finalVisible, setFinalVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('hero-cta-sentinel');
    const finalEl = document.getElementById('final-cta');
    if (!heroEl || !finalEl || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        // Show only after the hero CTA has scrolled above the top of the viewport.
        const scrolledPastHero =
          !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
        setHeroPassed(scrolledPastHero);
      },
      { threshold: 0 }
    );

    const finalObserver = new IntersectionObserver(
      ([entry]) => {
        setFinalVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    heroObserver.observe(heroEl);
    finalObserver.observe(finalEl);

    return () => {
      heroObserver.disconnect();
      finalObserver.disconnect();
    };
  }, []);

  const isVisible = heroPassed && !finalVisible;

  return (
    <div
      aria-hidden={!isVisible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/96 px-5 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-sm transition-[transform,opacity] duration-200 ease-out md:hidden ${
        isVisible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4">
        <p className="text-[0.875rem] font-medium leading-tight text-[var(--text-primary)]">
          Free membership.
        </p>
        <JoinCommunityLink
          ctaLocation="sticky_mobile"
          variant="sticky"
          tabIndex={isVisible ? 0 : -1}
        />
      </div>
    </div>
  );
}
