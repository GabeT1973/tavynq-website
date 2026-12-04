import { useEffect } from "react"
import { site } from "@/config/site"

function setMeta(name: string, content: string | null) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
  if (content === null) {
    tag?.remove()
    return
  }
  if (!tag) {
    tag = document.createElement("meta")
    tag.name = name
    document.head.appendChild(tag)
  }
  tag.content = content
}

function setProperty(property: string, content: string) {
  const tag = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`)
  if (tag) tag.content = content
}

// Mirrors title/description/url onto the Open Graph + Twitter tags that index.html already has.
function setSocial(title: string, description: string, url: string) {
  setProperty("og:title", title)
  setProperty("og:description", description)
  setProperty("og:url", url)
  setMeta("twitter:title", title)
  setMeta("twitter:description", description)
}

function setCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement("link")
    link.rel = "canonical"
    document.head.appendChild(link)
  }
  link.href = href
}

type PageMetaOptions = {
  // Ask search engines not to index this page (used by the 404 page).
  noindex?: boolean
}

export function usePageMeta(title: string, description: string, options: PageMetaOptions = {}) {
  const { noindex = false } = options

  useEffect(() => {
    const previousTitle = document.title
    const previousDescription =
      document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content ?? ""
    const previousCanonical =
      document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? `${site.url}/`

    const url = `${site.url}${window.location.pathname}`
    document.title = title
    setMeta("description", description)
    setCanonical(url)
    setSocial(title, description, url)
    if (noindex) setMeta("robots", "noindex")

    return () => {
      document.title = previousTitle
      setMeta("description", previousDescription)
      setCanonical(previousCanonical)
      setSocial(previousTitle, previousDescription, previousCanonical)
      if (noindex) setMeta("robots", null)
    }
  }, [title, description, noindex])
}
