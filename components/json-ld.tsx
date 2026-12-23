import {
  breadcrumbJsonLd,
  faqJsonLd,
  jsonLdGraph,
  serviceJsonLd,
  type Crumb,
  type FaqItem,
  type ServiceSchemaInput,
} from "@/lib/seo"

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content strings can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}

/** Breadcrumbs only, for informational pages. */
export function BreadcrumbJsonLd({ crumbs }: { crumbs: Crumb[] }) {
  return <JsonLd data={jsonLdGraph(breadcrumbJsonLd(crumbs))} />
}

/** Service + BreadcrumbList (+ FAQPage when the page shows visible FAQs) for a service/course landing page. */
export function ServiceJsonLd({
  crumbs,
  faqs,
  ...service
}: ServiceSchemaInput & { crumbs: Crumb[]; faqs?: FaqItem[] }) {
  const nodes: object[] = [serviceJsonLd(service), breadcrumbJsonLd(crumbs)]
  if (faqs?.length) nodes.push(faqJsonLd(service.path, faqs))
  return <JsonLd data={jsonLdGraph(...nodes)} />
}
