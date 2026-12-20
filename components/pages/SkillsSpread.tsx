import { skillGroups, type SkillGroup } from "@/data/content";

/** Five groups per page, as in the infographic: first half left, second half right. */
const SPLIT = Math.ceil(skillGroups.length / 2);

/** One bordered panel: a pill title on its top edge, then the skills as bullet points. */
function SkillPanel({ group }: { group: SkillGroup }) {
  return (
    <section className="relative rounded-[1.2em] border border-ink-blue/60 px-[0.8em] pb-[0.6em] pt-[1em]">
      <h3 className="ink absolute left-1/2 -top-[0.75em] -translate-x-1/2 whitespace-nowrap rounded-full border border-ink-blue/60 bg-paper-cream px-[0.8em] text-[1.15em] leading-[1.6]">
        {group.title}
      </h3>
      <ul className="ink grid grid-cols-2 gap-x-[0.8em] gap-y-[0.25em] text-[0.85em] leading-snug">
        {group.items.map((item) => (
          <li key={item.name} className="flex gap-[0.4em]">
            <span aria-hidden="true" className="text-ink-blue">•</span>
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SkillsPage({ groups, title }: { groups: SkillGroup[]; title?: string }) {
  return (
    <div className="flex h-full flex-col">
      {title && <h2 className="ink text-center text-[2.2em] leading-none">{title}</h2>}
      <div className="mt-[0.9em] flex flex-1 flex-col justify-around gap-[0.6em]">
        {groups.map((g) => (
          <SkillPanel key={g.title} group={g} />
        ))}
      </div>
    </div>
  );
}

/** Left skills page: the first half of the groups, under the "Skills" heading. */
export function SkillsLeftPage() {
  return <SkillsPage groups={skillGroups.slice(0, SPLIT)} title="Skills" />;
}

/** Right skills page: the remaining groups. */
export function SkillsRightPage() {
  return <SkillsPage groups={skillGroups.slice(SPLIT)} />;
}
