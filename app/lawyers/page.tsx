import type { Metadata } from "next";
import Motion from "@/components/Motion";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import MemberCard from "@/components/MemberCard";
import Portrait from "@/components/Portrait";
import { Ph } from "@/components/Placeholder";
import { ArrowUpRight } from "@/components/Icons";
import { contact, founder, founderBio, mailLink, team, TEAM_SIZE, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lawyers",
  description: "Meet the advocates and tax & company law advisers of Rajaul & Lawyers, Dhaka.",
};

export default function LawyersPage() {
  const others = team.filter((m) => !m.founder);

  return (
    <>
      <Motion />
      <main>
        <PageHero
          crumb="Lawyers"
          eyebrow="Our Team"
          title={["THE", "CHAMBERS"]}
          intro={<p>{TEAM_SIZE} advocates and tax &amp; company law advisers, led by {founder.name}.</p>}
        />

        {/* Founder */}
        <section className="section section--ink">
          <div className="container feature">
            <Portrait member={founder} className="feature__portrait" />
            <div>
              <p className="eyebrow eyebrow--light">Founder &amp; Head of Chambers</p>
              <h2 className="display feature__name" data-split>
                {founder.name.toUpperCase()}
              </h2>
              {founder.alias && <p className="feature__alias">({founder.alias})</p>}
              <p className="feature__role">
                {founder.role}
              </p>
              <p className="feature__quals">{founder.quals}</p>
              <div className="prose" data-reveal>
                <p>
                  <Ph value={founderBio} />
                </p>
              </div>
              <div className="btn-row" data-reveal>
                <a className="btn btn--solid" data-magnetic href={waLink(`Hello ${founder.name}, I would like to discuss a legal matter.`)} target="_blank" rel="noreferrer">
                  WhatsApp <ArrowUpRight />
                </a>
                <a className="btn btn--ghost" data-magnetic href={contact.phoneHref}>
                  {contact.phone}
                </a>
                <a className="btn btn--ghost" data-magnetic href={mailLink()}>
                  Email
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Team grid */}
        <section className="section section--cream">
          <div className="container">
            <p className="eyebrow">Advocates &amp; Advisers</p>
            <h2 className="display display--dark" data-split>
              THE TEAM
            </h2>
            <p className="body body--dark team-note">
              Advocates and tax &amp; VAT advisers working alongside {founder.name}.
            </p>
            <div className="team-grid">
              {others.map((m) => (
                <MemberCard key={m.name} member={m} />
              ))}
            </div>
          </div>
        </section>

        <CtaBand />
      </main>
    </>
  );
}
