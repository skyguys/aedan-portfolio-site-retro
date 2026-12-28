

interface SectionProps {
  children: React.ReactNode
  className?: string
  color?: "green" | "yellow" | "red" | "none"
  margin?: boolean
  padding?: boolean
  border?: boolean
}

export default function Section({ 
  children,
  className,
  color = "green",
  margin = false,
  padding = false,
  border = false }
: SectionProps) {

  let marginClass = "mt-4";
  let paddingClass = "p-4";
  let borderClass = `border-2 border-${color} border-dashed`
  let colorClass = `text-${color}`
  if (!margin) {
    marginClass = "";
  }
  if (!padding) {
    paddingClass = "";
  }
  if (!border) {
    borderClass = "";
  }
  if (!color) {
    colorClass = "";
  }

  return (
  <div className={`${className} ${marginClass} ${paddingClass} ${borderClass} ${colorClass}`}>
    {children}
  </div>
  )
}

