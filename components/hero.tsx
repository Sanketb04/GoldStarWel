import Link from "next/link"

export function Hero() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="text-balance text-3xl md:text-4xl font-semibold text-slate-900">
              Experts in Welding, Fabrication & AC Services
            </h1>
            <p className="mt-3 text-slate-700 leading-relaxed">
              End-to-end solutions: TIG, CO₂ & Arc welding, stainless steel works, custom trolleys, railings & ladders,
              material handling pallets, AC installation & repair, and cooling & dairy systems.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-md bg-amber-500 px-4 py-2 text-white font-medium hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
              >
                Get a Quote
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center rounded-md border border-slate-300 px-4 py-2 text-slate-800 hover:border-slate-400"
              >
                Explore Services
              </Link>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 overflow-hidden">
            <img
              src="/industrial-welding-and-fabrication-workshop.png"
              alt="Industrial welding and fabrication workshop"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
