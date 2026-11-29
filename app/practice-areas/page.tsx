import type { Metadata } from "next";
import Motion from "@/components/Motion";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { ArrowUpRight } from "@/components/Icons";
import { areaNumber, practiceAreas, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Practice Areas",
  description: `${practiceAreas.length} areas of practice — corporate, banking, taxation, property, litigation, family law and more.`,
};

export default function PracticeAreasPage() {
  return (
    <>
      <Motion />
      <main>
        <PageHero
          crumb="Practice Areas"
          eyebrow={`${practiceAreas.length} Areas of Practice`}
          title={["AREAS OF", "EXPERTISE"]}
          intro={
            <p>
              Legal services for businesses and individuals across {practiceAreas.length} areas of law — from the
              boardroom to the courtroom.
            </p>
          }
        />

        {/* Index */}
        <section className="section section--cream practice-index">
          <div className="container">
            <p className="eyebrow">Index</p>
            <ol className="index-list">
              {practiceAreas.map((a) => (
                <li key={a.slug}>
                  <a href={`#${a.slug}`}>
                    <span className="numeral">{areaNumber(a.slug)}</span>
                    <span className="index-list__title">{a.title}</span>
                    <ArrowUpRight />
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Detail sections */}
        <section className="section section--ink">
          <div className="container">
            {practiceAreas.map((a) => (
              <article className="practice" id={a.slug} key={a.slug}>
                <div className="practice__head">
                  <span className="numeral numeral--light">{areaNumber(a.slug)}</span>
                  <h2 className="practice__title" data-split>
                    {a.title}
                  </h2>
                </div>
                <div className="practice__body" data-reveal>
                  <p className="practice__lead">{a.summary}</p>
                  <p>{a.description}</p>
                  <h3 className="label label--light">Services include</h3>
                  <ul className="practice__services">
                    {a.services.map((sv) => (
                      <li key={sv}>{sv}</li>
                    ))}
                  </ul>
                  <a
                    className="link-arrow"
                    href={waLink(`Hello Rajaul & Lawyers, I would like to discuss a ${a.title} matter.`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Discuss a matter <ArrowUpRight />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <CtaBand />
      </main>
    </>
  );
}
