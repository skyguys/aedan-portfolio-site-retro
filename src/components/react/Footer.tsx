
import { Navlink } from "@components/react/Navlink";
import cowsay from 'cowsay';
import { useState } from "react";
import Link from "./Link";
import { getUrl } from "@lib/urls";


interface FooterProps {
  currentPath: string;
}

export function Footer({ currentPath }: FooterProps) {

  const normalizedPath = currentPath.replace(/\/$/, "");
  const year = new Date().getFullYear();
  const [message] = useState(() =>
    cowsay.say({
      text: "Thanks for visiting\nmy site!",
      f: "dragon"
    })
  );


  return (
    <footer className="flex flex-col min-w-0 gap-2 md:gap-4 p-4 border-yellow border-dash border-2 overflow-hidden">
      <p className="text-yellow">
        Website made with React, Astro, TypeScript, and Tailwind. ASCII footer art
        from{" "}
        <Link
          className="text-red hover:text-green"
          href="https://github.com/piuccio/cowsay"
          newTab={true}
        >
          cowsay
        </Link>.
        &copy;Aedan Magsombol {year}.</p>
      <div className="flex flex-row flex-wrap gap-x-4 gap-y-2 md:gap-8">
        <Navlink className="" normalizedPath={normalizedPath} link={getUrl("/")} text="/home" />
        <Navlink className="" normalizedPath={normalizedPath} link={getUrl("/portfolio")} text="/portfolio" />
        <Navlink className="" normalizedPath={normalizedPath} link={getUrl("/photography")} text="/photography" />
        <Navlink className="" normalizedPath={normalizedPath} link={getUrl("/blog")} text="/blog" />
        <Navlink className="" normalizedPath={normalizedPath} link={getUrl("/contact")} text="/contact" />
      </div>
      {/* 
        remove from document flow with w-0 
        this is hard-coded but i can't really fix it 
        oh well! 
      */}
      <div className="w-0 text-yellow whitespace-pre">
        {message}
      </div>
    </footer>
  )
}