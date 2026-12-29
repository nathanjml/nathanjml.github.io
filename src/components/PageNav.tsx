import { Icon } from './Icon';

const arrowBack =
  'transition-transform duration-200 group-hover:-translate-x-[5px] motion-reduce:transform-none motion-reduce:transition-none';
const arrowForward =
  'transition-transform duration-200 group-hover:translate-x-[5px] motion-reduce:transform-none motion-reduce:transition-none';

interface BackLinkProps {
  href: string;
  label: string;
}

/** "← All projects" style link at the top of a role or project page. */
export function BackLink({ href, label }: BackLinkProps) {
  return (
    <a
      href={href}
      className="group mt-6 inline-flex items-center gap-2 py-3 text-sm font-semibold text-muted transition-colors hover:text-accent"
    >
      <Icon name="arrowLeft" className={arrowBack} />
      {label}
    </a>
  );
}

interface PageNavProps {
  next: { href: string; label: string };
}

/** Bottom of a role or project page: back to the home page, or on to the next one. */
export function PageNav({ next }: PageNavProps) {
  return (
    <nav aria-label="More pages" className="flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-line pt-7 pb-14 sm:pb-22">
      <a
        href="/"
        className="group inline-flex items-center gap-2 py-3 text-base font-semibold text-body transition-colors hover:text-accent"
      >
        <Icon name="arrowLeft" className={arrowBack} />
        Back to home
      </a>
      <a
        href={next.href}
        className="group inline-flex items-center gap-2 py-3 text-base font-semibold transition-colors hover:text-accent"
      >
        {next.label}
        <Icon name="arrowRight" className={arrowForward} />
      </a>
    </nav>
  );
}
