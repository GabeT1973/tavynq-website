import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import { ArrowUp } from "lucide-react"
import { prefersReducedMotion } from "@/lib/scroll"
import { cn } from "@/lib/utils"

// Floating "Back to top" button for long pages (the homepage is ~16 screens on a phone).
// Shows after 1.5 screens of scrolling. Hidden while the Calendly booking calendar is under
// its corner, so it never sits on top of time slots (the embed itself is untouched).

// The corner the button occupies (bottom-right, ~80px square incl. its margin).
const CORNER = 80

export function BackToTop() {
  const location = useLocation()
  const [pastThreshold, setPastThreshold] = useState(false)
  const [calendarInView, setCalendarInView] = useState(false)

  useEffect(() => {
    let frame = 0
    function update() {
      frame = 0
      setPastThreshold(window.scrollY > window.innerHeight * 1.5)
      // Hide only while the booking calendar actually sits under the button's corner.
      const calendar = document.querySelector('#book [aria-label="Booking calendar"]')
      const r = calendar?.getBoundingClientRect()
      setCalendarInView(
        !!r &&
          r.top < window.innerHeight &&
          r.bottom > window.innerHeight - CORNER &&
          r.right > window.innerWidth - CORNER,
      )
    }
    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [location.pathname])

  const visible = pastThreshold && !calendarInView

  function handleClick() {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })
    // Keyboard users go back to the top too (the logo/home link is the first thing there).
    document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true })
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={cn(
        "fixed bottom-4 right-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/90 text-gray-700 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.25)] backdrop-blur transition-[opacity,transform,color,border-color] duration-200 hover:border-blue-600/40 hover:text-blue-600 md:bottom-6 md:right-6 motion-reduce:transition-none dark:border-white/15 dark:bg-gray-900/90 dark:text-gray-200 dark:hover:border-blue-400/40 dark:hover:text-blue-400",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
      )}
    >
      <ArrowUp aria-hidden="true" className="h-4 w-4" />
    </button>
  )
}
