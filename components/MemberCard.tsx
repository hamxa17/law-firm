import Portrait from "./Portrait";
import type { Member } from "@/lib/site";

/** Team card: portrait (or the placeholder silhouette), name, role and qualifications. */
export default function MemberCard({ member }: { member: Member }) {
  return (
    <article className="member">
      <Portrait member={member} className="member__portrait" />
      <h3 data-reveal>
        {member.name.toUpperCase()} {member.alias && <em>({member.alias})</em>}
      </h3>
      <p className="member__role">{member.role}</p>
      <p className="member__quals">{member.quals}</p>
    </article>
  );
}
