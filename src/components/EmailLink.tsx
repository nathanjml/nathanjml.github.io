import type { ReactNode } from 'react';

interface EmailLinkProps {
  user: string;
  domain: string;
  className?: string;
  children: ReactNode;
}

/**
 * A link that opens the visitor's mail app.
 * The address is stored in two pieces and joined by a small script in the
 * layout, so scrapers that scan pages for "mailto:" or "name@host" miss it.
 * Without JavaScript the link goes to the Contact section instead.
 */
export function EmailLink({ user, domain, className, children }: EmailLinkProps) {
  return (
    <a href="/#contact" data-email-user={user} data-email-domain={domain} className={className}>
      {children}
    </a>
  );
}
