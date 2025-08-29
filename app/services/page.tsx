import { Section } from "@/components/section"

export default function ServicesPage() {
  return (
    <>
      <Section title="Services" subtitle="Detailed offerings grouped by category." />
      <Section
        title="Welding & Fabrication"
        subtitle="TIG, CO₂, Arc welding. Stainless steel works. Custom fabrication."
      >
        <div id="welding" className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 overflow-hidden">
            <img src="/on-site-welding-stainless-steel.png" alt="On-site welding stainless steel" />
          </div>
          <ul className="text-slate-700 leading-relaxed list-disc pl-5">
            <li>TIG, CO₂, and Arc welding (including on-site work)</li>
            <li>Stainless steel works of all types</li>
            <li>Custom fabrication: trolleys, safety railings, ladders</li>
          </ul>
        </div>
      </Section>

      <Section
        title="Material Handling Solutions"
        subtitle="Engineered for product orientation, resting, handling ease, space optimization, and transport precision."
      >
        <div id="material-handling" className="grid gap-6">
          <div>
            <h3 className="font-semibold text-slate-900">Trolleys</h3>
            <p className="mt-1 text-slate-700 leading-relaxed">
              Custom heavy-duty trolleys built for durability and your exact use-case.
            </p>
            <div className="mt-3 rounded-lg border border-slate-200 overflow-hidden">
              <img src="/front-end-carrier-storage-transport-trolley.png" alt="Front End Carrier Storage & Transport Trolley" />
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Pallets</h3>
            <p className="mt-1 text-slate-700 leading-relaxed">
              Storage and transport pallets for transaxle, engine & transmission handling.
            </p>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              <img
                src="/stainless-steel-trolley.png"
                alt="Stainless Steel Trolley"
                className="rounded-lg border border-slate-200"
              />
              <img
                src="/gear-box-handling-trolley.png"
                alt="Gear Box Handling Trolley"
                className="rounded-lg border border-slate-200"
              />
              <img
                src="/transaxle-handling-transport-pallet.png"
                alt="Transaxle Handling and Transport Pallet"
                className="rounded-lg border border-slate-200"
              />
              <img
                src="/engine-transmission-storage-pallet.png"
                alt="Engine and Transmission Storage and Transport Pallet"
                className="rounded-lg border border-slate-200"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Safety Railings & Machine Guarding"
        subtitle="Protection for workers — made to meet stringent quality standards."
      >
        <div id="safety" className="grid gap-4 md:grid-cols-2">
          <img
            src="/machine-guarding-safety-railings.png"
            alt="Machine guarding and safety railings"
            className="rounded-lg border border-slate-200"
          />
          <ul className="text-slate-700 leading-relaxed list-disc pl-5">
            <li>Custom safety railings and guarding solutions</li>
            <li>Industrial-grade materials and fittings</li>
            <li>On-site fabrication and installation available</li>
          </ul>
        </div>
      </Section>

      <Section
        title="Industrial Ladders"
        subtitle="All types of ladders for industrial and domestic use—engineered for strength and reliability."
      >
        <div id="ladders" className="grid gap-4 md:grid-cols-2">
          <img
            src="/industrial-ladders-fabrication.png"
            alt="Industrial ladders"
            className="rounded-lg border border-slate-200"
          />
          <ul className="text-slate-700 leading-relaxed list-disc pl-5">
            <li>Platform, extension, and custom ladders</li>
            <li>Non-slip steps and safety features</li>
            <li>Compliant with industrial safety standards</li>
          </ul>
        </div>
      </Section>

      <Section title="AC Services" subtitle="Repair, maintenance, installation, piping, gas filling, and AMCs.">
        <div id="ac-services" className="grid gap-4 md:grid-cols-2">
          <img
            src="/ac-installation-repair-technician.png"
            alt="AC installation and repair technician"
            className="rounded-lg border border-slate-200"
          />
          <ul className="text-slate-700 leading-relaxed list-disc pl-5">
            <li>AC installation, uninstallation</li>
            <li>AC repair & maintenance</li>
            <li>AC piping, gas filling</li>
            <li>AMC (Annual Maintenance Contracts)</li>
          </ul>
        </div>
      </Section>

      <Section title="Cooling & Dairy Solutions" subtitle="Cooling systems and dairy equipment support.">
        <div id="cooling-dairy" className="grid gap-4 md:grid-cols-2">
          <img
            src="/dairy-cooling-systems-equipment.png"
            alt="Dairy cooling systems"
            className="rounded-lg border border-slate-200"
          />
          <ul className="text-slate-700 leading-relaxed list-disc pl-5">
            <li>Installation and servicing of cooling systems</li>
            <li>Dairy equipment maintenance</li>
            <li>Spare parts supply</li>
          </ul>
        </div>
      </Section>

      <Section title="Spare Parts" subtitle="Mechanical and electrical components.">
        <div id="spares" className="grid gap-2">
          <ul className="text-slate-700 leading-relaxed list-disc pl-5">
            <li>Gun of various types and compatible cables</li>
            <li>Balls (bearings)</li>
            <li>Fans</li>
            <li>High-Voltage Mercury Bulbs</li>
            <li>Standard Spare Parts and related components</li>
          </ul>
        </div>
      </Section>
    </>
  )
}
