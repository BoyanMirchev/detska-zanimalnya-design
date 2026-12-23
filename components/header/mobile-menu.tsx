"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, ChevronDown, Phone, UserRound } from "lucide-react"
import { PhoneLink } from "@/components/phone-link"
import { headerNavItems } from "@/lib/nav"
import { isItemActive, isLinkActive } from "@/components/header/nav-utils"

type MobileMenuProps = {
  id: string
  open: boolean
  pathname: string
  enrollHref: string
  phone: string
  phoneHref: string
  onClose: () => void
}

export function MobileMenu({ id, open, pathname, enrollHref, phone, phoneHref, onClose }: MobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(
    () => headerNavItems.find((item) => item.children && isItemActive(item, pathname))?.label ?? "Занималня",
  )

  return (
    <div
      id={id}
      className={`mx-auto mt-2 max-w-[90rem] transition-[opacity,transform,visibility] duration-300 ease-out xl:hidden ${
        open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0"
      }`}
    >
      <div className="max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain rounded-[24px] border border-brand/12 bg-paper p-3 sm:ml-auto sm:max-w-md shadow-[0_24px_60px_rgba(59,36,22,0.18)] sm:p-4">
        <nav aria-label="Мобилна навигация">
          <ul className="grid gap-0.5">
            {headerNavItems.map((item) => {
              if (!item.children) {
                const active = isLinkActive(item.href, pathname)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={`flex rounded-2xl px-4 py-3 font-extrabold transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                        active ? "bg-cream text-brand-dark" : "text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              }

              const isExpanded = expanded === item.label
              const groupId = `${id}-${item.label}`
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => setExpanded(isExpanded ? null : item.label)}
                    aria-expanded={isExpanded}
                    aria-controls={groupId}
                    className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-extrabold transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                      isItemActive(item, pathname) ? "text-brand-dark" : "text-ink"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    id={groupId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className={`overflow-hidden ${isExpanded ? "" : "invisible"}`}>
                      <ul className="mb-1 ml-4 grid gap-0.5 border-l-2 border-brand/15 py-1 pl-2">
                        {item.children.map((child) => {
                          const active = isLinkActive(child.href, pathname)
                          return (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={onClose}
                                aria-current={active ? "page" : undefined}
                                className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                                  active ? "bg-cream text-brand-dark" : "text-ink/80"
                                }`}
                              >
                                <span className="min-w-0">{child.label}</span>
                                {child.hint && (
                                  <span className="shrink-0 rounded-full bg-brand/12 px-2 py-0.5 text-[11px] font-black text-brand-dark">
                                    {child.hint}
                                  </span>
                                )}
                              </Link>
                            </li>
                          )
                        })}
                        {item.overview && (
                          <li>
                            <Link
                              href={item.overview.href}
                              onClick={onClose}
                              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-extrabold text-brand-dark transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                            >
                              {item.overview.label}
                              <ArrowRight aria-hidden="true" className="h-4 w-4" />
                            </Link>
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mt-3 grid gap-2 border-t border-brand/10 pt-3 sm:grid-cols-2">
          <Link
            href={enrollHref}
            onClick={onClose}
            className="flex items-center justify-center gap-2 rounded-2xl bg-brand px-5 py-3 font-extrabold text-white transition-colors hover:bg-brand-dark sm:col-span-2"
          >
            Запиши детето си
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <PhoneLink
            href={phoneHref}
            onClick={onClose}
            className="flex items-center justify-center gap-2 rounded-2xl border border-brand/25 px-5 py-3 font-extrabold text-brand-dark transition-colors hover:bg-cream"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            {phone}
          </PhoneLink>
          <Link
            href="/testove/dashboard"
            onClick={onClose}
            className="flex items-center justify-center gap-2 rounded-2xl border border-brand/25 px-5 py-3 font-extrabold text-brand-dark transition-colors hover:bg-cream"
          >
            <UserRound aria-hidden="true" className="h-4 w-4" />
            Моят профил
          </Link>
        </div>
      </div>
    </div>
  )
}
