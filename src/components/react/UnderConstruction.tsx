
import { easterEgg } from "@stores/featureStore";
import { useStore } from '@nanostores/react';
import { getUrl } from "@lib/urls";

export default function UnderConstruction() {

  const enabled = useStore(easterEgg);

  return (
    <div>
      {enabled ? (
        <div className="flex justify-center w-full">
          <img className="w-40" width="400" height="125" src={`${getUrl('/under-construction.gif')}`} alt="test123" />
        </div>
      ) : (
        <h2 className="text-2xl text-center border-2 text-yellow border-dash p-4 border-yellow">
          UNDER CONSTRUCTION
        </h2>
      )}
    </div>
  )
}
