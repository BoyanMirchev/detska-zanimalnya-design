export type NavChild = {
  label: string
  short: string
  href: string
  age: string
}

export type NavItem = {
  label: string
  href: string
  children?: NavChild[]
}

export const zanimalnyaChildren: NavChild[] = [
  {
    label: "Учебна занималня за деца 1–7 клас",
    short: "Учебна занималня",
    age: "1.–7. клас",
    href: "/zanimalnya/uchebna",
  },
  {
    label: "Предучилищна група 5–7 години",
    short: "Предучилищна група",
    age: "5–7 години",
    href: "/zanimalnya/preduchilishtna",
  },
  {
    label: "Лятна занималня",
    short: "Лятна занималня",
    age: "5–12 години",
    href: "/zanimalnya/liatna",
  },
]

/** Attendance formats and services shared by all zanimalnya programs (not separate programs). */
export const zanimalnyaServiceLinks: HeaderLink[] = [
  { label: "Целодневна, полудневна и почасова", href: "/zanimalnya/celodnevna-poludnevna-pochasova", hint: "Режими на посещение" },
  { label: "Взимане от училище", href: "/zanimalnya/vzimane-ot-uchilishte", hint: "1.–7. клас" },
]

/** Schools near the centre for which we offer taking children to and from school. */
export const pickupSchools = [
  "134 СУ „Димчо Дебелянов“",
  "18 СУ „Уилям Гладстоун“",
  "30 СУ „Братя Миладинови“",
  "76 ОУ „Уилиам Сароян“",
  "46 ОУ „Константин Фотинов“",
  "41 СУ „Св. Патриарх Евтимий“",
  "32 СУ „Св. Климент Охридски“",
]

export const kursoveChildren: NavChild[] = [
  {
    label: "Шах за деца",
    short: "Шах",
    age: "над 5 г.",
    href: "/kursove/shah",
  },
  {
    label: "Английски език",
    short: "Английски",
    age: "Pre A1 – B2",
    href: "/kursove/angliyski",
  },
  {
    label: "Онлайн тест по английски",
    short: "Тест по английски",
    age: "Онлайн",
    href: "/testove",
  },
  {
    label: "Предприемачество и финанси",
    short: "Предприемачество",
    age: "10–14 г.",
    href: "/kursove/predpriemachestvo",
  },
  {
    label: "Подготовка за НВО 4. клас",
    short: "НВО 4. клас",
    age: "Математика и БЕЛ",
    href: "/kursove/nvo-4-klas",
  },
  {
    label: "Подготовка за НВО 7. клас",
    short: "НВО 7. клас",
    age: "Математика и БЕЛ",
    href: "/kursove/nvo-7-klas",
  },
  {
    label: "Подготовка за НВО 10. клас",
    short: "НВО 10. клас",
    age: "Математика и БЕЛ",
    href: "/kursove/nvo-10-klas",
  },
  {
    label: "Подготовка за матури (ДЗИ) 12. клас",
    short: "Матури (ДЗИ) 12. клас",
    age: "Математика и БЕЛ",
    href: "/kursove/nvo-12-klas",
  },
]

export const rabotilniciChildren: NavChild[] = [
  { label: "Писмо до Дядо Коледа", short: "Писмо до Дядо Коледа", age: "Коледна работилница", href: "/rabotilnici/pismo-do-dyado-koleda" },
  { label: "Коледни играчки от солено тесто", short: "Коледни играчки", age: "Коледна работилница", href: "/rabotilnici/koledni-igrachki" },
  { label: "Украсяване на коледни меденки", short: "Коледни меденки", age: "Коледна работилница", href: "/rabotilnici/koledni-medenki" },
]

export const navItems: NavItem[] = [
  { label: "Начало", href: "/" },
  { label: "Занималня", href: "/zanimalnya/uchebna", children: zanimalnyaChildren },
  { label: "Курсове", href: "/kursove", children: kursoveChildren },
  { label: "Програмиране", href: "/programirane" },
  { label: "Работилници", href: "/rabotilnici", children: rabotilniciChildren },
  { label: "Плащане", href: "/plashtane" },
  { label: "Полезно", href: "/polezno" },
  { label: "За нас", href: "/za-nas" },
  { label: "Контакти", href: "/kontakti" },
]

export type HeaderLink = {
  label: string
  href: string
  hint?: string
}

export type HeaderNavItem =
  | { label: string; href: string; children?: undefined }
  | { label: string; href?: undefined; overview?: HeaderLink; children: HeaderLink[]; wide?: boolean }

const toHeaderLink = (child: NavChild): HeaderLink => ({ label: child.short, href: child.href, hint: child.age })

// Compact grouping used by the site header; `navItems` stays the full flat list for the footer.
export const headerNavItems: HeaderNavItem[] = [
  { label: "Начало", href: "/" },
  { label: "Занималня", children: [...zanimalnyaChildren.map(toHeaderLink), ...zanimalnyaServiceLinks] },
  {
    label: "Курсове",
    overview: { label: "Всички курсове", href: "/kursove" },
    wide: true,
    children: [...kursoveChildren.map(toHeaderLink), { label: "Програмиране", href: "/programirane" }],
  },
  {
    label: "Работилници",
    overview: { label: "Всички работилници", href: "/rabotilnici" },
    children: rabotilniciChildren.map(toHeaderLink),
  },
  {
    label: "Информация",
    children: [
      { label: "За нас", href: "/za-nas" },
      { label: "Плащане", href: "/plashtane" },
      { label: "Полезно", href: "/polezno" },
      { label: "Контакти", href: "/kontakti" },
    ],
  },
]

export const contact = {
  phonePrimary: "088 667 9774",
  phonePrimaryHref: "tel:+359886679774",
  phoneSecondary: "088 882 7634",
  phoneSecondaryHref: "tel:+359888827634",
  phoneEnglish: "0877207176",
  phoneEnglishHref: "tel:+359877207176",
  hours: "07:30 – 19:00",
  address: "ул. „Княз Борис I“ 127, 1000 София",
  facebook: "https://facebook.com/profile.php?id=61593067162915",
  instagram: "https://instagram.com/zanimalnyahralupata",
}
