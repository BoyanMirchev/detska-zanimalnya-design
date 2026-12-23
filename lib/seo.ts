import { contact } from "@/lib/nav"

/**
 * Canonical origin in punycode. Browsers display it as https://www.хралупата.com, but
 * sitemap <loc>, robots Sitemap and JSON-LD URLs must use the ASCII form so crawlers
 * see the same string that canonical links and the apex/HTTP redirects resolve to.
 */
export const SITE_URL = "https://www.xn--80aaa6budsfo.com"
export const SITE_NAME = "Хралупата"
export const ORGANIZATION_ID = `${SITE_URL}/#organization`

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString()
}

const telephone = contact.phonePrimaryHref.replace("tel:", "")

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: "ул. „Княз Борис I“ 127",
  addressLocality: "София",
  postalCode: "1000",
  addressCountry: "BG",
} as const

export function organizationJsonLd() {
  return {
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: ["Детска занималня Хралупата", "Ученическа занималня Хралупата"],
    description:
      "Детска и ученическа занималня в центъра на София за деца от 1. до 7. клас – учебна, предучилищна и лятна занималня, курсове по английски език, програмиране и подготовка за НВО и ДЗИ.",
    url: `${SITE_URL}/`,
    logo: absoluteUrl("/images/logo-round.png"),
    image: absoluteUrl("/images/banner-hallway.png"),
    telephone,
    contactPoint: [
      { "@type": "ContactPoint", telephone, contactType: "customer service", areaServed: "BG", availableLanguage: "bg" },
      {
        "@type": "ContactPoint",
        telephone: contact.phoneSecondaryHref.replace("tel:", ""),
        contactType: "customer service",
        areaServed: "BG",
        availableLanguage: "bg",
      },
      {
        "@type": "ContactPoint",
        telephone: contact.phoneEnglishHref.replace("tel:", ""),
        contactType: "customer service",
        description: "Курсове по английски език",
        areaServed: "BG",
        availableLanguage: ["bg", "en"],
      },
    ],
    address: postalAddress,
    areaServed: { "@type": "City", name: "София" },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:30",
      closes: "19:00",
    },
    sameAs: [contact.facebook, contact.instagram],
  }
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: "bg",
    publisher: { "@id": ORGANIZATION_ID },
  }
}

export type Crumb = { name: string; path: string }

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  const trail = [{ name: "Начало", path: "/" }, ...crumbs]
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  }
}

/** Minimal provider reference so each Service is self-contained without repeating the full organization. */
const provider = {
  "@type": ["EducationalOrganization", "LocalBusiness"],
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  telephone,
  address: postalAddress,
}

export type ServiceSchemaInput = {
  name: string
  description: string
  path: string
  serviceType: string
  audience?: string
}

export function serviceJsonLd({ name, description, path, serviceType, audience }: ServiceSchemaInput) {
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    description,
    serviceType,
    url: absoluteUrl(path),
    provider,
    areaServed: { "@type": "City", name: "София" },
    ...(audience ? { audience: { "@type": "EducationalAudience", educationalRole: "student", audienceType: audience } } : {}),
  }
}

export type FaqItem = { question: string; answer: string }

export function faqJsonLd(path: string, faqs: FaqItem[]) {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }
}

export function jsonLdGraph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes }
}
