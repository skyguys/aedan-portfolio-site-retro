
import type { GetImageResult } from "astro";
import { useEffect, useRef, useState } from "react";
import SkeletonImage from "./SkeletonImage";
import Section from "@components/astro/Section.astro";

export interface ImageWindowProps {
  images: (GetImageResult & {alt: string, id: string})[];
}



export default function ImageWindow({ images }: ImageWindowProps) {

  const [currentImage, setCurrentImage] = useState(0);
  const [currentImageSrc, setCurrentImageSrc] = useState(images[0].id);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    // Clean up listener when the component unmounts
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalOpen]);

  function modalControls(download: boolean = false, close: boolean = false) {

    return (
      <div className="border-2 shrink-0 flex flex-row justify-between p-1 ">
        <div>
          <span className="truncate">{currentImageSrc}</span>
        </div>
        <div>
          <button
            onClick={() => updateIndex(true)}
          >
            <span
              className="cursor-pointer text-xl text-yellow text-right  hover:bg-green hover:text-dark-green">&lt;&lt;
            </span>
          </button>
          <button
            onClick={() => {updateIndex(false)}}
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
            onClick={() => {setModalOpen(false)}}
          >
            <span className="ml-2 cursor-pointer text-xl text-yellow text-right hover:bg-green hover:text-dark-green">XX</span>
          </button>}
        </div>
      </div>
    )
  }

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
    <div className="h-full relative">
    <div className="h-full w-full flex flex-col min-h-0">
      {modalControls()}
      <div className="border-2 h-full w-full relative overflow-hidden">
        {images.map((image, index) => (
          currentImage === index && (
            <button
              className="cursor-pointer h-full w-full relative"
              onClick={() => {setModalOpen(true), console.log("clicked")}}
            >
              <SkeletonImage
                key={index}
                className="absolute inset-0 w-full h-full object-cover"
                src={image.src}
                srcSet={image.srcSet.attribute}
                alt={image.alt}
                loading="eager"
              />
            </button>
          )
        ))}
      </div>
    </div>
    {modalOpen && 
    <div className="fixed w-full h-full inset-0 z-100">
      <div className="w-full h-full bg-dark-green/80 flex flex-col">
        <div className="flex w-full h-full items-center justify-center">
          {images.map((image, index) => (
            currentImage === index && (

              <div className="w-9/10 flex flex-col h-4/5">
                {modalControls(false, true)}
                <div
                  className="border-2 border-green w-full flex-1 p-4"
                >
                  <SkeletonImage
                    key={index}
                    className="absolute inset-0 w-full h-full object-contain"
                    src={image.src}
                    srcSet={image.srcSet.attribute}
                    alt={image.alt}
                    loading="eager"
                  >
                  </SkeletonImage>
                </div>
                <div className="border-2 border-green p-4">
                  <span>
                    {image.alt}
                  </span>
                </div>
              </div>
            )
          ))}
        </div>

      </div>
    </div>}
  </div>)}