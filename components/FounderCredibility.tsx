import Image from 'next/image';
import founderPhoto from '@/public/images/donovin-sims.jpg';

export function FounderCredibility() {
  return (
    <aside
      aria-label="Community host"
      className="border-t border-[var(--border-subtle)] pt-6 lg:border-t-0 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8 lg:pt-0"
    >
      <div className="flex items-start gap-4">
        <Image
          src={founderPhoto}
          alt="Donovin Sims, founder of Clockout"
          width={80}
          height={80}
          sizes="(max-width: 1024px) 64px, 80px"
          referrerPolicy="no-referrer"
          className="h-16 w-16 shrink-0 rounded-lg object-cover object-top outline outline-1 -outline-offset-1 outline-black/10 lg:h-20 lg:w-20"
        />
        <div className="min-w-0">
          <p className="text-[0.9375rem] font-semibold leading-snug text-[var(--text-primary)]">
            Hosted by Donovin Sims
          </p>
          <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-[var(--text-secondary)] text-pretty">
            Founder of Clockout in Roscoe, Illinois, with a background in
            product and operations at Uber and digital product work at
            Walgreens.
          </p>
        </div>
      </div>

      <p className="mt-5 border-t border-[var(--border-subtle)] pt-4 text-[0.875rem] leading-[1.55] text-[var(--text-tertiary)] text-pretty">
        For business owners in Roscoe, Rockford, Rockton, and the greater
        Stateline area.
      </p>
    </aside>
  );
}
