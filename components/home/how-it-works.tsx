import { CalendarClock, DoorOpen, TicketCheck } from "lucide-react"

import { ScrollStagger, StaggerItem } from "@/components/ui/motion-primitives"
import { cn } from "@/lib/utils"

const STEPS = [
  {
    number: "01",
    title: "Pick Your Time Slot",
    description:
      "Check the doctor's available chamber hours, select a convenient 15-minute slot, and enter your basic visit details.",
    icon: CalendarClock,
    badgeClass: "bg-[#005c8a] text-white",
    iconClass: "text-[#005c8a]",
  },
  {
    number: "02",
    title: "Get Your Digital Token",
    description:
      "Confirm your appointment in seconds and receive an instant SMS & portal token number with live queue tracking.",
    icon: TicketCheck,
    badgeClass: "bg-teal-700 text-white",
    iconClass: "text-teal-700",
  },
  {
    number: "03",
    title: "Visit the Chamber",
    description:
      "Arrive right on your token turn without standing in reception queues, and receive your digital prescription after consultation.",
    icon: DoorOpen,
    badgeClass: "bg-emerald-700 text-white",
    iconClass: "text-emerald-700",
  },
]

export default function HowItWorks() {
  return (
    <section className="bg-[#f8fafc] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider text-[#005c8a] uppercase">
            Effortless Chamber Visits
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Simple 3-step digital queue system for smooth, on-time personal
            chamber consultations.
          </p>
        </div>

        <ScrollStagger className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map(({ number, title, description, icon: Icon, badgeClass, iconClass }) => (
            <StaggerItem key={number}>
              <article
                className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex size-10 items-center justify-center rounded-xl text-sm font-bold",
                      badgeClass
                    )}
                  >
                    {number}
                  </span>
                  <Icon className={cn("size-6", iconClass)} aria-hidden="true" />
                </div>

                <h3 className="mt-6 text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </ScrollStagger>
      </div>
    </section>
  )
}
