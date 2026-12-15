"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Building2, Clock, Mail, MapPin, Phone, Send } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { getDoctor } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

const DEFAULT_CHAMBER = {
  chamberName: "MediCare Chamber",
  chamberAddress: "Arambag, Road-107, Dhaka",
  phone: "+880 1712821902",
  hours: "Sat–Thu, 9:30 AM – 8:00 PM",
  closedDays: ["Friday"],
}

export default function VisitChamber() {
  const [chamber, setChamber] = useState(DEFAULT_CHAMBER)

  useEffect(() => {
    let active = true
    getDoctor().then((doctor) => {
      if (!active || !doctor) return
      setChamber({
        chamberName: doctor.chamberName || DEFAULT_CHAMBER.chamberName,
        chamberAddress: doctor.chamberAddress || DEFAULT_CHAMBER.chamberAddress,
        phone: doctor.phone || DEFAULT_CHAMBER.phone,
        hours: doctor.hours || DEFAULT_CHAMBER.hours,
        closedDays:
          doctor.closedDays && doctor.closedDays.length > 0
            ? doctor.closedDays
            : DEFAULT_CHAMBER.closedDays,
      })
    })
    return () => {
      active = false
    }
  }, [])

  const encodedAddress = encodeURIComponent(chamber.chamberAddress)
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`
  const embedMapUrl = `https://www.google.com/maps?q=${encodedAddress}&output=embed`
  const telHref = `tel:${chamber.phone.replace(/\s+/g, "")}`
  const closedLabel = chamber.closedDays.join(", ")

  return (
    <section
      id="visit-chamber"
      className="scroll-mt-16 bg-[#f8fafc] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#005c8a] uppercase">
            Personal Chamber Location
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Visit Our Chamber
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Chamber Details Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-3.5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#005c8a] text-white shadow-xs">
                  <Building2 className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {chamber.chamberName}
                  </h3>
                  <p className="text-xs font-medium text-slate-500">
                    Private Outpatient Consultation Suite
                  </p>
                </div>
              </div>

              <dl className="mt-7 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-[#005c8a]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-slate-900">Address</dt>
                    <dd className="mt-0.5 text-slate-600">
                      {chamber.chamberAddress}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 size-4 shrink-0 text-[#005c8a]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-slate-900">
                      Direct Chamber Line
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={telHref}
                        className="text-slate-600 transition-colors hover:text-[#005c8a]"
                      >
                        {chamber.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 size-4 shrink-0 text-[#005c8a]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-slate-900">
                      Chamber Registry Desk
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href="mailto:appointments@medicarechambers.com"
                        className="text-slate-600 transition-colors hover:text-[#005c8a]"
                      >
                        appointments@medicarechambers.com
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 size-4 shrink-0 text-[#005c8a]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-slate-900">
                      Visiting &amp; Chamber Hours
                    </dt>
                    <dd className="mt-0.5 space-y-0.5 text-slate-600">
                      <p>{chamber.hours}</p>
                      <p>{closedLabel}: Closed (Emergency Appointment Only)</p>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "secondary" }),
                "mt-8 h-11 w-full gap-2 rounded-xl bg-[#edf1ff] text-sm font-semibold text-[#005c8a] hover:bg-[#e2e8ff]"
              )}
            >
              <span>Send Reception a Quick Message</span>
              <Send className="size-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Right Column: Interactive Map & Directions Overlay */}
          <div className="relative min-h-[360px] overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-xs lg:col-span-7 lg:min-h-full">
            <iframe
              src={embedMapUrl}
              title={`${chamber.chamberName} location at ${chamber.chamberAddress}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />

            <div className="absolute inset-x-4 bottom-4 z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/95 p-3.5 shadow-lg ring-1 ring-slate-900/5 backdrop-blur-sm sm:p-4">
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {chamber.chamberName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {chamber.chamberAddress}
                  </p>
                </div>
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-9 rounded-lg bg-[#005c8a] px-4 text-xs font-semibold text-white hover:bg-[#004a70]"
                )}
              >
                Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
