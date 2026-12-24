import type { Lang } from "@/lib/home-content"

// Starting prices and travel fees, in one place: the home page, the service
// pages and the structured data all read them from here.

/** HUF, "from" prices for the planning work itself. */
export const PRICE_FROM = {
  coordination: 150_000,
  partial: 280_000,
  full: 450_000,
  family: 60_000,
  corporate: 200_000,
} as const

export const formatFrom = (huf: number, lang: Lang = "hu") => {
  const n = String(huf).replace(/\B(?=(\d{3})+$)/g, lang === "hu" ? "\u00a0" : ",")
  return lang === "hu" ? `${n}\u00a0Ft-tól` : `from HUF\u00a0${n}`
}

export const pricing = {
  hu: {
    label: "Árak",
    title: "Átlátható díjak",
    items: [
      { name: "Nagy napi koordináció", price: PRICE_FROM.coordination },
      { name: "Részleges szervezés", price: PRICE_FROM.partial },
      { name: "Teljes szervezés", price: PRICE_FROM.full },
      { name: "Családi rendezvények", price: PRICE_FROM.family },
      { name: "Céges rendezvények", note: "Évzáró, céges karácsony, csapatépítő", price: PRICE_FROM.corporate },
    ] as { name: string; note?: string; price: number }[],
    note: "Az árak a szervezés díját jelentik; a helyszín és a szolgáltatók költsége ezen felül értendő.",
    travel: {
      title: "Kiszállás az ország egész területén",
      intro: "Budapest teljes területén és Szigetszentmiklós 30 km-es körzetében díjmentes. Ezen túl a kiszállási díjat Szigetszentmiklóstól számoljuk.",
      rows: [
        { distance: "Budapest és környéke", fee: "benne van az árban" },
        { distance: "30–60 km", fee: "egyszeri átalány minden szolgáltatásnál: koordinációnál 15 000 Ft, szervezésnél 30 000 Ft" },
        { distance: "60 km felett", fee: "150 Ft/km, oda-vissza, minden személyes alkalomra" },
      ],
    },
  },
  en: {
    label: "Prices",
    title: "Transparent fees",
    items: [
      { name: "Wedding-day coordination", price: PRICE_FROM.coordination },
      { name: "Partial planning", price: PRICE_FROM.partial },
      { name: "Full planning", price: PRICE_FROM.full },
      { name: "Family celebrations", price: PRICE_FROM.family },
      { name: "Corporate events", note: "Year-end and Christmas parties, team-buildings", price: PRICE_FROM.corporate },
    ] as { name: string; note?: string; price: number }[],
    note: "Prices cover the planning fee; the venue and vendors are charged separately.",
    travel: {
      title: "Available anywhere in Hungary",
      intro: "Travel is free throughout Budapest and within 30 km of Szigetszentmiklós. Beyond that, the travel fee is calculated from Szigetszentmiklós.",
      rows: [
        { distance: "Budapest and surroundings", fee: "included in the price" },
        { distance: "30–60 km", fee: "one-off flat fee for every service: HUF 15,000 for coordination, HUF 30,000 for planning" },
        { distance: "Over 60 km", fee: "HUF 150/km, both ways, for each in-person occasion" },
      ],
    },
  },
}
