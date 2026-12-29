import type { SkillGroup } from '../data/resume';
import { Chips } from './Chips';

interface SkillsProps {
  groups: SkillGroup[];
}

/** Skills grouped by area, laid out like the Experience rows. */
export function Skills({ groups }: SkillsProps) {
  return (
    <div className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.label} className="flex flex-wrap items-baseline gap-x-10 gap-y-2">
          <h3 className="flex-[0_0_170px] text-sm font-semibold text-ink">{group.label}</h3>
          <Chips items={group.items} label={group.label} className="min-w-0 flex-[999_1_420px]" />
        </div>
      ))}
    </div>
  );
}
