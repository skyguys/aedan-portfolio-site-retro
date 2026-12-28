import type { GetImageResult } from "astro";

export function modalControls(
    currentImageSrc: string,
    images: (GetImageResult & {alt: string, id: string})[],
    currentImage: number,
    nextPrevFunction: Function,
    closeFunction: Function,
    download: boolean = false,
    close: boolean = false) 
  {

    return (
      <div className="border-2 shrink-0 flex flex-row justify-between p-1 ">
        <div>
          <span className="truncate">{currentImageSrc}</span>
        </div>
        <div>
          <button
            onClick={() => nextPrevFunction(true)}
          >
            <span
              className="cursor-pointer text-xl text-yellow text-right  hover:bg-green hover:text-dark-green">&lt;&lt;
            </span>
          </button>
          <button
            onClick={() => {nextPrevFunction(false)}}
          >
            <span className="cursor-pointer text-xl text-yellow  text-right  hover:bg-green hover:text-dark-green">&gt;&gt;</span>
          </button>
          {download && <button
            onClick={() => {
              const link = document.createElement('a');
              link.href = images[currentImage].src;
              // Empty, not a filename: the browser takes the name from the URL, which
              // is the hashed asset the lightbox is actually showing.
              link.download = images[currentImage].id;
              link.click();
            }}  
          >
            <span className="cursor-pointer text-xl text-yellow text-right hover:bg-green hover:text-dark-green">\/</span>
          </button>}
          {close && <button
            onClick={() => {closeFunction(false)}}
          >
            <span className="ml-2 cursor-pointer text-xl text-yellow text-right hover:bg-green hover:text-dark-green">XX</span>
          </button>}
        </div>
      </div>
    )
  }