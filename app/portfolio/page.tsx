import { Section } from "@/components/section"

const items = [
  {
    title: "Front End Carrier Trolley",
    q: "front end carrier trolley storage transport",
    alt: "Front end carrier trolley",
  },
  { title: "Stainless Steel Trolley", q: "stainless steel trolley heavy duty", alt: "Stainless steel trolley" },
  { title: "Gear Box Handling Trolley", q: "gear box handling trolley", alt: "Gear box handling trolley" },
  { title: "Transaxle Pallet", q: "transaxle handling pallet", alt: "Transaxle pallet" },
  {
    title: "Engine & Transmission Pallet",
    q: "engine transmission storage pallet",
    alt: "Engine & transmission pallet",
  },
  { title: "Safety Railings", q: "industrial safety railings", alt: "Safety railings" },
  { title: "Machine Guarding", q: "machine guarding enclosure", alt: "Machine guarding" },
  { title: "Industrial Ladder", q: "industrial ladder fabrication", alt: "Industrial ladder" },
]

export default function PortfolioPage() {
  return (
    <>
      <Section
        title="Projects & Products"
        subtitle="A selection of our material handling, safety, and fabrication work."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <figure key={it.title} className="rounded-lg border border-slate-200 bg-white overflow-hidden">
              <img
                src={`/abstract-geometric-shapes.png?height=200&width=320&query=${encodeURIComponent(it.q)}`}
                alt={it.alt}
                className="w-full h-auto"
              />
              <figcaption className="p-3 text-sm font-medium text-slate-900">{it.title}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </>
  )
}
