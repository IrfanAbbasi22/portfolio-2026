import type { SkillGroup, SkillGroupId } from "@/data/skills";
import Icon, { type IconName } from "@/components/ui/Icon";

/** The About page's look for each group: an icon, a badge, a light or dark card. */
const LOOK: Record<SkillGroupId, { icon: IconName; badge: string; isDark: boolean }> = {
  frontend: { icon: "layers", badge: "Primary", isDark: false },
  architecture: { icon: "tree", badge: "Quality", isDark: false },
  backend: { icon: "server", badge: "Integration", isDark: true },
  ai: { icon: "sparkles", badge: "Since 2025", isDark: true },
  platforms: { icon: "storefront", badge: "Commerce", isDark: false },
  tools: { icon: "wrench", badge: "Daily", isDark: false },
};

export default function SkillCard({ group }: { group: SkillGroup }) {
  const { icon, badge, isDark } = LOOK[group.id];

  const cardBg = isDark ? "bg-navy text-cream" : "bg-white";
  const iconColor = isDark ? "text-teal" : "text-navy";
  const headingColor = isDark ? "text-cream" : "text-navy";
  const badgeClasses = isDark ? "bg-coral text-ink" : "bg-cream text-navy";
  const descriptionColor = isDark ? "text-cream/80" : "text-navy/80";
  const tagClasses = isDark ? "bg-cream/10 text-cream" : "bg-cream text-navy";

  return (
    <div
      className={`${cardBg} rounded-xl p-who-space-lg flex flex-col justify-between shadow-sm hover:-translate-y-1 transition-transform`}
    >
      <div>
        <div className="flex items-center justify-between gap-who-space-sm pb-who-space-sm mb-who-space-md">
          <div className="flex items-center gap-who-space-xs">
            <Icon name={icon} className={`h-5 w-5 ${iconColor}`} />
            <h3
              className={`font-who-headline-sm text-who-headline-sm ${headingColor} uppercase tracking-tight`}
            >
              {group.title}
            </h3>
          </div>
          <span
            className={`shrink-0 font-who-label-pill text-who-label-pill ${badgeClasses} px-who-space-sm py-who-space-xs rounded-full uppercase`}
          >
            {badge}
          </span>
        </div>
        <p className={`font-who-body-sm text-who-body-sm ${descriptionColor} mb-who-space-lg`}>
          {group.summary}
        </p>
      </div>
      <ul className="flex flex-wrap gap-who-space-xs pt-who-space-md">
        {group.skills.map((skill) => (
          <li
            key={skill}
            className={`font-who-label-pill text-who-label-pill ${tagClasses} px-who-space-sm py-who-space-xs rounded-full uppercase`}
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
