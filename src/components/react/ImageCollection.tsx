
import type { GetImageResult } from "astro";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import SkeletonImage from "./SkeletonImage";
import Section from "./Section";

export interface ImageCollectionProps {
  images: (GetImageResult & {alt: string, id: string})[];
  type?: 'single' | 'gallery'
}

export default function ImageCollection({ images, type='single'}: ImageCollectionProps) {

  const [currentImage, setCurrentImage] = useState(0);
  const [currentImageSrc, setCurrentImageSrc] = useState(images[0].id);
  const [modalOpen, setModalOpen] = useState(false);
  const left = useRef<HTMLButtonElement>(null);
  const right = useRef<HTMLButtonElement>(null);

  const swipeThreshold = 80;
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);


  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalOpen(false);
      }

      // for some reason calling updateindex doesnt work
      if (event.key === 'ArrowLeft' && modalOpen && left.current){
        left.current.click();
      }
      if (event.key === 'ArrowRight' && modalOpen && right.current){
        right.current.click()
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    // Clean up listener when the component unmounts
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalOpen]);

  function updateIndex(increment: boolean){
    let index = currentImage;
    if (increment){
      index += 1;
    } else{
      index -= 1;
    }

    if (index === images.length){
      index = 0;
    } else if (index === -1){
      index = images.length-1
    }

    setCurrentImage(index);
    setCurrentImageSrc(images[index].id);
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>){
    setTouchStart(event.targetTouches[0].clientX);
    setTouchEnd(null);
  }

  function handleTouchMove(event: TouchEvent<HTMLDivElement>){
    setTouchEnd(event.targetTouches[0].clientX);
  }

  function handleTouchEnd(){
    if (touchStart == null || touchEnd == null || Math.abs(touchEnd - touchStart) < swipeThreshold){
      return;
    } 

    if (touchEnd - touchStart < 0 && left.current){
      left.current.click();
    } else if (right.current){
      right.current.click();
    }
  }

  function modalControls(
    {imageName = currentImageSrc, controls = true, download = false, close = false} = {})
  {

    return (
      <div className="border-2 group-hover:border-yellow group-hover:text-yellow shrink-0 flex flex-row justify-between p-1 ">
        <div className="truncate">
          <span className="w-full">{controls && images.length > 1 ? `${currentImage+1}/${images.length} : `: ""}{imageName}</span>
        </div>
        <div className="flex flex-row">
          {controls && images.length > 1 && <>
          <button
            ref={left}
            onClick={() => {updateIndex(false)}}
            aria-label="Previous Image"
          >
            <span
              className="cursor-pointer text-xl text-yellow text-right  hover:bg-green hover:text-dark-green">&lt;&lt;
            </span>
          </button> 
          <button
            ref={right}
            onClick={() => {updateIndex(true)}}
            aria-label="Next Image"
          >
            <span className="cursor-pointer text-xl text-yellow  text-right  hover:bg-green hover:text-dark-green">&gt;&gt;</span>
          </button> </>}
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
            aria-label="Close"
            onClick={() => {setModalOpen(false)}}
          >
            <span className="ml-2 cursor-pointer text-xl text-yellow text-right hover:bg-green hover:text-dark-green">XX</span>
          </button>}
        </div>
      </div>
    )
  }

  function imageWindow(){
    return (
      <div 
        onTouchStart={(event) => handleTouchStart(event)} 
        onTouchMove={(event) => handleTouchMove(event)}
        onTouchEnd={() => handleTouchEnd()} 
        className="h-full w-full flex flex-col min-h-0 group"
      >
        {modalControls()}
        <div className="border-2 group-hover:border-yellow h-full w-full relative overflow-hidden">
          {images.map((image, index) => (
            currentImage === index && (
              <button
                key={index}
                className="cursor-pointer h-full w-full relative"
                onClick={() => {setModalOpen(true)}}
              >
                <SkeletonImage
                  className={`relative w-full h-full object-cover`}
                  src={image.src}
                  srcSet={image.srcSet.attribute}
                  alt={image.alt}
                  width={image.attributes.width}
                  height={image.attributes.height}
                  loading="eager" 
                />
              </button>
            )
          ))}
        </div>
      </div>
    )
  }

  function imageGallery(){
    return (
      <div className="flex flex-row flex-wrap gap-4">
        {images.map((image, index) => {
          return (
          <div 
            key={index}
            className="flex-[1_0_fit-content] group"
          >  
            {modalControls({imageName: images[index].id, controls: false})}
          
            <div className="border-2 group-hover:border-yellow" >
              <button
                className="w-full h-full  group-hover:cursor-pointer"
                onClick={() => {setCurrentImage(index); setModalOpen(true)}}
              >
                <SkeletonImage
                  className="object-cover relative w-full h-50 md:h-55 lg:h-70"
                  src={image.src}
                  srcSet={image.srcSet.attribute}
                  alt={image.alt}
                  width={image.attributes.width}
                  height={image.attributes.height}
                  loading="lazy"
                />
              </button>
            </div>
          </div>
          )
        })}
      </div>
    )
  }

  function imageModal(){
    return (
    <div 
      onTouchStart={(event) => handleTouchStart(event)} 
      onTouchMove={(event) => handleTouchMove(event)}
      onTouchEnd={() => handleTouchEnd()} 
      className="fixed w-full h-full inset-0 z-2000"
    >
      <div className="w-full h-full bg-dark-green/95 flex flex-col z-10">
        <div className="flex w-full h-full items-center justify-center">
          {images.map((image, index) => (
            currentImage === index && (

              <div
                key={index}
                className="w-9/10 flex flex-col h-4/5"
              >
                {modalControls({close: true})}
                <div
                  className="border-2 border-green w-full flex-1 p-2 md:p-4"
                >
                  <SkeletonImage
                    className="absolute inset-0 w-full h-full object-contain"
                    src={image.src}
                    srcSet={image.srcSet.attribute}
                    alt={image.alt}
                    width={image.attributes.width}
                    height={image.attributes.height}
                    loading="eager"
                  >
                  </SkeletonImage>
                </div>
                <div className="border-2 border-green p-2 md:p-4">
                  <span>
                    {image.alt}
                  </span>
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </div>
    )
  }

  return (
    <div className="h-full relative">
    {type === 'single' && imageWindow()}
    {type === 'gallery' && imageGallery()}
    {modalOpen && imageModal()}
  </div>)}