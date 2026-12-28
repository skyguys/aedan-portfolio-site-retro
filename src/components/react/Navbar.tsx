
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
        <div className="w-full h-12 md:w-2/3 relative overflow-hidden">
          <h1 className="scroll-first text-green absolute whitespace-pre text-3xl font-bold italic">
            {headerString}
          </h1>
          <h1 className="scroll-second text-green absolute whitespace-pre text-3xl font-bold italic">
            {headerString}
          </h1>
        </div>

        <h4 className="w-full md:w-1/3 text-green text-lg italic">
          You are visitor number {visitorCount}!
        </h4>
      </div>   
      <nav className="flex flex-col md:flex-row md:gap-8">
        <Navlink normalizedPath={normalizedPath} link={getUrl("/")} text="/home" />
        <Navlink normalizedPath={normalizedPath} link={getUrl("/portfolio")} text="/portfolio" />
        <Navlink normalizedPath={normalizedPath} link={getUrl("/photography")} text="/photography" />
        <Navlink normalizedPath={normalizedPath} link={getUrl("/blog")} text="/blog" />
        <Navlink normalizedPath={normalizedPath} link={getUrl("/contact")} text="/contact" />
      </nav>
    </div>
  )
}