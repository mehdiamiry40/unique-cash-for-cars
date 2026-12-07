import Link from "next/link";

import { getPost, type Post } from "@/content/posts";

/**
 * "Related guides" at the foot of a guide, dropped into each .mdx file.
 *
 * It takes the slug, like PostSchema and PostDetails, because the post layout
 * is not told which guide it is rendering. The list comes from `related` in
 * posts.ts and the anchor is each guide's own title, so a link here never
 * carries either pillar's query.
 *
 * The closing line points at the seller's checklist, which puts the paperwork
 * guides in order for someone selling on the Gold Coast.
 *
 * Rendered inside the article's `prose-site` wrapper, which styles the heading,
 * list and links.
 */
export function RelatedGuides({ slug }: { slug: string }) {
  const post = getPost(slug);
  const related = (post?.related ?? [])
    .map(getPost)
    .filter((other): other is Post => other !== undefined && !other.archived);

  if (!post || related.length === 0) return null;

  return (
    <nav aria-labelledby="related-guides-heading" className="related-guides">
      <h2 id="related-guides-heading">Related guides</h2>
      <ul>
        {related.map((other) => (
          <li key={other.slug}>
            <Link href={`/${other.slug}`}>{other.title}</Link>
            <span className="block">{other.description}</span>
          </li>
        ))}
      </ul>
      <p>
        Selling on the Gold Coast? Our{" "}
        <Link href="/sell-my-car-gold-coast">sell my car Gold Coast checklist</Link> puts
        the registration, finance and plate steps in order before you ask for a
        quote, and the <Link href="/blog">guide library</Link> lists every guide.
      </p>
    </nav>
  );
}
