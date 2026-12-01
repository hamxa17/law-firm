import type { Metadata } from "next";
import Motion from "@/components/Motion";
import PageHero from "@/components/PageHero";
import PostCard from "@/components/PostCard";
import CtaBand from "@/components/CtaBand";
import { getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical notes on Bangladeshi law from Rajaul & Lawyers: property, tax and VAT, corporate matters and disputes.",
};

export default function BlogPage() {
  const posts = getPosts();
  const [lead, ...rest] = posts;
  const topics = new Set(posts.map((p) => p.area?.slug).filter(Boolean)).size;

  return (
    <>
      <Motion />
      <main>
        <PageHero
          crumb="Blog"
          eyebrow="Insights & Updates"
          title={["NOTES FROM", "THE CHAMBERS"]}
          intro={
            <p>
              Short, practical guides from our advocates and tax advisers, written for clients rather than lawyers.
            </p>
          }
          aside={
            posts.length > 0 && (
              <dl className="fact-list" data-reveal>
                <div>
                  <dt>Articles</dt>
                  <dd>{posts.length}</dd>
                </div>
                <div>
                  <dt>Practice areas</dt>
                  <dd>{topics}</dd>
                </div>
                <div>
                  <dt>Latest</dt>
                  <dd>{lead.dateLabel}</dd>
                </div>
              </dl>
            )
          }
        />

        <section className="section section--cream">
          <div className="container">
            {lead ? (
              <>
                <PostCard post={lead} feature />
                {rest.length > 0 && (
                  <>
                    <p className="eyebrow blog__more">More articles</p>
                    <div className="post-grid">
                      {rest.map((p) => (
                        <PostCard key={p.slug} post={p} />
                      ))}
                    </div>
                  </>
                )}
              </>
            ) : (
              <div className="empty-state" data-reveal>
                <p className="empty-state__title">No articles have been published yet.</p>
                <p className="body body--dark">Check back soon for practical notes from the chambers.</p>
              </div>
            )}
          </div>
        </section>

        <CtaBand
          eyebrow="Have a question about your own matter?"
          title={["ASK THE", "CHAMBERS"]}
          text="Articles are general information. For advice on your situation, message us on WhatsApp or visit the office."
        />
      </main>
    </>
  );
}
