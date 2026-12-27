import type { SkillGroup } from '../data/resume';
import { Chips } from './Chips';

interface SkillsProps {
  groups: SkillGroup[];
}

/** Skills grouped by area, laid out like the Experience rows. */
export function Skills({ groups }: SkillsProps) {
  return (
    <div>
      {groups.map((group) => (
        <div key={group.label} className="flex flex-wrap items-baseline gap-x-10 gap-y-3 border-t border-line py-6">
          <h3 className="flex-[0_0_170px] text-[15px] font-semibold text-ink">{group.label}</h3>
          <Chips items={group.items} label={group.label} className="min-w-0 flex-[999_1_420px]" />
        </div>
      ))}
    </div>
  );
}
