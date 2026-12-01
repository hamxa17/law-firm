import Link from "next/link";
import { routes } from "@/lib/site";

/**
 * Opening band for inner pages: breadcrumb, eyebrow, display title, intro.
 * The title uses `data-split` and the intro `data-reveal`, so lib/motion.ts
 * animates them like the landing page headlines.
 */
export default function PageHero({
  eyebrow,
  title,
  intro,
  crumb,
  trail = [],
  variant,
  aside,
}: {
  eyebrow: string;
  /** Lines of the display title (rendered with <br />). */
  title: string[];
  intro?: React.ReactNode;
  /** Breadcrumb label for this page. */
  crumb: string;
  /** Parent pages between Home and this one, e.g. Blog on an article. */
  trail?: { label: string; href: string }[];
  /** "article" sets a smaller title for long blog headlines. */
  variant?: "article";
  aside?: React.ReactNode;
}) {
  return (
    <section className={`page-hero${variant ? ` page-hero--${variant}` : ""}`}>
      <div className="container page-hero__grid">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href={routes.home}>Home</Link>
            <span aria-hidden>/</span>
            {trail.map((t) => (
              <span key={t.href} className="crumbs__step">
                <Link href={t.href}>{t.label}</Link>
                <span aria-hidden>/</span>
              </span>
            ))}
            <span aria-current="page">{crumb}</span>
          </nav>
          <p className="eyebrow eyebrow--light">{eyebrow}</p>
          <h1 className="display page-hero__title" data-split>
            {title.map((line, i) => (
              <span key={i}>
                {line}
                {i < title.length - 1 && <br />}
              </span>
            ))}
          </h1>
          {intro && (
            <div className="page-hero__intro" data-reveal>
              {intro}
            </div>
          )}
        </div>
        {aside && <div className="page-hero__aside">{aside}</div>}
      </div>
    </section>
  );
}
