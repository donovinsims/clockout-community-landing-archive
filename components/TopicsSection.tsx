import { SectionContainer } from './SectionContainer';
import { TopicItem } from './TopicItem';

const TOPICS = [
  {
    index: '01',
    title: 'Respond to leads faster',
    description:
      'Explore how AI can help with missed calls, new inquiries, and getting potential customers to the right next step.',
  },
  {
    index: '02',
    title: 'Spend less time on repetitive admin',
    description:
      'Learn where AI may help with drafting emails, organizing information, summarizing notes, and other routine tasks.',
  },
  {
    index: '03',
    title: 'Stay on top of follow-up',
    description:
      'Explore ways to make customer follow-up, estimate reminders, and appointment communication more consistent.',
  },
  {
    index: '04',
    title: 'Make customer communication easier',
    description:
      'Understand how AI can assist with common questions, clearer responses, and routine customer interactions.',
  },
  {
    index: '05',
    title: 'Improve how your business operates',
    description:
      'Identify repetitive processes, unnecessary steps, and opportunities to simplify how work gets done.',
  },
  {
    index: '06',
    title: 'Choose the right AI tools',
    description:
      'Understand which tools might be useful for your business, what they can realistically do, and when a simpler solution makes more sense.',
  },
] as const;

export function TopicsSection() {
  return (
    <section
      aria-labelledby="topics-heading"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20 lg:py-26"
    >
      <SectionContainer>
        <div className="max-w-[680px]">
          <h2
            id="topics-heading"
            className="font-display text-[1.75rem] font-medium leading-[1.14] tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-[2.125rem] lg:text-[2.5rem]"
          >
            What could AI help you do in your business?
          </h2>

          <p className="mt-4 text-[1rem] leading-[1.62] text-[var(--text-secondary)] text-pretty sm:text-[1.0625rem]">
            The best place to start with AI is usually a task you already do
            repeatedly. Think about the calls you miss, the emails you keep
            writing, or the paperwork that takes longer than it should.
          </p>
        </div>

        <p className="mt-10 text-[0.875rem] font-semibold tracking-[0.01em] text-[var(--text-primary)] sm:mt-12">
          Examples of what we&apos;ll explore
        </p>

        <ol className="mt-5 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-10">
          {TOPICS.map((topic) => (
            <TopicItem
              key={topic.index}
              index={topic.index}
              title={topic.title}
              description={topic.description}
            />
          ))}
        </ol>

        <p className="mt-12 max-w-[680px] border-t border-[var(--border-subtle)] pt-6 text-[1rem] font-medium leading-[1.6] text-[var(--text-primary)] sm:text-[1.0625rem]">
          You don&apos;t need to learn every AI tool. Start with one business
          problem worth solving.
        </p>
      </SectionContainer>
    </section>
  );
}
