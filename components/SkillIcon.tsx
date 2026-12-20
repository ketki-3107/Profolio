import { SKILL_ICON_PATHS, type SkillIconName } from "@/lib/skillIcons";

interface SkillIconProps {
  name: SkillIconName;
  className?: string;
}

/** A single skill's line icon. Decorative: the skill name is printed beside it. */
export default function SkillIcon({ name, className }: SkillIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {SKILL_ICON_PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
