import { Chips } from './Chips';

interface ProjectHeaderProps {
  name: string;
  tagline: string;
  role: string;
  timeline: string;
  status: string;
  link?: { label: string; url: string };
  stack: readonly string[];
}

const term = 'text-[13px] font-semibold tracking-[0.06em] text-muted uppercase';
const detail = 'text-base leading-[1.45] font-medium';

/** Top of a project page: name, one-line description and the key facts. */
export function ProjectHeader({ name, tagline, role, timeline, status, link, stack }: ProjectHeaderProps) {
  const facts = [
    { label: 'My role', value: role },
    { label: 'Timeline', value: timeline },
    { label: 'Status', value: status },
  ];

  return (
    <header className="flex flex-col gap-4 pt-4 pb-10">
      <p className="text-[17px] font-semibold text-accent">Personal project</p>
      <h1 className="font-display text-[3rem] leading-none font-extrabold tracking-[-0.035em] sm:text-[4rem]">{name}</h1>
      <p className="max-w-[44rem] text-[21px] leading-[1.55] text-body">{tagline}</p>

      <dl className="flex flex-wrap gap-x-14 gap-y-5 pt-4">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-1">
            <dt className={term}>{fact.label}</dt>
            <dd className={detail}>{fact.value}</dd>
          </div>
        ))}
        {link && (
          <div className="flex flex-col gap-1">
            <dt className={term}>Link</dt>
            <dd className={detail}>
              <a href={link.url} className="text-accent underline underline-offset-[3px]">
                {link.label}
              </a>
            </dd>
          </div>
        )}
      </dl>

      <Chips items={stack} label="Technologies used" className="pt-1" />
    </header>
  );
}
