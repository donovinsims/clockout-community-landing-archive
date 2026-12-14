interface OnboardingStepProps {
  stepNumber: string;
  title: string;
  description: string;
}

export function OnboardingStep({
  stepNumber,
  title,
  description,
}: OnboardingStepProps) {
  return (
    <li className="border-t border-[var(--border-subtle)] pt-5">
      <div className="flex items-baseline gap-3">
        <span
          aria-hidden="true"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--action-tint)] text-[0.8125rem] font-semibold tabular-nums text-[var(--action-primary)]"
        >
          {stepNumber}
        </span>
        <h4 className="text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em] text-[var(--text-primary)]">
          {title}
        </h4>
      </div>
      <p className="mt-2.5 pl-9 text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)] text-pretty sm:text-[1rem]">
        {description}
      </p>
    </li>
  );
}
