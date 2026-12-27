

interface LinkProps{
  children: ReactNode;
  className?: string;
  href?: string;
  newTab?: boolean;
  underline?: boolean;
}

export default function Link({ children, className = "", href = "", newTab = false, underline = true}: LinkProps){
  
  let target="";
  if (newTab){
    target="_blank";
  }
  
  return (
    <a
      className={`text-red ${underline ? "underline" : ""} hover:text-green ${className}`}
      href={href}
      target={target}
    >
      {children}
    </a>
  )
}

