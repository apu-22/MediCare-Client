import { Calendar, UserCheck, Users, Wallet } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { Appointment } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface DoctorStatsCardsProps {
  appointments: Appointment[]
  loading: boolean
}

export default function DoctorStatsCards({
  appointments,
  loading,
}: DoctorStatsCardsProps) {
  const active = appointments.filter((a) => a.status !== "cancelled")
  const completedCount = active.filter((a) => a.status === "completed").length
  const remainingCount = active.length - completedCount

  const waitingCount = active.filter(
    (a) => a.status === "checked-in" || a.status === "in-consultation"
  ).length

  const collectedIncome = active
    .filter((a) => a.paymentStatus === "paid")
    .reduce((sum, a) => sum + (a.consultationFee || 0), 0)

  const pendingIncome = active
    .filter((a) => a.paymentStatus !== "paid")
    .reduce((sum, a) => sum + (a.consultationFee || 0), 0)

  const stats = [
    {
      label: "Appointments",
      value: String(active.length),
      subtext: `${completedCount} completed · ${remainingCount} remaining`,
      icon: Calendar,
      iconWrap: "bg-teal-50 text-teal-700",
    },
    {
      label: "Waiting / Ready",
      value: String(waitingCount),
      subtext: "Checked-in or in consultation",
      icon: Users,
      iconWrap: "bg-sky-50 text-[#005c8a]",
    },
    {
      label: "Consulted",
      value: String(completedCount),
      subtext: "Completed visits",
      icon: UserCheck,
      iconWrap: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Collected Income",
      value: `৳${collectedIncome.toLocaleString()}`,
      subtext: `৳${pendingIncome.toLocaleString()} pending`,
      icon: Wallet,
      iconWrap: "bg-teal-50 text-teal-700",
    },
  ]

  return (
    <section aria-labelledby="doctor-stats-heading">
      <h2 id="doctor-stats-heading" className="sr-only">
        Daily Chamber Statistics
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, subtext, icon: Icon, iconWrap }) => (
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

              {loading ? (
                <Skeleton className="mt-3 h-8 w-20" />
              ) : (
                <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {value}
                </p>
              )}
              <p className="mt-1 text-xs text-slate-500">{subtext}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
