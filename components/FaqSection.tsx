import { ChevronDown } from 'lucide-react';
import { SectionContainer } from './SectionContainer';

const FAQ_ITEMS = [
  {
    question: 'Is the community really free?',
    answer:
      "Yes. The current Clockout Local Business Owners membership is free. You don't need to purchase Clockout's professional services to join.",
  },
  {
    question: 'Do I need to know anything about AI?',
    answer:
      'No. The community is designed to be approachable for business owners who are just getting started, as well as those already experimenting with AI.',
  },
  {
    question: 'Will this be relevant to my type of business?',
    answer:
      'The focus is on common business problems, including lead handling, customer communication, repetitive admin, follow-up, and everyday operations. Those problems occur across many industries, although the best solution will depend on your specific business.',
  },
  {
    question: 'What makes this different from AI content I can find online?',
    answer:
      'The focus is on applying AI to the everyday work of owner-operated businesses. Instead of trying to keep up with every new tool, you can explore specific business problems and learn alongside owners facing similar challenges.',
  },
  {
    question: 'How much time do I need to spend in the community?',
    answer:
      "Participation is flexible. Start with one problem or question that's relevant to your business and engage at a pace that works for you.",
  },
  {
    question: 'Do I need to pay for AI software?',
    answer:
      "Not to join the community. Some AI tools offer free options, while others have paid plans. The appropriate tool depends on the problem you're trying to solve, your budget, and your requirements.",
  },
  {
    question: 'Where is the community hosted?',
    answer:
      'The community is hosted on Whop. Selecting Join free takes you to the existing Clockout membership page on Whop, where you can follow its signup process.',
  },
  {
    question:
      'Can I share customer or business information when asking questions?',
    answer:
      'Avoid sharing confidential information, customer records, passwords, financial details, or competitively sensitive information. Describe the business problem without exposing private data.',
  },
  {
    question: 'Is this a sales pitch for Clockout?',
    answer:
      'Clockout runs the community as an educational resource for local business owners. Professional implementation and consulting services are available separately for businesses that want additional help. Purchasing those services is not required to participate.',
  },
  {
    question: 'Will there be a paid membership later?',
    answer:
      'An optional Pro membership may be introduced in the future for owners who want more advanced resources or deeper learning opportunities. The current membership is free, and joining does not commit you to purchasing anything.',
  },
] as const;

export function FaqSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-[var(--bg-primary)] py-16 sm:py-20 lg:py-26"
    >
      <SectionContainer>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              id="faq-heading"
              className="font-display text-[1.75rem] font-medium leading-[1.14] tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-[2.125rem] lg:sticky lg:top-10 lg:text-[2.25rem]"
            >
              A few questions before you join.
            </h2>
          </div>

          <div className="border-t border-[var(--border-default)] lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => (
              <details
                key={item.question}
                open={idx === 0}
                className="faq-item border-b border-[var(--border-subtle)]"
              >
                <summary className="flex min-h-[60px] cursor-pointer items-center justify-between gap-6 py-4 text-left text-[1.0625rem] font-semibold leading-snug text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--action-primary)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--action-primary)]">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="faq-chevron h-5 w-5 shrink-0 text-[var(--text-tertiary)] transition-transform duration-150 ease-out"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </summary>
                <div className="pb-5 pr-8 text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)] text-pretty sm:text-[1rem]">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
