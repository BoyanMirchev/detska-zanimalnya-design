import type { HeaderNavItem } from "@/lib/nav"

export function isLinkActive(href: string, pathname: string) {
  const base = href.split("#")[0]
  if (base === "/") return pathname === "/"
  return pathname === base || pathname.startsWith(`${base}/`)
}

export function isItemActive(item: HeaderNavItem, pathname: string) {
  if (!item.children) return isLinkActive(item.href, pathname)
  if (item.overview && isLinkActive(item.overview.href, pathname)) return true
  return item.children.some((child) => isLinkActive(child.href, pathname))
}

export function getEnrollHref(pathname: string) {
  // The registration form (#zapisvane) is rendered by the root layout everywhere except these sections.
  const hasRegistrationSection = !pathname.startsWith("/testove/") && !pathname.startsWith("/admin")
  return hasRegistrationSection ? "#zapisvane" : "/#zapisvane"
}
