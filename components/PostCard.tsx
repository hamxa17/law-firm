/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight } from "./Icons";
import type { Post } from "@/lib/blog";

/** Blog card. `feature` is the wide lead card at the top of /blog. */
export default function PostCard({ post, feature = false }: { post: Post; feature?: boolean }) {
  return (
    <article className={`post-card${feature ? " post-card--feature" : ""}`} data-reveal>
      <Link href={post.href} className="post-card__link" aria-label={post.title}>
        <div className="post-card__media reveal-img">
          {post.cover ? <img src={post.cover.src} alt={post.cover.alt} loading="lazy" /> : <span className="post-card__blank" />}
        </div>
        <div className="post-card__text">
          <p className="post-card__meta">
            {post.area && <span>{post.area.title}</span>}
            <time dateTime={post.date}>{post.dateLabel}</time>
          </p>
          <h3 className="post-card__title">{post.title}</h3>
          <p className="post-card__excerpt">{post.excerpt}</p>
          <span className="post-card__more">
            Read article · {post.readMinutes} min <ArrowUpRight size={12} />
          </span>
        </div>
      </Link>
    </article>
  );
}
