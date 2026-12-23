import Image from "next/image"
import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import { ArrowRight, Phone } from "lucide-react"
import { PageHero, BottomCTA, SectionHeading } from "@/components/sections"
import { PricingTable } from "@/components/pricing/pricing-table"
import { ServiceJsonLd } from "@/components/json-ld"
import { Breadcrumbs } from "@/components/workshops/workshop-parts"
import { PhoneLink } from "@/components/phone-link"
import { contact } from "@/lib/nav"
import type { FaqItem } from "@/lib/seo"

export type LandingCard = { icon: LucideIcon; title: string; text: string; meta?: string }
export type LandingPriceGroup = { groupKey: string; title: string; text?: string; href: string }

export type ServiceLandingPageProps = {
  path: string
  /** Short name used in breadcrumbs and structured data. */
  name: string
  serviceType: string
  audience: string
  description: string
  hero: { badge: string; title: string; highlight?: string; text: string; image: string; imageAlt: string }
  overview: { eyebrow: string; title: string; paragraphs: string[]; cards: LandingCard[] }
  /** Optional extra block rendered between the overview and the schedule. */
  extra?: React.ReactNode
  ages: { label: string; text: string; href: string }[]
  schedule: { title: string; intro: string; items: { time: string; label: string }[] }
  prices: { intro: string; groups: LandingPriceGroup[] }
  gallery: { src: string; alt: string }[]
  faqs: FaqItem[]
  related: { label: string; text: string; href: string }[]
}

export function ServiceLandingPage(props: ServiceLandingPageProps) {
  return (
    <main className="overflow-hidden">
      <ServiceJsonLd
        name={props.name}
        description={props.description}
        path={props.path}
        serviceType={props.serviceType}
        audience={props.audience}
        crumbs={[
          { name: "Занималня", path: "/zanimalnya/uchebna" },
          { name: props.name, path: props.path },
        ]}
        faqs={props.faqs}
      />
      <PageHero
        {...props.hero}
        breadcrumbs={
          <Breadcrumbs
            items={[
              { label: "Начало", href: "/" },
              { label: "Занималня", href: "/zanimalnya/uchebna" },
              { label: props.name },
            ]}
          />
        }
      />

      {/* Overview */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading eyebrow={props.overview.eyebrow} title={props.overview.title} />
            <div className="mt-6 flex flex-col gap-4">
              {props.overview.paragraphs.map((p) => (
                <p key={p} className="text-pretty text-lg font-semibold leading-8 text-ink/65">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {props.overview.cards.map((card) => {
              const Icon = card.icon
              return (
                <div key={card.title} className="rounded-[26px] border border-brand/10 bg-paper p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-[16px] bg-brand-soft text-brand-dark">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  {card.meta && (
                    <p className="mt-4 text-xs font-black uppercase tracking-[0.2em] text-ink/45">{card.meta}</p>
                  )}
                  <h3 className={`${card.meta ? "mt-1" : "mt-4"} text-xl font-extrabold text-ink`}>{card.title}</h3>
                  <p className="mt-2 font-semibold leading-7 text-ink/60">{card.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {props.extra}

      {/* Ages + schedule */}
      <section className="bg-paper px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="За кого" title="Възрастови групи" />
            <ul className="mt-8 flex flex-col gap-3">
              {props.ages.map((age) => (
                <li key={age.label}>
                  <Link
                    href={age.href}
                    className="group flex items-center justify-between gap-4 rounded-[22px] bg-cream p-5 transition hover:-translate-y-0.5"
                  >
                    <span>
                      <span className="block font-extrabold text-ink">{age.label}</span>
                      <span className="mt-1 block text-sm font-semibold leading-6 text-ink/60">{age.text}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-brand transition group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Програма" title={props.schedule.title} />
            <p className="mt-4 font-semibold leading-7 text-ink/60">{props.schedule.intro}</p>
            <ol className="mt-6 overflow-hidden rounded-[26px] border border-brand/15">
              {props.schedule.items.map((item, i) => (
                <li
                  key={item.time}
                  className={`flex items-center gap-4 px-5 py-4 ${i % 2 === 1 ? "bg-cream" : "bg-paper"}`}
                >
                  <span className="w-28 shrink-0 font-black tabular-nums text-brand-dark">{item.time}</span>
                  <span className="font-bold text-ink/80">{item.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Prices (centrally managed) */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <SectionHeading align="center" eyebrow="Цени" title="Актуални такси" />
          <p className="mx-auto mt-4 max-w-2xl text-center font-semibold leading-7 text-ink/60">{props.prices.intro}</p>
          <div className="mt-10 flex flex-col gap-10">
            {props.prices.groups.map((group) => (
              <div key={group.groupKey}>
                <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <h3 className="text-2xl font-extrabold text-ink">{group.title}</h3>
                    {group.text && <p className="mt-1 text-sm font-semibold text-ink/55">{group.text}</p>}
                  </div>
                  <Link href={group.href} className="text-sm font-extrabold text-brand-dark underline decoration-brand/30 underline-offset-4 hover:text-brand">
                    Към програмата
                  </Link>
                </div>
                <PricingTable groupKey={group.groupKey} showHeading={false} />
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#zapisvane"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 font-extrabold text-white transition hover:-translate-y-1 hover:bg-brand-dark"
            >
              Запиши дете
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <PhoneLink
              href={contact.phonePrimaryHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-brand/25 bg-paper px-7 py-4 font-extrabold text-ink transition hover:-translate-y-1"
            >
              <Phone className="h-5 w-5 text-brand" aria-hidden="true" />
              {contact.phonePrimary}
            </PhoneLink>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="px-5 pb-20 sm:px-8 lg:pb-24">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-3">
          {props.gallery.map((img) => (
            <div key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-[28px] border-[6px] border-white bg-brand-soft soft-shadow">
              <Image src={img.src || "/placeholder.svg"} alt={img.alt} fill sizes="(max-width: 640px) 90vw, 33vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-paper px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <SectionHeading align="center" eyebrow="Въпроси и отговори" title="Често задавани въпроси" />
          <div className="mt-12 flex flex-col gap-4">
            {props.faqs.map((faq) => (
              <article key={faq.question} className="rounded-[26px] border border-brand/12 bg-cream p-6 sm:p-8">
                <h3 className="text-xl font-extrabold text-ink">{faq.question}</h3>
                <p className="mt-3 font-semibold leading-7 text-ink/65">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Вижте още" title="Свързани услуги" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {props.related.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex flex-col justify-between gap-6 rounded-[26px] border border-brand/10 bg-paper p-6 transition hover:-translate-y-1"
              >
                <span>
                  <span className="block text-lg font-extrabold text-ink">{link.label}</span>
                  <span className="mt-2 block text-sm font-semibold leading-6 text-ink/60">{link.text}</span>
                </span>
                <ArrowRight className="h-5 w-5 text-brand transition group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BottomCTA />
    </main>
  )
}
