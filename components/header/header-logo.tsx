import Image from "next/image"
import Link from "next/link"

export function HeaderLogo({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      className="group flex min-w-0 shrink-0 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      aria-label="Хралупата – начало"
    >
      <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full ring-2 ring-brand/20 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 sm:h-12 sm:w-12">
        <Image
          src="/images/logo-round.png"
          alt="Логото на Хралупата – бухалче в дървесна къщичка"
          width={48}
          height={48}
          priority
          className="h-full w-full object-cover"
        />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="brand-font block whitespace-nowrap text-lg font-extrabold leading-none tracking-tight text-brand-dark sm:text-xl">
          Хралупата
        </span>
        <span className="mt-1.5 block whitespace-nowrap text-[9px] font-black uppercase leading-none tracking-[0.14em] text-ink/55 sm:text-[10px]">
          ученическа занималня
        </span>
      </span>
    </Link>
  )
}
