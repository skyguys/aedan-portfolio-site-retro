import { getUrl } from "@lib/urls";
import { useEffect, useState } from "react";
import { visitorCount } from "@stores/featureStore";
import { useStore } from "@nanostores/react";

interface VisitorData {
  status: number;
  data: { count: number } | undefined;
}

async function getVisitorCount(): Promise<VisitorData> {
  const response = await fetch("http://127.0.0.1:8000/count",
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      },
    });
  const data = await response.json()
  return { status: response.status, data: data }
}

async function updateVisitorCount() {
  await fetch("http://127.0.0.1:8000/count",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
    });
}


export default function Header() {

  const [visitorCountState, setVisitorCountState] = useState("");
  const headerString = "aedanmagsombol.com aedanmagsombol.com ";



  useEffect(() => {
    const fetchVisitorCount = async () => {
      const SESSION_KEY = 'has_visited';

      try {

        if (!sessionStorage.getItem(SESSION_KEY)) {
          // has not visited the webpage
          const data = await getVisitorCount();

          if (data.status !== 200) {
            // user has somehow exceeded api- use cached value
            setVisitorCountState(visitorCount.get());
          }
          else {
            // Save value
            sessionStorage.setItem(SESSION_KEY, 'true');

            const count = data.data!.count;
            setVisitorCountState(count.toString())
            visitorCount.set(count.toString());
            await updateVisitorCount();
          }
        } else {
          // use cached value
          setVisitorCountState(visitorCount.get());
        }
      } catch (error) {
        console.error("Error fetching visitor count:", error);
      }
    };
    fetchVisitorCount();
  }, [])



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
        You are visitor 
        {visitorCountState !== '' && 
          <span> #{visitorCountState}!</span>}
      </h4>
    </header>
  )
}