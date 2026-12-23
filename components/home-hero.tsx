import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Clock3, GraduationCap, HeartHandshake, Phone, UsersRound } from "lucide-react"

import { ContactDialog } from "@/components/contact-dialog"
import { PhoneLink } from "@/components/phone-link"
import { contact } from "@/lib/nav"

const benefits = [
  { icon: UsersRound, label: "Малки групи" },
  { icon: GraduationCap, label: "Опитни педагози" },
  { icon: HeartHandshake, label: "Индивидуално внимание" },
  { icon: Clock3, label: "Работим", value: contact.hours },
] satisfies { icon: typeof UsersRound; label: string; value?: string }[]

export function HomeHero() {
  return (
    <section aria-labelledby="home-hero-title" className="noise relative px-5 pb-16 pt-28 sm:px-8 lg:pb-20 lg:pt-32">
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        <div className="min-w-0">
          <h1
            id="home-hero-title"
            className="max-w-xl text-base font-extrabold leading-snug text-brand-dark text-balance sm:text-lg"
          >
            Ученическа занималня в София за деца от 1. до 7. клас
          </h1>

          <p className="mt-4 max-w-2xl text-[2.25rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink text-balance min-[400px]:text-[2.6rem] sm:text-6xl lg:text-[4.1rem] xl:text-[4.6rem]">
            Всеки ден е ново{" "}
            <span className="relative inline-block whitespace-nowrap text-brand">
              приключение.
              <svg
                className="absolute -bottom-2 left-0 h-3 w-full sm:-bottom-3 sm:h-4"
                viewBox="0 0 330 22"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M4 14C78 2 221 2 326 13" stroke="#F4B63F" strokeWidth="9" strokeLinecap="round" />
              </svg>
            </span>
          </p>

          <p className="mt-7 max-w-lg text-base font-semibold leading-relaxed text-ink/70 text-pretty sm:text-lg">
            Помагаме с домашните, затвърждаваме наученото и отделяме внимание на всяко дете — в спокойна и приятелска
            среда в центъра на София, докато вие сте на работа.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="#zapisvane"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 font-extrabold text-white shadow-[0_10px_24px_rgba(221,91,38,0.32)] transition hover:-translate-y-1 hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              Запиши детето си
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Link>
            <ContactDialog />
          </div>

          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-bold text-ink/60">
            Предпочитате разговор?
            <PhoneLink
              href={contact.phonePrimaryHref}
              className="inline-flex items-center gap-1.5 rounded-md font-extrabold text-brand-dark underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              {contact.phonePrimary}
            </PhoneLink>
          </p>

          <ul className="mt-9 grid max-w-2xl grid-cols-2 gap-x-4 gap-y-4 border-t border-brand/15 pt-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {benefits.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex items-center gap-2.5 text-sm font-extrabold leading-tight text-ink">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-dark">
                  <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                </span>
                {value ? (
                  <span>
                    {label} <span className="whitespace-nowrap">{value}</span>
                  </span>
                ) : (
                  label
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-[480px]">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[32px] border-8 border-white bg-brand-soft soft-shadow sm:aspect-[5/4] lg:aspect-[4/5] lg:rounded-[40px]">
            <Image
              src="/images/photo-classroom-road.png"
              alt="Ученици от занималня Хралупата пишат домашни заедно на групови чинове"
              fill
              priority
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 560px, 480px"
              className="object-cover object-[50%_62%]"
            />
          </div>

          <div className="card-shadow absolute -bottom-8 -left-6 hidden aspect-[4/3] w-[44%] overflow-hidden rounded-3xl border-[6px] border-white bg-brand-soft sm:block xl:-left-10">
            <Image
              src="/images/photo-playroom.png"
              alt="Деца играят с конструктори и настолни игри в занималнята"
              fill
              sizes="240px"
              className="object-cover"
            />
          </div>

          <div className="absolute -right-3 -top-5 h-16 w-16 overflow-hidden rounded-full border-4 border-white bg-white card-shadow sm:-right-5 sm:h-20 sm:w-20">
            <Image src="/images/logo-round.png" alt="" fill sizes="80px" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
