import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 grid gap-6 md:grid-cols-3">
        <div>
          <div className="font-semibold text-slate-900">Gold Star Engineering</div>
          <p className="mt-2 text-sm text-slate-600 text-pretty">Experts in Welding, Fabrication & AC Services</p>
          <p className="mt-3 text-sm text-slate-700">
            Vande Mataram Appartment, Shop no.04, Ring-Road, Laxmi Nagar, Phaltan, Dist-Satara, Maharashtra, India.
          </p>
        </div>
        <div>
          <div className="font-semibold text-slate-900">Quick Links</div>
          <ul className="mt-2 space-y-2 text-sm">
            <li>
              <Link href="/services#welding" className="text-slate-700 hover:text-blue-700">
                Welding & Fabrication
              </Link>
            </li>
            <li>
              <Link href="/services#material-handling" className="text-slate-700 hover:text-blue-700">
                Material Handling
              </Link>
            </li>
            <li>
              <Link href="/services#ladders" className="text-slate-700 hover:text-blue-700">
                Industrial Ladders
              </Link>
            </li>
            <li>
              <Link href="/services#ac-services" className="text-slate-700 hover:text-blue-700">
                AC Services
              </Link>
            </li>
            <li>
              <Link href="/services#cooling-dairy" className="text-slate-700 hover:text-blue-700">
                Cooling & Dairy
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-slate-900">Contact</div>
          <ul className="mt-2 space-y-2 text-sm text-slate-700">
            <li>
              <a href="tel:+919326447475" className="hover:text-blue-700">
                Phone/WhatsApp: +91 93264 47475
              </a>
            </li>
            <li>
              <a href="mailto:info@goldstar.example" className="hover:text-blue-700">
                Email: info@goldstar.example
              </a>
            </li>
            <li>
              <Link href="/contact" className="text-amber-600 hover:text-amber-700">
                Contact Form →
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-slate-500">
          © {new Date().getFullYear()} Gold Star Engineering. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
