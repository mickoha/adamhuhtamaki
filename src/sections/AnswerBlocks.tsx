import Link from 'next/link';
import type { AnswerBlock } from '@/data/kuulustelu';

interface AnswerBlocksProps {
  blocks: AnswerBlock[];
  /** data-track-section value. */
  section: string;
  /** Directly under ServiceBlocks, whose own bottom padding is the gap. */
  continues?: boolean;
}

/**
 * Questions answered in full on the page, one per <h2>.
 *
 * Answer engines and Google lift one section at a time, so each question is a
 * heading of its own with the answer in its first sentence, not a row in an
 * accordion under a shared title. The grid is ServiceBlocks' (heading left,
 * prose right) so the two read as one system; no photographs and no cards.
 */
export default function AnswerBlocks({
  blocks,
  section,
  continues = false,
}: AnswerBlocksProps) {
  return (
    <section
      data-track-section={section}
      className={`px-[56px] pb-[104px] max-md:px-5 max-md:pb-14 ${
        continues ? '' : 'pt-24 max-md:pt-12'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-16 max-md:gap-11">
        {blocks.map((block) => {
          const List = block.ordered ? 'ol' : 'ul';
          return (
            <div
              key={block.question}
              className="grid grid-cols-[minmax(0,320px)_minmax(0,1fr)] gap-x-16 gap-y-5 border-t border-site-accent-800 pt-8 max-md:grid-cols-1 max-md:gap-y-4 max-md:pt-6"
            >
              <h2 className="text-[28px] leading-[1.18] tracking-[-0.02em] max-md:text-[23px]">
                {block.question}
              </h2>

              <div className="flex max-w-[68ch] flex-col gap-4 text-[16.5px] leading-[1.75] text-site-neutral-200 max-md:text-[15px]">
                {block.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}

                {block.items && (
                  <List
                    className={`flex flex-col gap-[10px] pl-[22px] marker:text-site-accent ${
                      block.ordered ? 'list-decimal' : 'list-disc'
                    }`}
                  >
                    {block.items.map((item) => (
                      <li key={item.text} className="pl-1">
                        {item.lead && (
                          <strong className="font-medium text-site-text">
                            {item.lead}
                          </strong>
                        )}
                        {item.lead && ' '}
                        {item.text}
                      </li>
                    ))}
                  </List>
                )}

                {block.outro?.map((p) => (
                  <p key={p}>{p}</p>
                ))}

                {block.link && (
                  <p>
                    {block.link.lead}{' '}
                    <Link
                      href={block.link.href}
                      className="text-site-accent-300 underline underline-offset-4 transition-colors hover:text-site-text"
                    >
                      {block.link.label}
                    </Link>
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
