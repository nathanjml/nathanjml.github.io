interface ProfileLinksProps {
  github: string;
  /** Empty string hides the link. */
  linkedin: string;
}

const link = 'px-3 py-3.5 text-base font-semibold text-body transition-colors hover:text-accent';

/**
 * LinkedIn and GitHub as plain text links, for a row of buttons. The two stay together: beside
 * the buttons on a wide screen, on a row of their own on a phone.
 */
export function ProfileLinks({ github, linkedin }: ProfileLinksProps) {
  return (
    <span className="-ml-3 flex basis-full sm:ml-0 sm:basis-auto">
      {linkedin && (
        <a href={linkedin} className={link}>
          LinkedIn
        </a>
      )}
      <a href={github} className={link}>
        GitHub
      </a>
    </span>
  );
}
