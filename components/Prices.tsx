import { formatFrom, pricing } from "@/lib/pricing"
import type { Lang } from "@/lib/home-content"

const serif = { fontFamily: "var(--font-cormorant), Georgia, serif", fontWeight: 500 } as const

export function PriceList({ lang }: { lang: Lang }) {
  const t = pricing[lang]
  return (
    <div>
      <ul className="divide-y divide-[#C9A84C]/20 border-y border-[#C9A84C]/20">
        {t.items.map((item) => (
          <li key={item.name} className="py-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <div>
              <span className="text-xl text-[#2c2c2c]" style={serif}>{item.name}</span>
              {item.note && <span className="block text-sm text-[#5a5a5a] mt-1">{item.note}</span>}
            </div>
            <span className="text-lg text-[#8a6524] whitespace-nowrap">{formatFrom(item.price, lang)}</span>
          </li>
        ))}
      </ul>
      <p className="text-sm text-[#5a5a5a] mt-4">{t.note}</p>
    </div>
  )
}

export function TravelFees({ lang }: { lang: Lang }) {
  const t = pricing[lang].travel
  return (
    <div className="bg-[#faf7f2] border border-[#C9A84C]/20 p-6 md:p-8">
      <h3 className="text-2xl text-[#2c2c2c] mb-3" style={serif}>{t.title}</h3>
      <p className="text-sm text-[#5a5a5a] leading-relaxed mb-5">{t.intro}</p>
      <dl className="divide-y divide-[#C9A84C]/20">
        {t.rows.map((r) => (
          <div key={r.distance} className="py-3 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-4 text-sm">
            <dt className="text-[#2c2c2c] font-bold">{r.distance}</dt>
            <dd className="text-[#5a5a5a]">{r.fee}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
