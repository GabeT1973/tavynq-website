import type { MouseEvent, ReactNode } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { scrollToId } from "@/lib/scroll"

// Link to a homepage section (e.g. "pricing") that works from any page: on the homepage it
// smooth-scrolls (even if the URL already has that #hash), elsewhere it navigates to /#id and
// the homepage scrolls there itself.
export function SectionLink({
  id,
  className,
  children,
  onNavigate,
  ...props
}: {
  id: string
  className?: string
  children: ReactNode
  onNavigate?: () => void
  "aria-current"?: "location" | undefined
  "data-section"?: string
}) {
  const location = useLocation()
  const navigate = useNavigate()

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    // Let ctrl/cmd/shift/middle clicks open a new tab as usual.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
    event.preventDefault()
    onNavigate?.()
    if (location.pathname === "/") {
      scrollToId(id)
      window.history.replaceState(null, "", `#${id}`)
    } else {
      navigate(`/#${id}`)
    }
  }

  return (
    <a href={`/#${id}`} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  )
}
