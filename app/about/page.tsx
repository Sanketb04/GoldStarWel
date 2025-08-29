import { Section } from "@/components/section"

export default function AboutPage() {
  return (
    <>
      <Section
        title="About Gold Star Engineering"
        subtitle="Serving Phaltan, Satara, Maharashtra and surrounding regions."
      >
        <div className="prose prose-slate max-w-none">
          <p className="text-slate-700 leading-relaxed">
            We are a multidisciplinary engineering services company delivering Welding & Fabrication, Material Handling,
            Safety & Ladders, AC Services, and Cooling & Dairy Solutions. Our mission is to deliver durable products,
            safe installations, and responsive service—every time.
          </p>
          <ul className="mt-4 list-disc pl-5 text-slate-700">
            <li>Mission: Quality, Safety, Durability</li>
            <li>Expertise: TIG, CO₂, Arc welding with on-site capability</li>
            <li>Custom Fabrication: Trolleys, safety railings, ladders</li>
            <li>Coverage: Phaltan • Satara • Maharashtra</li>
          </ul>
        </div>
      </Section>
    </>
  )
}
