import React from "react";
import Link from "../react/Link";

interface MdxLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children?: React.ReactNode;
}

// This wrapper is needed for MDX files to map a -> Link
export default function MdxLink({
  href,
  children,
  target,
  className,
}: MdxLinkProps) {

  return (
    <Link href={href} className={className} newTab={true}>
      {children}
    </Link>
  );
}
