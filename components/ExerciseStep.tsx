interface ExerciseStepProps {
  stepNumber: string;
  question: string;
  guidance: string;
}

export function ExerciseStep({
  stepNumber,
  question,
  guidance,
}: ExerciseStepProps) {
  return (
    <li className="border-t border-[var(--border-default)] pt-5">
      <p className="text-[0.8125rem] font-medium tabular-nums text-[var(--action-primary)]">
        Question {stepNumber}
      </p>
      <h4 className="mt-1.5 text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em] text-[var(--text-primary)]">
        {question}
      </h4>
      <p className="mt-2 text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)] text-pretty">
        {guidance}
      </p>
    </li>
  );
}
