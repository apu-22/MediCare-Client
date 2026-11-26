import Image from "next/image"
import Link from "next/link"
import { BadgeCheck, Calendar } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const HIGHLIGHTS = [
  {
    value: "10+ Yrs",
    label: "Clinical Experience",
    accent: "text-[#005c8a]",
  },
  {
    value: "Instant",
    label: "SMS Token Sync",
    accent: "text-emerald-600",
  },
  {
    value: "Zero",
    label: "Waiting Line Queue",
    accent: "text-[#005c8a]",
  },
]

export default function BannerPage() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50/80 via-white to-white py-14 sm:py-18 lg:py-22">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Left Column: Copy, CTAs & Highlights */}
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#edf1ff] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#005c8a] uppercase">
            <span
              className="size-2 rounded-full bg-emerald-600"
              aria-hidden="true"
            />
            <span>Smart Chamber Dispatch &amp; Records</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            Your Health,{" "}
            <span className="block text-[#005c8a]">Our Priority.</span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Experience attentive, personal care without the waiting-room chaos.
            Book your chamber consultation, track your live queue token, and
            access digital prescription records effortlessly.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/book-appointment"
              className={cn(
                buttonVariants({ variant: "default" }),
                "h-11 gap-2 rounded-lg bg-[#005c8a] px-6 text-sm font-medium text-white shadow-sm hover:bg-[#004a70]"
              )}
            >
              <Calendar className="size-4" aria-hidden="true" />
              <span>Book an Appointment</span>
            </Link>

          </div>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-200/80 pt-8">
            {HIGHLIGHTS.map(({ value, label, accent }) => (
              <div key={label} className="flex flex-col">
                <dt className="text-xs font-medium text-slate-500">{label}</dt>
                <dd
                  className={cn(
                    "order-first text-xl font-bold tracking-tight sm:text-2xl",
                    accent
                  )}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Column: Banner Visual & Live Status Overlays */}
        <div className="relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-xl shadow-slate-900/5 lg:aspect-[5/4]">
            <Image
              src="/images/banner.webp"
              alt="Doctor consulting with a patient in a personal medical chamber"
              fill
              fetchPriority="high"
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

            {/* Top-left live status pill */}
            <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-medium shadow-md ring-1 ring-slate-900/5 backdrop-blur-sm">
              <span
                className="size-2 rounded-full bg-emerald-600"
                aria-hidden="true"
              />
              <span className="text-slate-700">Chamber Open Today</span>
              <span className="text-slate-300" aria-hidden="true">
                &bull;
              </span>
              <span className="font-semibold text-[#005c8a]">
                Token #14 Active
              </span>
            </div>

            {/* Bottom rating & certification card */}
            <div className="absolute inset-x-4 bottom-4 z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/95 p-3.5 shadow-lg ring-1 ring-slate-900/5 backdrop-blur-sm sm:p-4">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#005c8a]">
                  <BadgeCheck className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    4.9 / 5.0 Rating
                  </p>
                  <p className="text-xs text-slate-500">
                    2,500+ Verified Patient Consultations
                  </p>
                </div>
              </div>

              <span className="shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                100% Board Certified
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
