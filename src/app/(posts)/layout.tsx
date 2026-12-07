import Link from "next/link";
import { Section } from "@/components/ui";
import { PrimaryServiceLinks } from "@/components/PrimaryServiceLinks";
import { GuidePublisher } from "@/components/GuidePublisher";

/**
 * Shared shell for MDX blog posts.
 *
 * Route group `(posts)` doesn't appear in URLs, so posts keep the root-level
 * paths they had on WordPress (e.g. /how-much-is-my-scrap-car-worth-gold-coast).
 *
 * Every guide ends with the publisher block, so the reader can see who is
 * giving the advice and check the operator, ABN and licence for themselves.
 * It sits outside the article because it describes the business, not the topic.
 */
export default function PostLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Section>
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-brand">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blog" className="hover:text-brand">
                  Guides
                </Link>
              </li>
            </ol>
          </nav>

          <article className="prose-site">{children}</article>

          <GuidePublisher />
        </div>
      </Section>

      <PrimaryServiceLinks />
    </>
  );
}
