
import { easterEgg } from "@stores/featureStore";
import { useStore } from '@nanostores/react';

export function UnderConstruction() {

  const enabled = useStore(easterEgg);

  return (
    <div>
      {enabled ? (
        <img src="/under-construction.gif" alt="test123" />
      ) : (
        <h2 className="text-2xl text-center border-2 text-yellow border-dash p-4 border-yellow">
          -- UNDER CONSTRUCTION --
        </h2>
      )}
    </div>
  )
}
