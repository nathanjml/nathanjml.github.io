import { Chips } from './Chips';
import { Icon } from './Icon';

interface ExperienceRowProps {
  href: string;
  dates: string;
  title: string;
  company: string;
  location: string;
  summary: string;
  stack: readonly string[];
}

/** One role on the home page. The whole row is a link to that role's page. */
export function ExperienceRow({ href, dates, title, company, location, summary, stack }: ExperienceRowProps) {
  return (
    <a
      href={href}
      className="group flex flex-wrap gap-x-10 gap-y-2 border-t border-line py-7 transition-[background-color,box-shadow] duration-200 hover:bg-surface hover:shadow-[-20px_0_0_var(--color-surface),20px_0_0_var(--color-surface)] motion-reduce:transition-none"
    >
      <p className="flex-[0_0_170px] pt-[3px] text-[15px] font-medium text-muted">{dates}</p>

      <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-2.5">
        <h3 className="text-[21px] leading-[1.3] font-semibold transition-colors duration-200 group-hover:text-accent motion-reduce:transition-none">
          {title}
        </h3>
        <p className="text-base font-medium text-accent">
          {`${company} · ${location}`}
        </p>
        <p className="max-w-[44rem] text-[17px] leading-[1.6] text-body">{summary}</p>
        <Chips items={stack} label="Technologies used" className="pt-1" />
      </div>

      <span className="inline-flex flex-none items-center gap-2 self-center py-2.5 text-[15px] font-semibold text-muted transition-colors duration-200 group-hover:text-accent motion-reduce:transition-none">
        View details
        <Icon
          name="arrowRight"
          className="transition-transform duration-200 group-hover:translate-x-[5px] motion-reduce:transform-none motion-reduce:transition-none"
        />
      </span>
    </a>
  );
}
