import { ExerciseStep } from './ExerciseStep';
import { JoinCommunityLink } from './JoinCommunityLink';
import { OnboardingStep } from './OnboardingStep';
import { SectionContainer } from './SectionContainer';

const EXERCISE_QUESTIONS = [
  {
    stepNumber: '1',
    question: 'What task do you repeat every week?',
    guidance:
      'Think about answering common emails, following up on estimates, organizing paperwork, or responding to customer inquiries.',
  },
  {
    stepNumber: '2',
    question: 'What part takes more time than it should?',
    guidance:
      'Look for repeated steps, manual copying, information you have to find again, or work that depends on your memory.',
  },
  {
    stepNumber: '3',
    question: 'What would a better version of that process look like?',
    guidance:
      'Could you respond faster, reduce repeated work, make fewer mistakes, or give customers a more consistent experience?',
  },
] as const;

const MEMBERSHIP_STEPS = [
  {
    stepNumber: '1',
    title: 'Join the free community',
    description: 'Continue to Whop, where the community is hosted.',
  },
  {
    stepNumber: '2',
    title: 'Identify one opportunity',
    description:
      'Think about a task, process, or business problem you want to improve.',
  },
  {
    stepNumber: '3',
    title: 'Start learning',
    description:
      'Use that problem as a starting point for questions, practical examples, and conversations with other business owners.',
  },
] as const;

export function OnboardingSection() {
  return (
    <section
      id="inside"
      aria-labelledby="onboarding-heading"
      className="scroll-mt-8 bg-[var(--bg-primary)] py-16 sm:py-20 lg:py-26"
    >
      <SectionContainer>
        <div className="max-w-[680px]">
          <h2
            id="onboarding-heading"
            className="font-display text-[1.75rem] font-medium leading-[1.14] tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-[2.125rem] lg:text-[2.5rem]"
          >
            Start with one problem in your business.
          </h2>

          <p className="mt-4 text-[1rem] leading-[1.62] text-[var(--text-secondary)] text-pretty sm:text-[1.0625rem]">
            You can begin using AI without changing how your entire business
            operates. Start by finding one task worth improving, then explore
            what a useful solution might look like.
          </p>
        </div>

        {/* Immediate-value educational exercise: single coherent editorial surface */}
        <div className="mt-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:mt-12 sm:p-8 lg:p-10">
          <div className="max-w-[680px]">
            <h3 className="font-display text-[1.375rem] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.625rem]">
              Find your first AI opportunity
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)] sm:text-[1rem]">
              Before you join, try answering these three questions.
            </p>
          </div>

          <ol className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-3 lg:gap-8">
            {EXERCISE_QUESTIONS.map((item) => (
              <ExerciseStep
                key={item.stepNumber}
                stepNumber={item.stepNumber}
                question={item.question}
                guidance={item.guidance}
              />
            ))}
          </ol>

          <p className="mt-8 border-t border-[var(--border-subtle)] pt-5 text-[0.9375rem] font-medium leading-[1.6] text-[var(--text-primary)] sm:text-[1rem]">
            That gives you a starting point. AI may be part of the solution, but
            improving the process itself comes first.
          </p>
        </div>

        {/* Membership journey */}
        <div className="mt-14 sm:mt-16">
          <h3 className="font-display text-[1.375rem] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.625rem]">
            Here&apos;s how to get started
          </h3>

          <ol className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-8">
            {MEMBERSHIP_STEPS.map((step) => (
              <OnboardingStep
                key={step.stepNumber}
                stepNumber={step.stepNumber}
                title={step.title}
                description={step.description}
              />
            ))}
          </ol>

          <div className="mt-10 flex flex-col gap-6 border-t border-[var(--border-subtle)] pt-8 md:flex-row md:items-center md:justify-between">
            <p className="max-w-[54ch] text-[1rem] leading-[1.6] text-[var(--text-secondary)] text-pretty">
              You can start small. One useful improvement to your business is
              worth more than learning about a dozen tools you&apos;ll never
              use.
            </p>

            <div className="shrink-0">
              <JoinCommunityLink
                ctaLocation="onboarding"
                variant="primary"
                fullWidthOnMobile
              />
              <p className="mt-2.5 text-[0.875rem] text-[var(--text-tertiary)] md:text-right">
                Free membership. Hosted on Whop.
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
