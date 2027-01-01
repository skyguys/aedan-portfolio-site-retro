
import { Navlink } from "@components/react/Navlink";
import { getUrl } from "@lib/urls";
import { useEffect, useRef } from "react";

interface NavbarProps {
  currentPath: string;
}

export function Navbar({currentPath}: NavbarProps) {
  const normalizedPath = currentPath.replace(/\/$/, "");
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const navs = document.getElementsByClassName("navlink");
    for (const nav of navs){
      if (nav.classList.contains("text-yellow")){
        const x = nav.getBoundingClientRect().left;
        container.current?.scrollBy({
          left: x-20,
          behavior: "smooth"
        })
        break;
      }
    }
  }, [])

  return (
    // <div ref={container} className="w-full sticky top-0 overflow-x-auto bg-dark-green z-1000 border-b-2 border-dashed border-green">
    <div ref={container} className="w-full overflow-x-auto bg-dark-green z-1000 border-b-2 border-dashed border-green">
      <nav className="flex w-max min-w-full flex-row gap-x-4 gap-y-2 md:gap-8 py-4 whitespace-nowrap">
        <Navlink className="navlink" normalizedPath={normalizedPath} link={getUrl("/")} text="/home" />
        <Navlink className="navlink" normalizedPath={normalizedPath} link={getUrl("/portfolio")} text="/portfolio" />
        <Navlink className="navlink" normalizedPath={normalizedPath} link={getUrl("/photography")} text="/photography" />
        <Navlink className="navlink" normalizedPath={normalizedPath} link={getUrl("/blog")} text="/blog" />
        <Navlink className="navlink" normalizedPath={normalizedPath} link={getUrl("/contact")} text="/contact" />
      </nav>
    </div>

  )
}