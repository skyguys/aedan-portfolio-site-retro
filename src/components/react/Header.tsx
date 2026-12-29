import { getUrl } from "@lib/urls";


export default function Header() {

  const headerString = "aedanmagsombol.com aedanmagsombol.com aedanmagsombol.com ";

  return (
    <header className="md:h-10 w-full flex gap-4 flex-row justify-between ">
      <a href={getUrl("/")} className="group flex-1 h-10 relative overflow-hidden">
        <h1 className="group-hover:text-yellow scroll-first text-green absolute whitespace-pre text-3xl font-bold italic">
          {headerString}
        </h1>
        <h1 className="group-hover:text-yellow scroll-second text-green absolute whitespace-pre text-3xl font-bold italic">
          {headerString}
        </h1>
      </a>
      <h2 className="text-green text-bold text-2xl flex items-center">
        /a
      </h2>
    </header>
  )
}