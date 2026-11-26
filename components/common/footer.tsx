import Image from "next/image"
import Link from "next/link"
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react"

const CHAMBER_LINKS = [
  { href: "/doctors", label: "Find Specialists" },
  { href: "/branches", label: "Chamber Branches" },
  { href: "/diagnostics", label: "Diagnostic Services" },
  { href: "/book-appointment", label: "Book Appointment" },
]

const PATIENT_LINKS = [
  { href: "/login", label: "Patient Portal Login" },
  { href: "/standards", label: "Clinical Standards" },
  { href: "/contact", label: "Help Desk & Triage" },
  { href: "/privacy", label: "Medical Privacy Terms" },
]

export default function FooterPage() {
  return (
    <footer className="border-t border-[#dce7f0] bg-[#f4f8fb]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Compliance */}
          <div className="sm:col-span-2 lg:col-span-5 lg:pr-8">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/logo.jpg"
                alt="MediCare Medical Services logo"
                width={48}
                height={48}
                className="size-12 rounded-full bg-white object-cover shadow-xs ring-1 ring-slate-200/80"
              />
              <span className="flex flex-col leading-none">
                <span className="text-lg font-bold tracking-tight text-[#005c8a]">
                  MediCare
                </span>
                <span className="mt-0.5 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                  Personal Doctor &amp; Chambers
                </span>
              </span>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600">
              Dedicated personal doctor consultations, digital prescription
              records, and seamless chamber scheduling—designed around attentive,
              one-on-one clinical care.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-slate-700">
              <ShieldCheck
                className="size-4 text-emerald-600"
                aria-hidden="true"
              />
              <span>HIPAA &amp; HITECH Certified Architecture</span>
            </div>
          </div>

          {/* Chamber Care */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-slate-900">
              Chamber Care
            </h2>
            <ul className="mt-3.5 space-y-2.5">
              {CHAMBER_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-slate-600 transition-colors hover:text-[#005c8a]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient Care */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-slate-900">
              Patient Care
            </h2>
            <ul className="mt-3.5 space-y-2.5">
              {PATIENT_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-slate-600 transition-colors hover:text-[#005c8a]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Central Chamber */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-slate-900">
              Central Chamber
            </h2>
            <ul className="mt-3.5 space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-[#005c8a]"
                  aria-hidden="true"
                />
                <span>Metro Medical Center, Suite 400, Healthcare Blvd</span>
              </li>
              <li>
                <a
                  href="tel:+18006334227"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#005c8a]"
                >
                  <Phone
                    className="size-4 shrink-0 text-[#005c8a]"
                    aria-hidden="true"
                  />
                  <span>+1 (800) 633-4227</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:care@medicarechambers.com"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#005c8a]"
                >
                  <Mail
                    className="size-4 shrink-0 text-[#005c8a]"
                    aria-hidden="true"
                  />
                  <span>care@medicarechambers.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Status & Legal Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 rounded-xl border border-[#dce7f0] bg-white px-5 py-3.5 text-xs text-slate-600 shadow-2xs sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} MediCare Personal Doctor Services.
            All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
              <span
                className="size-2 rounded-full bg-emerald-600"
                aria-hidden="true"
              />
              <span>Operational Status: Normal</span>
            </span>
            <Link
              href="/privacy"
              className="font-medium text-slate-700 transition-colors hover:text-[#005c8a]"
            >
              Privacy Policy &amp; Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
