
import type { GetImageResult } from "astro";
import { useRef, useState } from "react";
import SkeletonImage from "./SkeletonImage";

export interface ImageWindowProps {
  images: (GetImageResult & {alt: string, id: string})[];
}

export default function ImageWindow({ images }: ImageWindowProps) {

  const [currentImage, setCurrentImage] = useState(0);
  const [currentImageSrc, setCurrentImageSrc] = useState(images[0].id);

  function updateIndex(increment: boolean){
    let temp = currentImage 
    if (increment){
      temp = currentImage+1;
    } else{
      temp = currentImage-1;
    }

    if (temp === images.length){
      temp=0;
    } else if (temp === -1){
      temp=images.length-1
    }

    setCurrentImage(temp);
    setCurrentImageSrc(images[temp].id);
  }

  

  return (
    <div className="h-full w-full flex flex-col min-h-0">
      <div className="border-2 shrink-0 flex flex-row justify-between p-1 ">
        <div>
          <p className="truncate">{currentImageSrc}</p>
        </div>
        <div>
          <button
            onClick={() => updateIndex(true)}
          >
            <p 
              className="text-xl text-yellow text-right  hover:bg-green hover:text-dark-green">&lt;&lt;
            </p>
          </button>
          <button
            onClick={() => {console.log("test"); updateIndex(false)}}
          >
            <p className="text-xl text-yellow  text-right  hover:bg-green hover:text-dark-green">&gt;&gt;</p>
          </button>
        </div>
      </div>
      <div className="border-2 h-full w-full relative overflow-hidden">
        {images.map((image, index) => (
          currentImage === index && (
            <SkeletonImage
              key={index}
              className="absolute inset-0 w-full h-full object-cover"
              src={image.src}
              srcSet={image.srcSet.attribute}
              alt={image.alt}
              loading="eager"
            />
          )
        ))}
    </div>
  </div>)}