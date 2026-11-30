import { Calendar, UserCheck, Users, Wallet } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { Appointment } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface ReceptionistStatsCardsProps {
  appointments: Appointment[]
  loading: boolean
}

export default function ReceptionistStatsCards({
  appointments,
  loading,
}: ReceptionistStatsCardsProps) {
  const active = appointments.filter((a) => a.status !== "cancelled")
  const completedCount = active.filter((a) => a.status === "completed").length
  const remainingCount = active.length - completedCount

  const checkedInCount = active.filter(
    (a) => a.status === "checked-in" || a.status === "in-consultation"
  ).length
  const awaitingArrivalCount = active.filter(
    (a) => !a.status || a.status === "confirmed"
  ).length

  const unpaidAppointments = active.filter((a) => a.paymentStatus !== "paid")
  const pendingFeeTotal = unpaidAppointments.reduce(
    (sum, a) => sum + (a.consultationFee || 0),
    0
  )

  const stats = [
    {
      label: "Total Appointments",
      value: String(active.length),
      subtext: `${completedCount} completed · ${remainingCount} remaining`,
      icon: Calendar,
      iconWrap: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Awaiting Arrival",
      value: String(awaitingArrivalCount),
      subtext: "Confirmed bookings",
      icon: Users,
      iconWrap: "bg-sky-50 text-[#005c8a]",
    },
    {
      label: "Checked-in Patients",
      value: String(checkedInCount),
      subtext: "Ready or with doctor",
      icon: UserCheck,
      iconWrap: "bg-teal-50 text-teal-700",
    },
    {
      label: "Pending Payments",
      value: `৳${pendingFeeTotal.toLocaleString()}`,
      subtext: `${unpaidAppointments.length} unpaid`,
      icon: Wallet,
      iconWrap: "bg-amber-50 text-amber-700",
    },
  ]

  return (
    <section aria-labelledby="receptionist-stats-heading">
      <h2 id="receptionist-stats-heading" className="sr-only">
        Daily Desk Statistics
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
