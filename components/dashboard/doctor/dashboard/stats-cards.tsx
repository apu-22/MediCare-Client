import { Calendar, UserCheck, Users, Wallet } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const DOCTOR_STATS = [
  {
    label: "Today's appointments",
    value: "18",
    subtext: "12 completed · 6 remaining",
    icon: Calendar,
    iconWrap: "bg-teal-50 text-teal-700",
  },
  {
    label: "Waiting now",
    value: "4",
    subtext: "Patients in waiting area",
    icon: Users,
    iconWrap: "bg-sky-50 text-[#005c8a]",
  },
  {
    label: "Consulted today",
    value: "12",
    subtext: "Avg. 14 min per patient",
    icon: UserCheck,
    iconWrap: "bg-emerald-50 text-emerald-700",
  },
  {
    label: "Today's income",
    value: "৳27,000",
    subtext: "৳3,000 pending",
    icon: Wallet,
    iconWrap: "bg-teal-50 text-teal-700",
  },
]

export default function DoctorStatsCards() {
  return (
    <section aria-labelledby="doctor-stats-heading">
      <h2 id="doctor-stats-heading" className="sr-only">
        Daily Chamber Statistics
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {DOCTOR_STATS.map(({ label, value, subtext, icon: Icon, iconWrap }) => (
          <Card
            key={label}
            className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs"
          >
            <CardContent className="p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-slate-500">{label}</p>
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-lg",
                    iconWrap
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
              </div>

              <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {value}
              </p>
              <p className="mt-1 text-xs text-slate-500">{subtext}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
