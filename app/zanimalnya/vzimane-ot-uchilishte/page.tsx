import type { Metadata } from "next"
import { Footprints, BookOpen, Soup, Clock } from "lucide-react"
import { School } from "lucide-react"
import { ServiceLandingPage } from "@/components/service-landing-page"
import { SectionHeading } from "@/components/sections"
import { contact, pickupSchools } from "@/lib/nav"

export const revalidate = 3600

const path = "/zanimalnya/vzimane-ot-uchilishte"
const description =
  "Занималня с взимане от училище в центъра на София за деца от 1. до 7. клас. Водим децата от близките училища до Хралупата, където пишат домашни и остават до 19:00 ч."

export const metadata: Metadata = {
  title: "Занималня с взимане от училище в центъра на София",
  description,
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    locale: "bg_BG",
    siteName: "Хралупата",
    title: "Занималня с взимане от училище в центъра на София | Хралупата",
    description:
      "Взимаме децата от близките училища в центъра и ги водим в занималнята за обяд, домашни и игри до 19:00 ч.",
    url: path,
  },
}

const faqs = [
  {
    question: "От кои училища взимате децата?",
    answer: `Водим и взимаме деца от училищата в непосредствена близост до нас: ${pickupSchools.join(", ")}.`,
  },
  {
    question: "Училището на детето ми не е в списъка. Какво да направя?",
    answer:
      "Свържете се с нас. При необходимост организираме транспорт и ще уточним дали е възможно да взимаме детето и от неговото училище.",
  },
  {
    question: "До колко часа може да остане детето?",
    answer: `Занималнята работи всеки делничен ден от ${contact.hours} ч., така че можете да вземете детето по всяко време до 19:00 ч.`,
  },
  {
    question: "Има ли обяд след училище?",
    answer: "Да. Всеки ден осигуряваме топла храна (кетъринг).",
  },
  {
    question: "Помагате ли с домашните след взимането от училище?",
    answer:
      "Да. Следобедът е отделен за домашни и индивидуална подкрепа в спокойни малки групи, а след това децата играят до изпращането.",
  },
  {
    question: "Колко струва занималнята с взимане от училище?",
    answer:
      "Взимането от училище е част от учебната занималня, затова важат таксите ѝ – месечни, седмични, целодневни и полудневни. Актуалните цени са показани на тази страница, а условията уточняваме при записване.",
  },
]

function SchoolsBlock() {
  return (
    <section className="px-5 pb-20 sm:px-8 lg:pb-24">
      <div className="mx-auto max-w-7xl rounded-[36px] border border-brand/12 bg-paper p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="Училища" title="Взимаме деца от тези училища" />
            <p className="mt-4 font-semibold leading-7 text-ink/60">
              Всички са в центъра, в близост до занималнята на {contact.address}.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {pickupSchools.map((school) => (
              <li key={school} className="flex items-center gap-3 rounded-2xl bg-cream px-4 py-3">
                <School className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                <span className="font-bold text-ink/80">{school}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default function Page() {
  return (
    <ServiceLandingPage
      path={path}
      name="Взимане от училище"
      serviceType="Занималня с взимане от училище"
      audience="Ученици от 1. до 7. клас"
      description={description}
      hero={{
        badge: "1.–7. клас · център на София",
        title: "Занималня с взимане от училище",
        highlight: "в центъра",
        text: "След последния час ние взимаме детето от училище и го водим в Хралупата – за обяд, домашни и игри. Вие го взимате от нас, когато ви е удобно, до 19:00 ч.",
        image: "/images/banner-exterior.png",
        imageAlt: "Фасадата на занималня Хралупата на ул. „Княз Борис I“ в центъра на София",
      }}
      overview={{
        eyebrow: "Как работи",
        title: "Без бързане между училището и работата.",
        paragraphs: [
          "Взимането от училище е част от учебната занималня. Когато записвате детето, уточняваме училището и часа, в който свършват учебните занятия.",
          "Децата идват в занималнята с наш екип, обядват и сядат за домашните. Така следобедът е предвидим за детето, а вие знаете къде е то и какво прави.",
        ],
        cards: [
          { icon: Footprints, meta: "Стъпка 1", title: "Взимаме от училище", text: "Посрещаме детето след часовете в близките училища." },
          { icon: Soup, meta: "Стъпка 2", title: "Топъл обяд", text: "Всеки ден осигуряваме топла храна (кетъринг)." },
          { icon: BookOpen, meta: "Стъпка 3", title: "Домашни", text: "Пишем домашните и преговаряме трудните теми в малки групи." },
          { icon: Clock, meta: "Стъпка 4", title: "До 19:00 ч.", text: "Игри и свободно време, докато дойдете за детето." },
        ],
      }}
      extra={<SchoolsBlock />}
      ages={[
        { label: "1.–4. клас", text: "Учебна занималня с помощ за домашните и затвърждаване на материала.", href: "/zanimalnya/uchebna" },
        { label: "5.–7. клас", text: "Подготовка за контролни, засилена математика и БЕЛ.", href: "/zanimalnya/uchebna" },
      ]}
      schedule={{
        title: "Следобедът в Хралупата",
        intro: "Часовете от дневния режим, които засягат децата, взети от училище.",
        items: [
          { time: "12:00 – 13:00", label: "Обяд" },
          { time: "13:00 – 15:00", label: "Почивка и творчески ателиета" },
          { time: "15:00 – 17:00", label: "Домашни и индивидуална подкрепа" },
          { time: "17:00 – 19:00", label: "Игри и изпращане" },
        ],
      }}
      prices={{
        intro: "Взимането от училище е част от учебната занималня, затова важат нейните такси. Цените се обновяват централно и винаги са актуални.",
        groups: [{ groupKey: "zanimalnya-uchebna", title: "Учебна занималня 1.–7. клас", href: "/zanimalnya/uchebna" }],
      }}
      gallery={[
        { src: "/images/hall-sofa.png", alt: "Входното фоайе на занималнята с диван за изчакване" },
        { src: "/images/room-green-whiteboard.png", alt: "Зелена класна стая с бяла дъска, в която децата пишат домашни" },
        { src: "/images/class-green-lego.png", alt: "Кът за игра с килим с пътища за свободното време след домашните" },
      ]}
      faqs={faqs}
      related={[
        { label: "Учебна занималня", text: "Домашни и подготовка за 1.–7. клас.", href: "/zanimalnya/uchebna" },
        { label: "Целодневна, полудневна и почасова", text: "Изберете режим на посещение.", href: "/zanimalnya/celodnevna-poludnevna-pochasova" },
        { label: "Полезно за родители", text: "Дневен режим, храна и транспорт.", href: "/polezno" },
        { label: "Контакти", text: "Адрес, телефони и работно време.", href: "/kontakti" },
      ]}
    />
  )
}
