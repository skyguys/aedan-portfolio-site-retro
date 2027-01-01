
// export const IMAGES = import.meta.glob<{ default: ImageMetadata }>(
//   '/src/assets/*.{jpeg,jpg,png,gif}'
// );

import { getImage } from "astro:assets";
import { getEntry } from "astro:content";

// export interface Image{
//   src: ImageMetadata | Promise<{ default: ImageMetadata }>;
//   alt: string,
// }

// const imagePath = '/src/assets'
// async function getImageSrc(image: str){
//   return await IMAGES[`${imagePath}/${image}`]()
// }

// export const IMAGE_MAP: Map<string, Image> = new Map([
//   ["aedan.jpg", {src: getImageSrc("aedan.jpg"), alt: "A portrait of Aedan."}]
// ])

export async function loadAstroImages(imageKeys: string[]){
  const images = await Promise.all(imageKeys.map(async (imageKey) => {
    const image = await getEntry("siteImages", imageKey);
    if (image == undefined) {
      throw Error(
        `Image id ${imageKey} passed to ImageWindow component is invalid.`,
      );
    }
    const optimizedImage = await getImage({src: image.data.src, format: image.data.src.format, widths: [400, 800, 1200, 1600]})
    // console.log(optimizedImage);
    return {...optimizedImage, alt: image.data.alt, id: image.data.id};
  }))
  return images;
}

export async function loadOgImage(imageKey: string){
  const image = await getEntry("siteImages", imageKey);
  if (image == undefined) {
    throw Error(
      `Image id ${image} passed to ImageWindow component is invalid.`,
    );
  }
  const optimizedImage = await getImage({src: image.data.src, format: 'jpeg', width: 1200, height: 630})
  // console.log(optimizedImage);
  return {...optimizedImage, alt: image.data.alt, id: image.data.id};
}
