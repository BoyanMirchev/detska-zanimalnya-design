"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, Menu, Phone, UserRound, X } from "lucide-react"
import { PhoneLink } from "@/components/phone-link"
import { HeaderLogo } from "@/components/header/header-logo"
import { NavDropdown } from "@/components/header/nav-dropdown"
import { MobileMenu } from "@/components/header/mobile-menu"
import { getEnrollHref, isLinkActive } from "@/components/header/nav-utils"
import { contact, headerNavItems } from "@/lib/nav"

const MOBILE_MENU_ID = "mobile-navigation"

export function SiteHeader() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const isEnglishPage = pathname.startsWith("/kursove/angliyski")
  const headerPhone = isEnglishPage ? contact.phoneEnglish : contact.phonePrimary
  const headerPhoneHref = isEnglishPage ? contact.phoneEnglishHref : contact.phonePrimaryHref
  const enrollHref = getEnrollHref(pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!openDropdown) return
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenDropdown(null)
    }
    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [openDropdown])

  useEffect(() => {
    if (!mobileOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setMobileOpen(false)
      menuButtonRef.current?.focus()
    }
    const desktopQuery = window.matchMedia("(min-width: 1280px)")
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false)
    }

    document.addEventListener("keydown", onKeyDown)
    desktopQuery.addEventListener("change", onDesktop)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKeyDown)
      desktopQuery.removeEventListener("change", onDesktop)
    }
  }, [mobileOpen])

  const closeMobile = () => setMobileOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-3 transition-[padding] duration-300 sm:px-6 ${
        scrolled ? "pt-2" : "pt-3 sm:pt-4"
      }`}
    >
      <div
        aria-hidden="true"
        onClick={closeMobile}
        className={`fixed inset-0 -z-10 bg-ink/25 backdrop-blur-[2px] transition-opacity duration-300 xl:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        className={`mx-auto flex max-w-[90rem] items-center justify-between gap-3 rounded-[24px] border px-3 py-2 backdrop-blur-xl transition-[box-shadow,background-color,border-color] duration-300 sm:px-4 xl:px-5 ${
          scrolled || mobileOpen
            ? "border-brand/15 bg-cream/95 shadow-[0_12px_36px_rgba(59,36,22,0.14)]"
            : "border-brand/10 bg-cream/85 shadow-[0_4px_18px_rgba(59,36,22,0.06)]"
        }`}
      >
        <HeaderLogo onNavigate={closeMobile} />

        <nav ref={navRef} aria-label="Основна навигация" className="hidden min-w-0 flex-1 justify-center xl:flex">
          <ul className="flex items-center gap-0.5 2xl:gap-1">
            {headerNavItems.map((item) => {
              if (item.children) {
                return (
                  <li key={item.label}>
                    <NavDropdown
                      item={item}
                      pathname={pathname}
                      open={openDropdown === item.label}
                      onOpenChange={(open) =>
                        setOpenDropdown((current) => (open ? item.label : current === item.label ? null : current))
                      }
                    />
                  </li>
                )
              }
              const active = isLinkActive(item.href, pathname)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`block whitespace-nowrap rounded-full px-3 py-2 text-sm font-extrabold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand 2xl:px-4 ${
                      active ? "bg-brand/12 text-brand-dark" : "text-ink/75 hover:bg-brand/8 hover:text-brand-dark"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <PhoneLink
            href={headerPhoneHref}
            aria-label={`Обадете се: ${headerPhone}`}
            title={headerPhone}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-brand/25 text-sm font-extrabold text-brand-dark transition-colors hover:bg-brand/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand min-[1360px]:w-auto min-[1360px]:px-4"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            <span className="hidden min-[1360px]:inline">{headerPhone}</span>
          </PhoneLink>

          <Link
            href={enrollHref}
            className="hidden h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-4 text-sm font-extrabold text-white shadow-[0_6px_16px_rgba(221,91,38,0.3)] transition hover:-translate-y-0.5 hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:inline-flex"
          >
            Запиши детето си
            <ArrowRight aria-hidden="true" className="hidden h-4 w-4 min-[1360px]:block" />
          </Link>

          <Link
            href="/testove/dashboard"
            className="hidden h-10 w-10 shrink-0 place-items-center rounded-full border border-brand/25 text-brand-dark transition-colors hover:bg-brand/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand xl:grid"
            aria-label="Моят профил"
            title="Моят профил"
          >
            <UserRound aria-hidden="true" className="h-5 w-5" />
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-cream transition-colors hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-cream xl:hidden"
            aria-label={mobileOpen ? "Затвори менюто" : "Отвори менюто"}
            aria-expanded={mobileOpen}
            aria-controls={MOBILE_MENU_ID}
          >
            <span className="relative h-5 w-5">
              <Menu
                aria-hidden="true"
                className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${mobileOpen ? "rotate-90 opacity-0" : "opacity-100"}`}
              />
              <X
                aria-hidden="true"
                className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${mobileOpen ? "opacity-100" : "-rotate-90 opacity-0"}`}
              />
            </span>
          </button>
        </div>
      </div>

      <MobileMenu
        id={MOBILE_MENU_ID}
        open={mobileOpen}
        pathname={pathname}
        enrollHref={enrollHref}
        phone={headerPhone}
        phoneHref={headerPhoneHref}
        onClose={closeMobile}
      />
    </header>
  )
}
