import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent as ReactPointerEvent,
} from "react"
import { Link, useLocation } from "react-router-dom"
import { ChevronDown, Menu, X } from "lucide-react"
import { BookCallLink } from "@/components/book-call-link"
import { Logo } from "@/components/logo"
import { SectionLink } from "@/components/section-link"
import { ThemeToggle } from "@/components/theme-toggle"
import { site } from "@/config/site"
import { useActiveSection, useScrolled } from "@/lib/use-active-section"
import { cn } from "@/lib/utils"

const navLinks = [
  { id: "how-it-works", label: "How it works" },
  { id: "different", label: `Why ${site.name}` },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
] as const

const sectionIds = navLinks.map((link) => link.id)
// Key the sliding nav pill uses for the "Who we help" item while on a niche page.
const WHO_KEY = "who-we-help"
const nichePaths: string[] = site.nicheList.map((niche) => niche.path)

// Closes something when a pointer goes down outside `ref` (only while `active`).
function useOutsideClick(ref: React.RefObject<HTMLElement | null>, active: boolean, onOutside: () => void) {
  useEffect(() => {
    if (!active) return
    function handlePointerDown(event: PointerEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) onOutside()
    }
    document.addEventListener("pointerdown", handlePointerDown)
    return () => document.removeEventListener("pointerdown", handlePointerDown)
  }, [ref, active, onOutside])
}

export function SiteHeader() {
  const location = useLocation()
  const isHome = location.pathname === "/"
  const onNichePage = nichePaths.includes(location.pathname)
  // The menu remembers which page it was opened on, so any navigation closes it without an
  // effect: on a new path, menuOpen is simply false.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null)
  const menuOpen = openOnPath === location.pathname
  const setMenuOpen = useCallback(
    (open: boolean) => setOpenOnPath(open ? location.pathname : null),
    [location.pathname],
  )
  const scrolled = useScrolled()
  const spied = useActiveSection(sectionIds, isHome)
  const active = onNichePage ? WHO_KEY : spied
  const solid = scrolled || menuOpen
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false)
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [menuOpen, setMenuOpen])

  const closeMenu = useCallback(() => setMenuOpen(false), [setMenuOpen])
  useOutsideClick(headerRef, menuOpen, closeMenu)

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 motion-reduce:transition-none",
        solid
          ? "border-black/[0.06] bg-white/75 shadow-[0_1px_12px_-6px_rgb(0_0_0/0.08)] backdrop-blur-xl backdrop-saturate-150 dark:border-white/[0.06] dark:bg-gray-950/70"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-screen-xl items-center justify-between gap-3 px-4 py-3.5 md:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="justify-self-start rounded-md"
          aria-label={`${site.name} home`}
        >
          <Logo />
        </Link>

        <DesktopNav active={active} />

        <div className="flex items-center gap-2 justify-self-end sm:gap-3">
          <ThemeToggle />
          <BookCallLink size="sm" className="hidden max-lg:py-3 min-[400px]:inline-flex" />
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/10 text-gray-700 transition-colors hover:border-blue-600/40 hover:text-blue-600 active:scale-95 lg:hidden dark:border-white/10 dark:text-gray-200 dark:hover:border-blue-400/40 dark:hover:text-blue-400"
          >
            {menuOpen ? <X aria-hidden="true" className="h-4 w-4" /> : <Menu aria-hidden="true" className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!menuOpen}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden motion-reduce:transition-none",
          menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <nav aria-label="Mobile" className="border-t border-black/[0.06] px-4 pb-5 pt-2 dark:border-white/[0.06]">
            <ul className="flex flex-col">
              <li>
                {/* Remounts each time the menu opens or closes, so it starts collapsed (or
                    expanded on a niche page) without syncing state in an effect. */}
                <MobileWhoWeHelp key={String(menuOpen)} currentPath={location.pathname} />
              </li>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <SectionLink
                    id={link.id}
                    onNavigate={() => setMenuOpen(false)}
                    aria-current={active === link.id ? "location" : undefined}
                    className={cn(
                      "block rounded-lg px-3 py-3 text-base transition-colors",
                      active === link.id
                        ? "bg-black/[0.04] text-gray-900 dark:bg-white/[0.06] dark:text-white"
                        : "text-gray-700 hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400",
                    )}
                  >
                    {link.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
            <BookCallLink size="lg" className="mt-3 w-full" />
            <p className="mt-3 text-center text-sm text-gray-600 dark:text-gray-400">
              Have a question first?{" "}
              <Link
                to="/contact"
                className="inline-block py-2 font-medium text-blue-700 underline underline-offset-2 dark:text-blue-400"
              >
                Ask it here
              </Link>
            </p>
          </nav>
        </div>
      </div>
    </header>
  )
}

// Mobile: "Who we help" is a simple expandable item inside the menu.
function MobileWhoWeHelp({ currentPath }: { currentPath: string }) {
  const [expanded, setExpanded] = useState(() => nichePaths.includes(currentPath))
  const panelId = useId()

  return (
    <>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((open) => !open)}
        className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-base text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400"
      >
        Who we help
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "h-4 w-4 transition-transform duration-200 motion-reduce:transition-none",
            expanded && "rotate-180",
          )}
        />
      </button>
      <ul id={panelId} hidden={!expanded} className="mb-1 ml-3 border-l border-black/[0.08] pl-2 dark:border-white/[0.1]">
        {site.nicheList.map((niche) => (
          <li key={niche.id}>
            <Link
              to={niche.path}
              aria-current={currentPath === niche.path ? "page" : undefined}
              className={cn(
                "block rounded-lg px-3 py-2.5 text-base transition-colors",
                currentPath === niche.path
                  ? "bg-black/[0.04] text-gray-900 dark:bg-white/[0.06] dark:text-white"
                  : "text-gray-700 hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400",
              )}
            >
              {niche.navLabel}
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}

// Desktop: a disclosure button with a small dropdown of links (the recommended pattern for
// site navigation - plain links, not an ARIA menu). Closes on Escape (focus returns to the
// button), on a click outside, when focus leaves it, and on navigation.
function WhoWeHelpDropdown({ active }: { active: boolean }) {
  const location = useLocation()
  // Same trick as the mobile menu: open only on the page it was opened on.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null)
  const open = openOnPath === location.pathname
  const setOpen = useCallback(
    (value: boolean) => setOpenOnPath(value ? location.pathname : null),
    [location.pathname],
  )
  const wrapperRef = useRef<HTMLLIElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  // Mouse users get hover-to-open with a short grace period on leave (so moving the pointer
  // down into the panel doesn't close it). If hover opened it, a click "pins" it open
  // instead of toggling it shut under the cursor.
  const closeTimer = useRef<number | undefined>(undefined)
  const openedByHover = useRef(false)

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  function handlePointerEnter(event: ReactPointerEvent<HTMLLIElement>) {
    if (event.pointerType !== "mouse") return
    window.clearTimeout(closeTimer.current)
    if (!open) {
      openedByHover.current = true
      setOpen(true)
    }
  }

  function handlePointerLeave(event: ReactPointerEvent<HTMLLIElement>) {
    if (event.pointerType !== "mouse" || !openedByHover.current) return
    closeTimer.current = window.setTimeout(() => setOpen(false), 200)
  }

  function handleButtonClick() {
    if (open && openedByHover.current) {
      openedByHover.current = false
      return
    }
    openedByHover.current = false
    setOpen(!open)
  }

  useEffect(() => {
    if (!open) return
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [open, setOpen])

  const close = useCallback(() => setOpen(false), [setOpen])
  useOutsideClick(wrapperRef, open, close)

  function handleBlur(event: FocusEvent<HTMLLIElement>) {
    if (!wrapperRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false)
  }

  return (
    <li
      ref={wrapperRef}
      className="relative"
      onBlur={handleBlur}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <button
        ref={buttonRef}
        type="button"
        data-section={WHO_KEY}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={handleButtonClick}
        className={cn(
          "flex items-center gap-1 rounded-full px-3.5 py-1.5 transition-colors duration-200",
          active || open
            ? "text-gray-900 dark:text-white"
            : "text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white",
        )}
      >
        Who we help
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200 motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute left-1/2 top-full z-10 w-72 -translate-x-1/2 pt-2"
      >
        <ul className="rounded-2xl border border-black/[0.06] bg-white p-1.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_16px_40px_-12px_rgb(0_0_0/0.18)] animate-in fade-in zoom-in-95 duration-150 motion-reduce:animate-none dark:border-white/[0.08] dark:bg-gray-900 dark:shadow-[0_16px_40px_-12px_rgb(0_0_0/0.7)]">
          {site.nicheList.map((niche) => (
            <li key={niche.id}>
              <Link
                to={niche.path}
                aria-current={location.pathname === niche.path ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]",
                  location.pathname === niche.path && "bg-black/[0.04] dark:bg-white/[0.06]",
                )}
              >
                <span className="block font-medium text-gray-900 dark:text-white">{niche.navLabel}</span>
                <span className="mt-0.5 block text-xs leading-snug text-gray-600 dark:text-gray-400">
                  {niche.full.charAt(0).toUpperCase() + niche.full.slice(1)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

// Centered links with a pill that slides to whichever section (or niche page) is active.
function DesktopNav({ active }: { active: string | null }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null)

  useLayoutEffect(() => {
    function measure() {
      const target = active
        ? trackRef.current?.querySelector<HTMLElement>(`[data-section="${active}"]`)
        : null
      setIndicator(target ? { left: target.offsetLeft, width: target.offsetWidth } : null)
    }
    measure()
    window.addEventListener("resize", measure)
    document.fonts?.ready.then(measure).catch(() => {})
    return () => window.removeEventListener("resize", measure)
  }, [active])

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <div ref={trackRef} className="relative">
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-y-0 left-0 rounded-full bg-black/[0.05] ring-1 ring-inset ring-black/[0.04] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none dark:bg-white/[0.07] dark:ring-white/[0.06]",
            indicator ? "opacity-100" : "opacity-0",
          )}
          style={
            indicator
              ? { transform: `translateX(${indicator.left}px)`, width: indicator.width }
              : undefined
          }
        />
        <ul className="relative flex items-center gap-1 text-sm">
          <WhoWeHelpDropdown active={active === WHO_KEY} />
          {navLinks.map((link) => (
            <li key={link.id}>
              <SectionLink
                id={link.id}
                data-section={link.id}
                aria-current={active === link.id ? "location" : undefined}
                className={cn(
                  "block rounded-full px-3.5 py-1.5 transition-colors duration-200",
                  active === link.id
                    ? "text-gray-900 dark:text-white"
                    : "text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white",
                )}
              >
                {link.label}
              </SectionLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
