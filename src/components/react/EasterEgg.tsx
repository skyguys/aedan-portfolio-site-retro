import { easterEgg, visitorCount } from "@stores/featureStore";
import { useEffect, useState } from "react";

interface VisitorData {
  status: number;
  data: { count: number } | undefined;
}

// TO THE CURIOUS BUNCH
// yes, you can poll this api and absolutely mess up my view count.
// that wouldn't be very nice so please don't do that :)

const api = "https://aedan-webcounter.fastapicloud.dev/count"

async function getVisitorCount(): Promise<VisitorData> {
  const response = await fetch(api,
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
  await fetch(api,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
    });
}

export default function EasterEgg(){
  const [numVisitors, setNumVisitors] = useState("");

  async function pollAPI(SESSION_KEY: string){
    if (!sessionStorage.getItem(SESSION_KEY)) {
      // has not visited the webpage
      const data = await getVisitorCount();

      if (data.status !== 200) {
        // user has somehow exceeded api- use cached value
        setNumVisitors(visitorCount.get());
      }
      else {
        // Save value
        sessionStorage.setItem(SESSION_KEY, 'true');

        const count = data.data!.count;
        setNumVisitors(count.toString())
        visitorCount.set(count.toString());
        await updateVisitorCount();
      }
    } else {
      // use cached value
      setNumVisitors(visitorCount.get());
    }
  }
  
  useEffect(() => {
    const fetchVisitorCount = async () => {
      const SESSION_KEY = 'has_visited';

      try {
        pollAPI(SESSION_KEY);
      } catch (error) {
        console.error("Error fetching visitor count:", error);
      }
    };

    fetchVisitorCount();
  }, [])

  return (
    <div className="m-2 w-full flex justify-between">
      <span className="text-green">
        You are visitor #{numVisitors}!
      </span>
      <button
        onClick={() => {easterEgg.set(!easterEgg.get());}}
        className="text-green hover:text-yellow hover:cursor-pointer text-center"
      >
        <span>???</span>
      </button>   
    </div> 
  )
}