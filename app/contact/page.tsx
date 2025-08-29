"use client"

import { Section } from "@/components/section"

export default function ContactPage() {
  return (
    <>
      <Section title="Contact Us" subtitle="Reach out for inquiries, quotes, or service requests.">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="rounded-lg border border-slate-200 p-4 bg-white">
              <h3 className="font-semibold text-slate-900">Address</h3>
              <p className="mt-2 text-sm text-slate-700">
                Vande Mataram Appartment, Shop no.04, Ring-Road, Laxmi Nagar, Phaltan, Dist-Satara, Maharashtra, India.
              </p>
              <div className="mt-4 text-sm text-slate-700 space-y-2">
                <p>
                  <strong>Phone/WhatsApp:</strong>{" "}
                  <a className="text-blue-700 hover:underline" href="tel:+919326447475">
                    +91 93264 47475
                  </a>
                </p>
                <p>
                  <strong>Email:</strong>{" "}
                  <a className="text-blue-700 hover:underline" href="mailto:info@goldstar.example">
                    info@goldstar.example
                  </a>
                </p>
              </div>
            </div>
            <div className="mt-4 rounded-lg overflow-hidden border border-slate-200 bg-white">
              <iframe
                title="Gold Star Engineering Location"
                src="https://www.google.com/maps?q=Laxmi+Nagar+Phaltan+Satara+Maharashtra&output=embed"
                className="w-full h-64"
              />
            </div>
          </div>
          <form
            className="rounded-lg border border-slate-200 p-4 bg-white grid gap-3"
            action="#"
            onSubmit={(e) => e.preventDefault()}
            aria-label="Quick Inquiry"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-900">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-700"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-slate-900">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-700"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-900">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-700"
              />
            </div>
            <button
              type="submit"
              className="mt-2 inline-flex items-center rounded-md bg-amber-500 px-4 py-2 text-white font-medium hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            >
              Send Inquiry
            </button>
            <p className="text-xs text-slate-500">
              This is a demo form. Use the phone/WhatsApp number for immediate assistance.
            </p>
          </form>
        </div>
      </Section>
    </>
  )
}
