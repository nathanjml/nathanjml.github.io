import { Chips } from './Chips';

interface RoleHeaderProps {
  dates: string;
  title: string;
  company: string;
  location: string;
  stack: readonly string[];
}

/** Top of a role page. */
export function RoleHeader({ dates, title, company, location, stack }: RoleHeaderProps) {
  return (
    <header className="flex flex-col gap-3.5 pt-4 pb-12">
      <p className="text-base font-medium text-muted">{dates}</p>
      <h1 className="font-display text-[2.5rem] leading-[1.05] font-extrabold tracking-[-0.03em] sm:text-[3.5rem]">
        {title}
      </h1>
      <p className="text-xl font-medium text-accent">
        {`${company} · ${location}`}
      </p>
      <Chips items={stack} label="Technologies used" className="pt-2" />
    </header>
  );
}
