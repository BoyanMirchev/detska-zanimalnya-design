import type { MetadataRoute } from "next"
import { getPublishedWorkshops } from "@/lib/workshops/db"
import { SITE_URL } from "@/lib/seo"

// Pick up newly published workshops without a redeploy.
export const revalidate = 3600

type Entry = { path: string; changeFrequency: "weekly" | "monthly"; priority: number }

const staticEntries: Entry[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/zanimalnya/uchebna", changeFrequency: "monthly", priority: 0.9 },
  { path: "/zanimalnya/preduchilishtna", changeFrequency: "monthly", priority: 0.9 },
  { path: "/zanimalnya/liatna", changeFrequency: "monthly", priority: 0.9 },
  { path: "/zanimalnya/vzimane-ot-uchilishte", changeFrequency: "monthly", priority: 0.8 },
  { path: "/zanimalnya/celodnevna-poludnevna-pochasova", changeFrequency: "monthly", priority: 0.8 },
  { path: "/kursove", changeFrequency: "monthly", priority: 0.9 },
  { path: "/kursove/angliyski", changeFrequency: "monthly", priority: 0.8 },
  { path: "/kursove/shah", changeFrequency: "monthly", priority: 0.8 },
  { path: "/kursove/predpriemachestvo", changeFrequency: "monthly", priority: 0.8 },
  { path: "/kursove/nvo-4-klas", changeFrequency: "monthly", priority: 0.8 },
  { path: "/kursove/nvo-7-klas", changeFrequency: "monthly", priority: 0.8 },
  { path: "/kursove/nvo-10-klas", changeFrequency: "monthly", priority: 0.8 },
  { path: "/kursove/nvo-12-klas", changeFrequency: "monthly", priority: 0.8 },
  { path: "/programirane", changeFrequency: "monthly", priority: 0.9 },
  { path: "/testove", changeFrequency: "monthly", priority: 0.7 },
  { path: "/rabotilnici", changeFrequency: "weekly", priority: 0.9 },
  { path: "/polezno", changeFrequency: "monthly", priority: 0.7 },
  { path: "/za-nas", changeFrequency: "monthly", priority: 0.7 },
  { path: "/kontakti", changeFrequency: "monthly", priority: 0.8 },
]

async function workshopEntries(): Promise<Entry[]> {
  try {
    const workshops = await getPublishedWorkshops()
    return workshops.map((w) => ({ path: `/rabotilnici/${w.slug}`, changeFrequency: "weekly", priority: 0.8 }))
  } catch (error) {
    console.error("[sitemap] failed to load workshops", error)
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = [...staticEntries, ...(await workshopEntries())]
  return entries.map(({ path, changeFrequency, priority }) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  }))
}
