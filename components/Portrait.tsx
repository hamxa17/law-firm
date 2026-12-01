/* eslint-disable @next/next/no-img-element */
import { PORTRAIT_PLACEHOLDER, type Member } from "@/lib/site";

/**
 * Member portrait: the photo set in `team[].photo`, or the neutral silhouette
 * placeholder until the firm supplies one. `.reveal-img` gives it the curtain
 * reveal from lib/motion.ts (step 8).
 */
export default function Portrait({ member, className = "" }: { member: Member; className?: string }) {
  return (
    <div className={`portrait reveal-img ${className}`}>
      <img
        src={member.photo ?? PORTRAIT_PLACEHOLDER}
        alt={member.photo ? `Portrait of ${member.name}` : ""}
        loading="lazy"
      />
      {!member.photo && <small>Photo to be supplied</small>}
    </div>
  );
}
