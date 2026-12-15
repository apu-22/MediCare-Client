"use client"

import Link from "next/link"
import { Calendar, Phone, Stethoscope } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { useSession } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

const ROLE_CTA = {
  doctor: {
    label: "Open Doctor Console",
    href: "/dashboard/doctor",
    icon: Stethoscope,
  },
  receptionist: {
    label: "Book Desk Appointment",
    href: "/dashboard/receptionist/appointment-booking",
    icon: Calendar,
  },
  patient: {
    label: "Book Chamber Appointment Now",
    href: "/dashboard/patient/book-appointment",
    icon: Calendar,
  },
} as const

export default function CtaBanner() {
  const { data: session } = useSession()
  const role = (session?.user?.role as keyof typeof ROLE_CTA) || "patient"
  const cta = ROLE_CTA[role] ?? ROLE_CTA.patient
  const CtaIcon = cta.icon

  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#005c8a] to-[#0073ab] px-6 py-10 shadow-lg sm:px-10 sm:py-12 lg:px-14">
          {/* Decorative background rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-24 size-80 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -bottom-20 size-56 rounded-full border border-white/10"
          />

          <div className="relative z-10 max-w-2xl">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-sky-50 uppercase">
              Priority Health Scheduling
            </span>

            <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Ready to Prioritize Your Health?
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-sky-100 sm:text-base">
              Choose a convenient time, reserve your personal chamber slot, and
              skip waiting lines entirely with real-time digital tokens.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href={cta.href}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-11 gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-[#005c8a] shadow-xs hover:bg-sky-50"
                )}
              >
                <CtaIcon className="size-4" aria-hidden="true" />
                <span>{cta.label}</span>
              </Link>

              <a
                href="tel:+8801711000000"
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "h-11 gap-2 rounded-lg border border-white/20 bg-white/15 px-5 text-sm font-medium text-white hover:bg-white/25 hover:text-white"
                )}
              >
                <Phone className="size-4" aria-hidden="true" />
                <span>Call Hotline: +880 1711-000000</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
