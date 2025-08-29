import { Hero } from "@/components/hero"
import { Section } from "@/components/section"
import { ServiceCard } from "@/components/service-card"
import Link from "next/link"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Section
        title="Our Core Services"
        subtitle="From precision welding and robust material handling to reliable AC servicing and dairy cooling systems."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            title="Welding & Fabrication"
            description="TIG, CO₂ & Arc welding, stainless steel works, and custom fabrication for trolleys, railings, and ladders."
            href="/services#welding"
            imageAlt="Welding services"
            imageSrc="/welding-fabrication-tig-co2-arc-stainless-steel.png"
          />
          <ServiceCard
            title="Material Handling"
            description="Custom trolleys and engineered pallets for storage and transport—built for durability and precision."
            href="/services#material-handling"
            imageAlt="Material handling trolleys and pallets"
            imageSrc="/industrial-trolleys-pallets-material-handling.png"
          />
          <ServiceCard
            title="Industrial Ladders & Safety"
            description="Machine guarding, safety railings, and ladders for industrial and domestic applications."
            href="/services#safety"
            imageAlt="Industrial ladders and safety railings"
            imageSrc="/industrial-ladders-safety-railings-machine-guardin.png"
          />
          <ServiceCard
            title="AC Services"
            description="Installation, repair & maintenance, piping, gas filling, and AMCs to keep systems efficient."
            href="/services#ac-services"
            imageAlt="AC installation and repair"
            imageSrc="/air-conditioner-installation-repair-maintenance.png"
          />
          <ServiceCard
            title="Cooling & Dairy Solutions"
            description="Cooling systems and dairy equipment support with reliable spare parts supply."
            href="/services#cooling-dairy"
            imageAlt="Cooling and dairy equipment"
            imageSrc="/dairy-cooling-equipment-milk-chiller.png"
          />
          <ServiceCard
            title="Spare Parts Supply"
            description="Cables, bearings, fans, high-voltage mercury bulbs, standard spares and related components."
            href="/services#spares"
            imageAlt="Mechanical and electrical spare parts"
            imageSrc="/industrial-spare-parts-cables-bearings-fans-bulbs.png"
          />
        </div>
      </Section>

      <Section
        title="Why Choose Us"
        subtitle="Built on engineering principles: orientation, resting, ease of handling, space utilization, precision."
      >
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Expertise", desc: "Skilled TIG, CO₂, and Arc welders with on-site capabilities." },
            {
              title: "Quality",
              desc: "Stainless steel works and robust fabrication that stands up to heavy-duty use.",
            },
            { title: "Durability", desc: "Engineered trolleys, pallets, and ladders designed for long service life." },
            { title: "Safety", desc: "Machine guarding and railings built to stringent standards." },
          ].map((i) => (
            <li key={i.title} className="rounded-lg border border-slate-200 p-4 bg-white">
              <div className="font-semibold text-slate-900">{i.title}</div>
              <p className="mt-1 text-sm text-slate-700 leading-relaxed">{i.desc}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Ready to discuss your requirement?">
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-md bg-amber-500 px-4 py-2 text-white font-medium hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
          >
            Contact Us
          </Link>
          <a
            href="tel:+919326447475"
            className="inline-flex items-center rounded-md border border-slate-300 px-4 py-2 text-slate-800 hover:border-slate-400"
          >
            Call +91 93264 47475
          </a>
        </div>
      </Section>
    </>
  )
}
