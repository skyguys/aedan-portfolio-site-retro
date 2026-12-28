import { getUrl } from "@lib/urls";
import { useState } from "react";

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


export default function Header() {


  // useEffect(() => {
    
  //   // const data = await getVisitorCount();
  //   const data = "123";
  //   setVisitorCount(data);
  // }, []);

  const [visitorCount, setVisitorCount] = useState("(wip)");
  const headerString = "aedanmagsombol.com aedanmagsombol.com ";

  return (
    <header className="md:h-10 w-full flex flex-col md:gap-4 md:flex-row justify-between ">
      <a href={getUrl("/")} className="group w-full h-10 md:w-2/3 relative overflow-hidden">
        <h1 className="group-hover:text-yellow scroll-first text-green absolute whitespace-pre text-3xl font-bold italic">
          {headerString}
        </h1>
        <h1 className="group-hover:text-yellow scroll-second text-green absolute whitespace-pre text-3xl font-bold italic">
          {headerString}
        </h1>
      </a>

      <h4 className="w-full md:w-1/3 text-green text-lg italic">
        You are visitor #{visitorCount}!
      </h4>
    </header>   
  )
}