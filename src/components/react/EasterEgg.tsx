import { easterEgg } from "@stores/featureStore";

export default function EasterEgg(){
  return (
    <div className="m-2">
      <button
        onClick={() => {easterEgg.set(!easterEgg.get()); console.log(easterEgg.get())}}
        className="text-green text-center w-full"
      >
        <p>???</p>
      </button>   
    </div> 
  )
}