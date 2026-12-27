import Link from "./Link";

interface NavlinkProps {
  link: string;
  text: string;
  normalizedPath: string;
}

function getLinkClass(normalizedPath: string, path: string): string {
  const isActive = normalizedPath === path.replace(/\/$/, "");
  return isActive ? 'text-yellow font-bold underline' : 'text-red';
}

export function Navlink({link, text, normalizedPath}: NavlinkProps) {
  return (
    <Link 
      className={`${getLinkClass(normalizedPath, link)} hover:underline text-xl`} 
      href={link}
    >
      <h3>
        {text}
      </h3>
    </Link>
  )
}