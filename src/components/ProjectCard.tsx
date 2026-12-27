import type { Picture } from '../lib/images';
import { Chips } from './Chips';
import { Icon } from './Icon';
import { Screenshot } from './Screenshot';

interface ProjectCardProps {
  href: string;
  name: string;
  tagline: string;
  summary: string;
  stack: readonly string[];
  cover?: Picture;
}

/** One personal project on the home page. The whole card is a link to the project's page. */
export function ProjectCard({ href, name, tagline, summary, stack, cover }: ProjectCardProps) {
  return (
    <a
      href={href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1.5 hover:border-accent hover:shadow-[0_22px_44px_-22px_rgb(17_24_39/0.35)] motion-reduce:transform-none motion-reduce:transition-none"
    >
      <div className="overflow-hidden border-b border-line">
        <Screenshot
          picture={cover}
          placeholder={`${name} screenshot`}
          ratio="16/9"
          className="transition-transform duration-[400ms] group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
        />
      </div>

      <div className="flex flex-col gap-2.5 p-7">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-[26px] leading-[1.2] font-extrabold tracking-[-0.02em] transition-colors duration-200 group-hover:text-accent motion-reduce:transition-none">
            {name}
          </h3>
          <span className="inline-flex flex-none items-center gap-2 text-[15px] font-semibold text-muted transition-colors duration-200 group-hover:text-accent motion-reduce:transition-none">
            View project
            <Icon
              name="arrowRight"
              className="transition-transform duration-200 group-hover:translate-x-[5px] motion-reduce:transform-none motion-reduce:transition-none"
            />
          </span>
        </div>
        <p className="text-base font-medium text-accent">{tagline}</p>
        <p className="text-[17px] leading-[1.6] text-body">{summary}</p>
        <Chips items={stack} label="Technologies used" className="pt-1.5" />
      </div>
    </a>
  );
}
