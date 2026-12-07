import Link from "next/link";

import { site } from "@/content/site";
import { openingHoursPhrase } from "@/lib/hours";

const linkClass =
  "font-bold text-brand underline underline-offset-2 hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/**
 * "Who publishes this guide", shown under every guide by the post layout.
 *
 * A reader acting on registration or write-off advice should be able to see
 * who is giving it and how to check them. The guides are published by the
 * business, not by a named person, so this block says exactly that and shows
 * the same operator, ABN, licence and phone details as the homepage proof
 * section and the footer, all read from site.ts.
 *
 * Do not add a personal author, a qualification, a review count or a claim
 * about years in business here without evidence. The BlogPosting schema names
 * the same organisation as author and publisher (src/lib/schema.ts), so the
 * visible block and the structured data describe one entity.
 */
export function GuidePublisher() {
  return (
    <aside
      id="guide-publisher"
      aria-labelledby="guide-publisher-heading"
      className="mt-12 rounded border border-hairline bg-surface-alt p-6 sm:p-8"
    >
      <p className="mb-2 text-sm font-extrabold tracking-widest text-brand uppercase">
        Who publishes this guide
      </p>
      <h2 id="guide-publisher-heading" className="heading-md mb-3">
        Written and maintained by {site.name}
      </h2>
      <p className="mb-5">
        {site.name} buys vehicles from their owners across the Gold Coast and
        collects them. The service is operated by {site.registeredEntityName}{" "}
        under Queensland motor dealer licence {site.licenceNumber}. These guides
        are published by the business, not by a named individual, and the
        business is responsible for what they say.
      </p>

      <dl className="grid gap-3 sm:grid-cols-2">
        <div className="rounded border border-hairline bg-surface p-4">
          <dt className="mb-1 text-sm font-bold text-ink-muted">Operated by</dt>
          <dd className="font-bold text-ink-heading">{site.registeredEntityName}</dd>
        </div>
        <div className="rounded border border-hairline bg-surface p-4">
          <dt className="mb-1 text-sm font-bold text-ink-muted">Australian Business Number</dt>
          <dd>
            <a href="https://abr.business.gov.au/ABN/View?id=39627952916" className={linkClass}>
              ABN {site.abn}
            </a>
          </dd>
        </div>
        <div className="rounded border border-hairline bg-surface p-4">
          <dt className="mb-1 text-sm font-bold text-ink-muted">QLD motor dealer licence</dt>
          <dd>
            <span className="font-bold text-ink-heading">Licence {site.licenceNumber}</span>
            <span className="mt-1 block text-sm text-ink-muted">
              <a href={site.licenceRegisterUrl} className={linkClass}>
                Search the Fair Trading register
              </a>{" "}
              for this number.
            </span>
          </dd>
        </div>
        <div className="rounded border border-hairline bg-surface p-4">
          <dt className="mb-1 text-sm font-bold text-ink-muted">Contact</dt>
          <dd>
            <a href={site.phone.href} data-cta="call-guide-publisher" className={linkClass}>
              {site.phone.display}
            </a>
            <span className="mt-1 block text-sm text-ink-muted">
              Open {openingHoursPhrase()}
            </span>
          </dd>
        </div>
      </dl>

      <h3 className="mt-6 mb-2 font-extrabold text-ink-heading">How this guide is checked</h3>
      <p>
        Where a guide describes a Queensland rule, it links to the government
        page the rule comes from, such as Transport and Main Roads. The dates
        under the title show when the guide was published and when it was last
        updated. We buy and collect vehicles. We are not a law firm or a
        government agency, so treat this as general information and confirm your
        own situation with the authority the guide links to.
      </p>
      <p className="mt-4">
        If something here looks out of date, tell us through the{" "}
        <Link href="/contact-us" className={linkClass}>
          contact page
        </Link>
        . The operator and licence details are set out in full on{" "}
        <Link href="/about" className={linkClass}>
          About {site.name}
        </Link>
        .
      </p>
    </aside>
  );
}
