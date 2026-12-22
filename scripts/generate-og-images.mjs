// Renders the 1200x630 social preview images into each route folder as Next.js
// file-based metadata (opengraph-image.png / twitter-image.png + .alt.txt).
// Run: node scripts/generate-og-images.mjs
import { mkdir, readFile, writeFile, access } from "node:fs/promises"
import path from "node:path"
import { createRequire } from "node:module"
import React from "react"

const require = createRequire(import.meta.url)
const { ImageResponse } = require("next/dist/compiled/@vercel/og/index.node.js")

const root = process.cwd()
const h = React.createElement

const FONT_DIR = "/tmp/og-fonts"
async function loadFont(weight) {
  const file = path.join(FONT_DIR, `Nunito-${weight}.ttf`)
  try {
    await access(file)
  } catch {
    await mkdir(FONT_DIR, { recursive: true })
    // An old user agent makes Google Fonts return TTF, which Satori can read (it cannot read WOFF2).
    const css = await fetch(`https://fonts.googleapis.com/css2?family=Nunito:wght@${weight}`, {
      headers: { "User-Agent": "Mozilla/4.0" },
    }).then((r) => r.text())
    const url = css.match(/url\((https:[^)]+\.ttf)\)/)?.[1]
    if (!url) throw new Error("Could not resolve Nunito TTF URL")
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Font download failed: ${res.status}`)
    await writeFile(file, Buffer.from(await res.arrayBuffer()))
  }
  return readFile(file)
}

const brand = { orange: "#dd5b26", dark: "#b8441a", cream: "#fff6ea", soft: "#f7d9c4", ink: "#3b2416" }

async function dataUri(rel) {
  const buf = await readFile(path.join(root, "public", rel))
  return `data:image/png;base64,${buf.toString("base64")}`
}

/** dir is relative to app/. Photos are the real images already used on each page. */
const pages = [
  {
    dir: "",
    photo: "images/photo-classroom-road.png",
    title: "Детска занималня в София",
    subtitle: "Ученици от 1. до 7. клас · домашни · малки групи",
    alt: "Деца пишат домашни около обща маса в занималня Хралупата в центъра на София",
  },
  {
    dir: "zanimalnya/uchebna",
    photo: "images/photo-green-room.png",
    title: "Учебна занималня 1–7 клас",
    subtitle: "Домашни, математика и БЕЛ с индивидуален подход",
    alt: "Ученици работят заедно в зелената учебна стая на занималня Хралупата",
  },
  {
    dir: "zanimalnya/preduchilishtna",
    photo: "images/photo-toddlers-banner.png",
    title: "Предучилищна подготовка",
    subtitle: "Готови за първи клас – деца от 5 до 7 години",
    alt: "Малки деца рисуват на кръгла маса пред банера на Хралупата",
  },
  {
    dir: "zanimalnya/liatna",
    photo: "images/photo-playroom.png",
    title: "Лятна занималня за деца",
    subtitle: "Игри, творчество, спорт и занимания през ваканцията",
    alt: "Деца играят на настолни игри и строят с конструктор в игралната стая на Хралупата",
  },
  {
    dir: "kursove",
    photo: "images/photo-green-room.png",
    title: "Курсове за деца в София",
    subtitle: "Английски, програмиране, шах, НВО и ДЗИ",
    alt: "Ученици на курс в малка група в занималня Хралупата",
  },
  {
    dir: "kursove/angliyski",
    photo: "images/angliyski-deca.png",
    title: "Английски език за деца",
    subtitle: "От Pre A1 до B2 · групи до 6 деца",
    alt: "Деца на курс по английски език в Хралупата",
  },
  {
    dir: "kursove/shah",
    photo: "images/shah-deca.png",
    title: "Шах за деца",
    subtitle: "Логика, концентрация и стратегическо мислене",
    alt: "Деца играят шах на курс в Хралупата",
  },
  {
    dir: "kursove/predpriemachestvo",
    photo: "images/predpriemachestvo-deca.png",
    title: "Предприемачество и финанси",
    subtitle: "Практически курс за деца от 10 до 14 години",
    alt: "Деца на курс по предприемачество и финансова грамотност в Хралупата",
  },
  {
    dir: "kursove/nvo-4-klas",
    photo: "images/nvo-4-klas.png",
    title: "Подготовка за НВО 4. клас",
    subtitle: "Математика и БЕЛ в малки групи",
    alt: "Ученици от 4. клас се подготвят за НВО в Хралупата",
  },
  {
    dir: "kursove/nvo-7-klas",
    photo: "images/nvo-7-klas.png",
    title: "Подготовка за НВО 7. клас",
    subtitle: "Математика и БЕЛ за прием след 7. клас",
    alt: "Ученици от 7. клас се подготвят за НВО в Хралупата",
  },
  {
    dir: "kursove/nvo-10-klas",
    photo: "images/nvo-10-klas.png",
    title: "Подготовка за НВО 10. клас",
    subtitle: "Математика и БЕЛ в малки групи",
    alt: "Ученици от 10. клас се подготвят за НВО в Хралупата",
  },
  {
    dir: "kursove/nvo-12-klas",
    photo: "images/nvo-12-klas-og.png",
    title: "Подготовка за ДЗИ 12. клас",
    subtitle: "Матури по БЕЛ и математика",
    alt: "Ученици от 12. клас се подготвят за държавните зрелостни изпити в Хралупата",
  },
  {
    dir: "programirane",
    photo: "images/programirane-deca.png",
    title: "Програмиране и роботика",
    subtitle: "Игри, логика и практически проекти за деца",
    alt: "Деца програмират на лаптопи и сглобяват робот в Хралупата",
  },
  {
    dir: "testove",
    photo: "images/angliyski-deca.png",
    title: "Онлайн тест по английски",
    subtitle: "Определете нивото на детето",
    alt: "Деца учат английски език в Хралупата",
  },
  {
    dir: "rabotilnici",
    photo: "images/rabotilnici/koledni-rabotilnici.png",
    title: "Коледни работилници за деца",
    subtitle: "Празнично творчество в центъра на София",
    alt: "Деца творят на празнична коледна работилница в Хралупата",
  },
  {
    dir: "polezno",
    photo: "images/photo-playroom.png",
    title: "Информация за родители",
    subtitle: "Работно време, дневен режим, храна и цени",
    alt: "Деца в игралната стая на занималня Хралупата",
  },
  {
    dir: "za-nas",
    photo: "images/photo-classroom-road.png",
    title: "За Хралупата",
    subtitle: "Ученическа занималня в центъра на София",
    alt: "Ученици в светла стая на занималня Хралупата",
  },
  {
    dir: "kontakti",
    photo: "images/banner-exterior.png",
    title: "Контакти и записване",
    subtitle: "ул. „Княз Борис I“ 127, София",
    alt: "Банерът на занималня Хралупата на фасадата на сградата в София",
  },
]

// Satori cannot hyphenate, so the longest word must fit the 446px text column on one line.
function titleSize(title) {
  const longestWord = Math.max(...title.split(/\s+/).map((w) => w.length))
  return Math.min(58, Math.floor(446 / (longestWord * 0.66)))
}

function card({ photo, logo, title, subtitle }) {
  return h(
    "div",
    { style: { width: 1200, height: 630, display: "flex", backgroundColor: brand.orange, fontFamily: "Nunito" } },
    h("img", { src: photo, width: 640, height: 630, style: { width: 640, height: 630, objectFit: "cover" } }),
    h(
      "div",
      {
        style: {
          width: 560,
          height: 630,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "48px 52px",
          borderLeft: `10px solid ${brand.dark}`,
        },
      },
      h(
        "div",
        { style: { display: "flex", alignItems: "center", gap: 20 } },
        h("img", { src: logo, width: 112, height: 112, style: { borderRadius: 56, border: `4px solid ${brand.cream}` } }),
        h(
          "div",
          { style: { display: "flex", flexDirection: "column" } },
          h("div", { style: { fontSize: 40, fontWeight: 800, color: brand.cream, lineHeight: 1.1 } }, "Хралупата"),
          h("div", { style: { fontSize: 22, fontWeight: 600, color: brand.soft } }, "Ученическа занималня · София"),
        ),
      ),
      h(
        "div",
        { style: { display: "flex", flexDirection: "column", gap: 18 } },
        h("div", { style: { fontSize: titleSize(title), fontWeight: 800, color: brand.cream, lineHeight: 1.08 } }, title),
        h("div", { style: { fontSize: 28, fontWeight: 600, color: brand.soft, lineHeight: 1.35 } }, subtitle),
      ),
      h(
        "div",
        { style: { display: "flex" } },
        h(
          "div",
          {
            style: {
              display: "flex",
              backgroundColor: brand.cream,
              color: brand.ink,
              fontSize: 26,
              fontWeight: 800,
              padding: "10px 24px",
              borderRadius: 999,
            },
          },
          "хралупата.com",
        ),
      ),
    ),
  )
}

const fonts = [
  { name: "Nunito", data: await loadFont(600), weight: 600, style: "normal" },
  { name: "Nunito", data: await loadFont(800), weight: 800, style: "normal" },
]
const logo = await dataUri("images/logo-round.png")

for (const page of pages) {
  const res = new ImageResponse(card({ ...page, photo: await dataUri(page.photo), logo }), { width: 1200, height: 630, fonts })
  const png = Buffer.from(await res.arrayBuffer())
  const dir = path.join(root, "app", page.dir)
  for (const name of ["opengraph-image", "twitter-image"]) {
    await writeFile(path.join(dir, `${name}.png`), png)
    await writeFile(path.join(dir, `${name}.alt.txt`), page.alt)
  }
  console.log(`app/${page.dir || "."}: ${(png.length / 1024).toFixed(0)} KB`)
}
