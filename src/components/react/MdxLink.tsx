import React from 'react';
import Link from './Link';

interface MdxLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children?: React.ReactNode;
}

// This wrapper is needed for MDX files to map a -> Link
export default function MdxLink({ href, children, target, className }: MdxLinkProps) {
  return (
    <Link
      href={href}
      newTab={true}
      className={className}
    >
      {children}
    </Link>
  );
}