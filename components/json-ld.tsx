import { breadcrumbJsonLd, jsonLdGraph, serviceJsonLd, type Crumb, type ServiceSchemaInput } from "@/lib/seo"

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

/** Service + BreadcrumbList for a service/course landing page. */
export function ServiceJsonLd({ crumbs, ...service }: ServiceSchemaInput & { crumbs: Crumb[] }) {
  return <JsonLd data={jsonLdGraph(serviceJsonLd(service), breadcrumbJsonLd(crumbs))} />
}
