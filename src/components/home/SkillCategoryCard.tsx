import type { SkillGroup, SkillGroupId } from "@/data/skills";

/** The home page's look for each group: a badge and a short factual tag. */
const LOOK: Record<SkillGroupId, { badge: string; badgeClassName: string; metric: string }> = {
  frontend: { badge: "CORE", badgeClassName: "bg-navy text-cream", metric: "5+ YRS REACT · 4 YRS NEXT.JS" },
  architecture: { badge: "QUALITY", badgeClassName: "bg-navy text-cream", metric: "COMPONENT LIBRARIES" },
  backend: { badge: "SERVER SIDE", badgeClassName: "bg-navy text-white", metric: "APIS & DATA" },
  ai: { badge: "INTELLIGENCE", badgeClassName: "bg-coral text-ink", metric: "SINCE 2025" },
  platforms: { badge: "COMMERCE & CMS", badgeClassName: "bg-teal text-ink", metric: "COMMERCE · CMS · CRM" },
  tools: { badge: "TOOLING", badgeClassName: "bg-cream text-navy", metric: "DAILY" },
};

export default function SkillCategoryCard({ group }: { group: SkillGroup }) {
  const look = LOOK[group.id];
  return (
    <div className="bg-white rounded-2xl p-6 border border-navy/10 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span
            className={`font-mono text-xs tracking-widest uppercase px-2.5 py-1 rounded-full font-bold ${look.badgeClassName}`}
          >
            {look.badge}
          </span>
          <span className="text-xs font-mono font-bold text-navy/80">{look.metric}</span>
        </div>
        <h3 className="font-condensed text-2xl uppercase text-navy mb-2">{group.title}</h3>
        <p className="text-xs text-navy/80 mb-4 font-mono leading-relaxed">{group.summary}</p>
      </div>
      <ul className="flex flex-wrap gap-1.5 pt-2 border-t border-navy/10">
        {group.skills.map((skill) => (
          <li
            key={skill}
            className="font-mono text-xs px-2.5 py-1 rounded bg-cream text-navy font-semibold border border-navy/10"
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
