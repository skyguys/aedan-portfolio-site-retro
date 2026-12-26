
import { useState, useEffect } from "react";
import { Navlink } from "@components/react/Navlink";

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
  const [visitorCount, setVisitorCount] = useState("[...]");

  useEffect(() => {
    
    // const data = await getVisitorCount();
    const data = "123";
    setVisitorCount(data);
  }, []);

  const normalizedPath = currentPath.replace(/\/$/, "");

  return (
    <div>
      <div className="flex justify-between ">
        <h1 className="text-green text-3xl font-bold italic">
          aedanmagsombol.com
        </h1>
        <h4 className="text-green text-lg italic">
          You are visitor number {visitorCount}!
        </h4>
      </div>
      <nav className="flex gap-8">
        <Navlink normalizedPath={normalizedPath} link="/" text="/home" />
        <Navlink normalizedPath={normalizedPath} link="/portfolio" text="/portfolio" />
        <Navlink normalizedPath={normalizedPath} link="/photography" text="/photography" />
        <Navlink normalizedPath={normalizedPath} link="/blog" text="/blog" />
        <Navlink normalizedPath={normalizedPath} link="/contact" text="/contact" />
      </nav>
    </div>
  )
}