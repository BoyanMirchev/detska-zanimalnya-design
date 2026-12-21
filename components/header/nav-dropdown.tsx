"use client"

import { useId, useRef, type FocusEvent, type KeyboardEvent } from "react"
import Link from "next/link"
import { ArrowRight, ChevronDown } from "lucide-react"
import type { HeaderNavItem } from "@/lib/nav"
import { isItemActive, isLinkActive } from "@/components/header/nav-utils"

type DropdownItem = Extract<HeaderNavItem, { children: unknown[] }>

type NavDropdownProps = {
  item: DropdownItem
  pathname: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

const HOVER_CLOSE_DELAY = 140

export function NavDropdown({ item, pathname, open, onOpenChange }: NavDropdownProps) {
  const panelId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const active = isItemActive(item, pathname)

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = null
  }

  const getPanelLinks = () => Array.from(panelRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [])

  const focusLink = (index: number) => {
    // The panel switches from `invisible` on the next frame, so focus after it becomes focusable.
    requestAnimationFrame(() => {
      const panelLinks = getPanelLinks()
      if (!panelLinks.length) return
      panelLinks[(index + panelLinks.length) % panelLinks.length]?.focus()
    })
  }

  const closeAndReturnFocus = () => {
    onOpenChange(false)
    triggerRef.current?.focus()
  }

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      onOpenChange(true)
      focusLink(0)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      onOpenChange(true)
      focusLink(-1)
    } else if (event.key === "Escape" && open) {
      event.preventDefault()
      onOpenChange(false)
    }
  }

  const handlePanelKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const panelLinks = getPanelLinks()
    const index = panelLinks.indexOf(document.activeElement as HTMLAnchorElement)
    if (event.key === "ArrowDown") {
      event.preventDefault()
      panelLinks[(index + 1) % panelLinks.length]?.focus()
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      panelLinks[(index - 1 + panelLinks.length) % panelLinks.length]?.focus()
    } else if (event.key === "Home") {
      event.preventDefault()
      panelLinks[0]?.focus()
    } else if (event.key === "End") {
      event.preventDefault()
      panelLinks[panelLinks.length - 1]?.focus()
    } else if (event.key === "Escape") {
      event.preventDefault()
      closeAndReturnFocus()
    }
  }

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) onOpenChange(false)
  }

  return (
    <div
      className="relative"
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return
        cancelClose()
        onOpenChange(true)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return
        cancelClose()
        closeTimer.current = setTimeout(() => onOpenChange(false), HOVER_CLOSE_DELAY)
      }}
      onBlur={handleBlur}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => onOpenChange(!open)}
        onKeyDown={handleTriggerKeyDown}
        aria-expanded={open}
        aria-controls={panelId}
        className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-extrabold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand 2xl:px-4 ${
          active || open ? "bg-brand/12 text-brand-dark" : "text-ink/75 hover:bg-brand/8 hover:text-brand-dark"
        }`}
      >
        {item.label}
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        ref={panelRef}
        id={panelId}
        onKeyDown={handlePanelKeyDown}
        className={`absolute left-1/2 top-full z-10 -translate-x-1/2 pt-3 transition-[opacity,transform,visibility] duration-200 ease-out ${
          item.wide ? "w-[34rem]" : "w-72"
        } ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
      >
        <div className="overflow-hidden rounded-[22px] border border-brand/12 bg-paper p-2 shadow-[0_20px_50px_rgba(59,36,22,0.16)]">
          <ul className={`grid gap-0.5 ${item.wide ? "grid-cols-2" : ""}`}>
            {item.children.map((child) => {
              const childActive = isLinkActive(child.href, pathname)
              return (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    onClick={() => onOpenChange(false)}
                    aria-current={childActive ? "page" : undefined}
                    className={`flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 outline-none transition-colors hover:bg-cream focus-visible:bg-cream focus-visible:ring-2 focus-visible:ring-brand/40 ${
                      childActive ? "bg-cream" : ""
                    }`}
                  >
                    <span className={`text-sm font-extrabold ${childActive ? "text-brand-dark" : "text-ink"}`}>
                      {child.label}
                    </span>
                    {child.hint && (
                      <span className="shrink-0 rounded-full bg-brand/12 px-2 py-0.5 text-[11px] font-black text-brand-dark">
                        {child.hint}
                      </span>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
          {item.overview && (
            <Link
              href={item.overview.href}
              onClick={() => onOpenChange(false)}
              aria-current={pathname === item.overview.href ? "page" : undefined}
              className="mt-1.5 flex items-center justify-between gap-3 rounded-2xl border-t border-brand/10 bg-brand/8 px-3.5 py-2.5 text-sm font-extrabold text-brand-dark outline-none transition-colors hover:bg-brand/15 focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              {item.overview.label}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
