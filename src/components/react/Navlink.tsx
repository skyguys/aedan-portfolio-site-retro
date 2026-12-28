import Link from "./Link";

interface NavlinkProps {
  link: string;
  text: string;
  normalizedPath: string;
}

function getLinkClass(normalizedPath: string, path: string): string {
  const normalizedPathSplit = normalizedPath.split('/')
  // home page default (/)
  let isActive = normalizedPath === path.replace(/\/$/, "");
  if (normalizedPathSplit.length > 1){
    // other pages (/ x / y / z)
    // console.log(normalizedPath.split('/'), path.replace(/\/$/, ""))
    // console.log('/' + normalizedPath.split('/')[normalizedPathSplit.length-1], import.meta.env.BASE_URL)
    // console.log('/' + normalizedPath.split('/')[normalizedPathSplit.length-1] === import.meta.env.BASE_URL)
    // worst code ive ever written
    console.log(normalizedPathSplit, path.replace(/\/$/, ""));
    for (let i = 1; i < normalizedPathSplit.length; i++){
      const page = normalizedPathSplit[i];
      if ('/' + page === path.replace(/\/$/, "")){
        isActive = true;
        break;
      }
    }
    // help
    if (normalizedPath === import.meta.env.BASE_URL && path.replace(/\/$/, "").length === 0){
      isActive=true;
    }
    // isActive = (
    //   '/' + normalizedPath.split('/')[normalizedPathSplit.length-1] === path.replace(/\/$/, "") 
    //   || '/' + normalizedPath.split('/')[normalizedPathSplit.length-1] === import.meta.env.BASE_URL && path.replace(/\/$/, "").length === 0);
  }

  return isActive ? 'text-yellow font-bold underline' : 'text-red';
}

export function Navlink({link, text, normalizedPath}: NavlinkProps) {
  const depth = link.split('/').length

  return (
    <Link 
      className={`${getLinkClass(normalizedPath, '/' + link.split('/')[depth-1])} hover:underline text-xl`} 
      href={link}
    >
      <h3>
        {text}
      </h3>
    </Link>
  )
}