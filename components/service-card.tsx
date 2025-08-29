import Link from "next/link"

export function ServiceCard({
  title,
  description,
  href,
  imageAlt,
  imageSrc,
}: {
  title: string
  description: string
  href: string
  imageAlt: string
  imageSrc?: string
}) {
  return (
    <article className="rounded-lg border border-slate-200 overflow-hidden bg-white">
      <img
        src={imageSrc ?? "/placeholder.svg?height=160&width=320&query=industrial%20service"}
        alt={imageAlt}
        className="w-full h-auto"
      />
      <div className="p-4">
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        <p className="mt-1 text-sm text-slate-700 leading-relaxed">{description}</p>
        <div className="mt-3">
          <Link href={href} className="text-sm font-medium text-blue-700 hover:underline">
            Learn more →
          </Link>
        </div>
      </div>
    </article>
  )
}
