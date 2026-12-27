import { EmailLink } from './EmailLink';
import { Icon } from './Icon';

export interface Fact {
  label: string;
  value: string;
}

interface HeroProps {
  name: string;
  title: string;
  summary: string;
  email: { user: string; domain: string };
  resumePdf: string;
  github: string;
  /** Empty string hides the link. */
  linkedin: string;
  facts: Fact[];
}

const textLink = 'px-3 py-3.5 text-base font-semibold text-body transition-colors hover:text-accent';

/** Top of the home page: name, title, contact buttons, and the facts a recruiter scans for. */
export function Hero({ name, title, summary, email, resumePdf, github, linkedin, facts }: HeroProps) {
  return (
    <section className="flex flex-wrap items-start gap-x-16 gap-y-12 pt-12 pb-20 sm:pt-16">
      <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-6">
        <p className="text-[17px] font-semibold text-accent">{title}</p>
        <h1 className="font-display text-[3.25rem] leading-none font-extrabold tracking-[-0.035em] sm:text-[4.75rem]">
          {name}
        </h1>
        <p className="max-w-[35rem] text-xl leading-[1.6] text-body">{summary}</p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={resumePdf}
            // Saves as e.g. "Nathan-Murphy-Resume.pdf" instead of "resume.pdf".
            download={`${name.replace(/\s+/g, '-')}-Resume.pdf`}
            className="inline-flex items-center gap-2.5 rounded-[10px] bg-ink px-6 py-[15px] text-base font-semibold text-white transition-colors hover:bg-accent"
          >
            <Icon name="download" />
            Download resume
          </a>
          <EmailLink
            {...email}
            className="inline-flex items-center gap-2.5 rounded-[10px] border border-line-strong px-[23px] py-3.5 text-base font-semibold transition-colors hover:border-accent hover:text-accent"
          >
            <Icon name="mail" />
            Email me
          </EmailLink>
          {linkedin && (
            <a href={linkedin} className={textLink}>
              LinkedIn
            </a>
          )}
          <a href={github} className={textLink}>
            GitHub
          </a>
        </div>
      </div>

      <aside
        aria-label="At a glance"
        className="min-w-0 flex-[1_1_340px] rounded-2xl border border-line bg-surface px-7 py-3"
      >
        <dl className="flex flex-col">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1 border-t border-line py-4 first:border-t-0">
              <dt className="text-[13px] font-semibold tracking-[0.06em] text-muted uppercase">{fact.label}</dt>
              <dd className="text-base leading-[1.45] font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </section>
  );
}
