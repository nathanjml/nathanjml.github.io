import { EmailLink } from './EmailLink';
import { Icon } from './Icon';
import { ProfileLinks } from './ProfileLinks';

interface ContactProps {
  intro: string;
  email: { user: string; domain: string };
  github: string;
  /** Empty string hides the link. */
  linkedin: string;
}

/** Last section of the home page: the ways to get in touch. */
export function Contact({ intro, email, github, linkedin }: ContactProps) {
  return (
    <div className="flex flex-col gap-6">
      <p className="max-w-[44rem] text-base leading-[1.6] text-body">{intro}</p>

      <div className="flex flex-wrap items-center gap-3">
        <EmailLink
          {...email}
          className="inline-flex items-center gap-2.5 rounded-[10px] bg-ink px-6 py-[15px] text-base font-semibold text-white transition-colors hover:bg-accent"
        >
          <Icon name="mail" />
          Email me
        </EmailLink>
        <ProfileLinks github={github} linkedin={linkedin} />
      </div>

      {/* The layout's script replaces this with the real address. */}
      <p className="text-sm text-muted" data-email-text data-email-user={email.user} data-email-domain={email.domain}>
        {email.user} [at] {email.domain}
      </p>
    </div>
  );
}
