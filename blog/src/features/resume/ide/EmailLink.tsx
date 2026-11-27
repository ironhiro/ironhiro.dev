import { useEffect, useState } from 'react';
import type { EmailParts } from '../../../types/resume';

export interface EmailLinkProps {
  email: EmailParts;
  className?: string;
}

/** Joins the address only in the browser so it never sits whole in the HTML. */
export function EmailLink({ email, className }: EmailLinkProps) {
  const [address, setAddress] = useState<string | null>(null);
  useEffect(() => setAddress(`${email.user}@${email.domain}`), [email.user, email.domain]);
  if (!address) return <span className={className}>메일 (JavaScript 필요)</span>;
  return <a className={className} href={`mailto:${address}`}>{address}</a>;
}
