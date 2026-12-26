
// export const IMAGES = import.meta.glob<{ default: ImageMetadata }>(
//   '/src/assets/*.{jpeg,jpg,png,gif}'
// );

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