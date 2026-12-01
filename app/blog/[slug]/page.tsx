/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Motion from "@/components/Motion";
import PageHero from "@/components/PageHero";
import PostCard from "@/components/PostCard";
import CtaBand from "@/components/CtaBand";
import { ArrowUpRight } from "@/components/Icons";
import { getPost, getPosts } from "@/lib/blog";
import { areaHref, routes, waLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Every article is prerendered; unknown slugs 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author],
      images: post.cover ? [post.cover.src] : undefined,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const others = getPosts().filter((p) => p.slug !== post.slug);
  // Prefer articles from the same practice area, then the most recent.
  const related = [
    ...others.filter((p) => post.area && p.area?.slug === post.area.slug),
    ...others.filter((p) => !post.area || p.area?.slug !== post.area.slug),
  ].slice(0, 3);

  return (
    <>
      <Motion />
      <main>
        <PageHero
          variant="article"
          crumb="Article"
          trail={[{ label: "Blog", href: routes.blog }]}
          eyebrow={post.area ? post.area.title : "Insights"}
          title={[post.title]}
          intro={<p>{post.excerpt}</p>}
          aside={
            <dl className="fact-list" data-reveal>
              <div>
                <dt>Written by</dt>
                <dd>{post.author}</dd>
              </div>
              <div>
                <dt>Published</dt>
                <dd>
                  <time dateTime={post.date}>{post.dateLabel}</time>
                </dd>
              </div>
              <div>
                <dt>Reading time</dt>
                <dd>{post.readMinutes} min</dd>
              </div>
            </dl>
          }
        />

        <section className="section section--cream post">
          <div className="container">
            {post.cover && (
              <figure className="post__cover reveal-img">
                <img src={post.cover.src} alt={post.cover.alt} />
              </figure>
            )}

            <div className="post__grid">
              <article className="post__article">
                {post.demo && (
                  <p className="post__demo" data-reveal>
                    <span className="ph-text">[Demo article — replace or delete before launch]</span>
                  </p>
                )}
                <div className="post__body" dangerouslySetInnerHTML={{ __html: post.html }} />
                <p className="post__disclaimer">
                  This article is general information about the law in Bangladesh as at {post.dateLabel}. It is not
                  legal advice for your situation.
                </p>
              </article>

              <aside className="post__aside">
                <div className="post__aside-block">
                  <p className="label">Written by</p>
                  <p className="post__author">{post.author}</p>
                  {post.authorRole && <p className="post__author-role">{post.authorRole}</p>}
                </div>

                {post.attachments.length > 0 && (
                  <div className="post__aside-block">
                    <p className="label">Downloads</p>
                    <ul className="attachments">
                      {post.attachments.map((a) => (
                        <li key={a.href}>
                          <a href={a.href} download target="_blank" rel="noreferrer">
                            <span className="attachments__ext">{a.ext}</span>
                            <span className="attachments__label">
                              {a.label}
                              {a.size && <small>{a.size}</small>}
                            </span>
                            <ArrowUpRight size={12} />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {post.area && (
                  <div className="post__aside-block">
                    <p className="label">Practice area</p>
                    <Link className="link-arrow link-arrow--dark" href={areaHref(post.area.slug)}>
                      {post.area.title} <ArrowUpRight />
                    </Link>
                  </div>
                )}

                <a
                  className="btn btn--outline-dark"
                  data-magnetic
                  href={waLink(`Hello Rajaul & Lawyers, I read your article “${post.title}” and would like to discuss my matter.`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Discuss on WhatsApp <ArrowUpRight />
                </a>
              </aside>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="section section--paper">
            <div className="container">
              <div className="blog__related-head">
                <p className="eyebrow">Keep reading</p>
                <Link className="link-arrow link-arrow--dark" href={routes.blog}>
                  All articles <ArrowUpRight />
                </Link>
              </div>
              <div className="post-grid">
                {related.map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            </div>
          </section>
        )}

        <CtaBand />
      </main>
    </>
  );
}
