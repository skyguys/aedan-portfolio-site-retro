
import { useState, useEffect } from "react";
import { Navlink } from "@components/react/Navlink";
import { getUrl } from "@lib/urls";

interface NavbarProps {
  currentPath: string;
}

async function getVisitorCount(): Promise<string>{
  const visitorCountFromApi = await fetch("https://httpbin.org/anything", 
    {
      method: "POST",
      headers: {
        "Content-Type": "applicaiton/json"
      },
      body: JSON.stringify({ count: "123"})
    });
  const data = await visitorCountFromApi.json();

  return data["json"]["count"];
}

export function Navbar({currentPath}: NavbarProps) {
  const [visitorCount, setVisitorCount] = useState("...");
  const headerString = "aedanmagsombol.com aedanmagsombol.com ";

  // useEffect(() => {
    
  //   // const data = await getVisitorCount();
  //   const data = "123";
  //   setVisitorCount(data);
  // }, []);

  const normalizedPath = currentPath.replace(/\/$/, "");

  return (
    <div>
      <div className="md:h-15 w-full flex flex-col md:gap-4 md:flex-row justify-between ">
        <a href={getUrl("/")} className="group w-full h-12 md:w-2/3 relative overflow-hidden">
          <h1 className="group-hover:text-yellow scroll-first text-green absolute whitespace-pre text-3xl font-bold italic">
            {headerString}
          </h1>
          <h1 className="group-hover:text-yellow scroll-second text-green absolute whitespace-pre text-3xl font-bold italic">
            {headerString}
          </h1>
        </a>

        <h4 className="w-full md:w-1/3 mb-2 md:mb-0 text-green text-lg italic">
          You are visitor number {visitorCount}!
        </h4>
      </div>   
      <nav className="flex flex-row flex-wrap gap-x-4 gap-y-2 md:gap-8">
        <Navlink className="" normalizedPath={normalizedPath} link={getUrl("/")} text="/home" />
        <Navlink className="" normalizedPath={normalizedPath} link={getUrl("/portfolio")} text="/portfolio" />
        <Navlink className="" normalizedPath={normalizedPath} link={getUrl("/photography")} text="/photography" />
        <Navlink className="" normalizedPath={normalizedPath} link={getUrl("/blog")} text="/blog" />
        <Navlink className="" normalizedPath={normalizedPath} link={getUrl("/contact")} text="/contact" />
      </nav>
    </div>
  )
}