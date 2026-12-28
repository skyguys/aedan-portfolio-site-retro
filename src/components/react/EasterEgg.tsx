import { easterEgg } from "@stores/featureStore";

export default function EasterEgg(){
  return (
    <div className="m-2 group w-fit">
      <button
        onClick={() => {easterEgg.set(!easterEgg.get()); console.log(easterEgg.get())}}
        className="text-green group-hover:text-yellow group-hover:cursor-pointer text-center"
      >
        <span>???</span>
      </button>   
    </div> 
  )
}