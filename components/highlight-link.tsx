import Image from "next/image"

interface HighlightLinkProps {
  text: string
  href?: string
  icon?: string
  iconClassName?: string
}

export function HighlightLink({
  text,
  href,
  icon,
  iconClassName = "",
}: HighlightLinkProps) {
  const content = (
    <span className="whitespace-nowrap underline decoration-[1px] decoration-foreground/30 underline-offset-4 hover:decoration-foreground/60 hover:text-foreground transition-colors">
      {icon && (
        <Image
          src={icon}
          alt=""
          width={16}
          height={16}
          className={`inline-block w-4 h-4 object-contain align-[-0.15em] mr-1.5 ${iconClassName}`}
        />
      )}
      {text}
    </span>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    )
  }

  return content
}
