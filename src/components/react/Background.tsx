import { useStore } from "@nanostores/react";
import { useEffect, useState } from "react";
import { easterEgg } from "@stores/featureStore";

export default function Background({}: BackgroundInterface) {
  const enabled = useStore(easterEgg);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
    <div
      className={`w-full h-full absolute z-0 ${
        mounted && enabled
          ? "bg-[url('/carpet4.jpg')] bg-repeat"
          : ""
      }`}
    />
    </>
  );
}