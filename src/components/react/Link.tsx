

interface LinkProps{
  children: ReactNode;
  className?: string;
  href?: string;
  newTab?: boolean;
}

export default function Link({ children, className = "", href = "", newTab = false}: LinkProps){
  
  let target="";
  if (newTab){
    target="_blank";
  }
  
  return (
    <a
      className={`text-red underline hover:text-green ${className}`}
      href={href}
      target={target}
    >
      {children}
    </a>
  )
}

