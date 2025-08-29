"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

// Color system (4 colors total used in classes):
// - Primary: blue-700
// - Accent: amber-500
// - Neutrals: white, slate-900
const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
]

export function SiteHeader() {
  const pathname = usePathname()
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2" aria-label="Gold Star Engineering Home">
          <div className="h-8 w-8 rounded bg-blue-700" aria-hidden />
          <div className="font-semibold text-slate-900">Gold Star Engineering</div>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium text-slate-700 hover:text-blue-700 transition-colors",
                pathname === item.href && "text-blue-700",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="tel:+919326447475" className="hidden sm:inline-flex text-sm text-slate-700 hover:text-blue-700">
            +91 93264 47475
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-md bg-amber-500 px-3 py-2 text-sm font-medium text-white hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </header>
  )
}
