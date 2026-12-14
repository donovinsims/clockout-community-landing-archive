interface TopicItemProps {
  index: string;
  title: string;
  description: string;
}

export function TopicItem({ index, title, description }: TopicItemProps) {
  return (
    <li className="border-t border-[var(--border-default)] pt-5">
      <div className="flex items-baseline gap-3">
        <span
          aria-hidden="true"
          className="text-[0.8125rem] font-medium tabular-nums text-[var(--action-primary)]"
        >
          {index}
        </span>
        <h3 className="text-[1.125rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)]">
          {title}
        </h3>
      </div>
      <p className="mt-2.5 pl-[1.875rem] text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)] text-pretty sm:text-[1rem]">
        {description}
      </p>
    </li>
  );
}
