
interface YouTubeLinkProps{
  href: string
}

export default function YoutubeLink({href}: YouTubeLinkProps) {

  return (
    <iframe
      className="w-full h-full"
      src={`https://www.youtube.com/embed/${href.split("v=").at(-1)}`}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    ></iframe>
  );
}