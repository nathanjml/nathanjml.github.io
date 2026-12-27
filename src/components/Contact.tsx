import { EmailLink } from './EmailLink';
import { Icon } from './Icon';

interface ContactProps {
  intro: string;
  email: { user: string; domain: string };
  github: string;
  /** Empty string hides the link. */
  linkedin: string;
}

const outlineButton =
  'inline-flex items-center rounded-[10px] border border-line-strong px-[23px] py-3.5 text-base font-semibold transition-colors hover:border-accent hover:text-accent';

/** Last section of the home page: the ways to get in touch. */
export function Contact({ intro, email, github, linkedin }: ContactProps) {
  return (
    <div className="flex flex-col gap-6 border-t border-line pt-7">
      <p className="max-w-[44rem] text-[17px] leading-[1.6] text-body">{intro}</p>

      <div className="flex flex-wrap items-center gap-3">
        <EmailLink
          {...email}
          className="inline-flex items-center gap-2.5 rounded-[10px] bg-ink px-6 py-[15px] text-base font-semibold text-white transition-colors hover:bg-accent"
        >
          <Icon name="mail" />
          Email me
        </EmailLink>
        {linkedin && (
          <a href={linkedin} className={outlineButton}>
            LinkedIn
          </a>
        )}
        <a href={github} className={outlineButton}>
          GitHub
        </a>
      </div>

      {/* The layout's script replaces this with the real address. */}
      <p className="text-[15px] text-muted" data-email-text data-email-user={email.user} data-email-domain={email.domain}>
        {email.user} [at] {email.domain}
      </p>
    </div>
  );
}
