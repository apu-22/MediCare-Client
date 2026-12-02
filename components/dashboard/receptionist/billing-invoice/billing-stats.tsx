import { CheckCircle2, Clock, Receipt } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { Appointment } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface BillingStatsProps {
  appointments: Appointment[]
  loading: boolean
}

export function BillingStats({ appointments, loading }: BillingStatsProps) {
  const active = appointments.filter((a) => a.status !== "cancelled")
  const paidList = active.filter((a) => a.paymentStatus === "paid")
  const unpaidList = active.filter((a) => a.paymentStatus !== "paid")

  const totalCollected = paidList.reduce(
    (sum, a) => sum + (a.consultationFee || 0),
    0
  )
  const totalPending = unpaidList.reduce(
    (sum, a) => sum + (a.consultationFee || 0),
    0
  )

  const cards = [
    {
      label: "Total Collected",
      value: `৳${totalCollected.toLocaleString()}`,
      subtext: `${paidList.length} paid invoice${paidList.length === 1 ? "" : "s"}`,
      icon: CheckCircle2,
      iconWrap: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Pending Collection",
      value: `৳${totalPending.toLocaleString()}`,
      subtext: `${unpaidList.length} unpaid invoice${unpaidList.length === 1 ? "" : "s"}`,
      icon: Clock,
      iconWrap: "bg-amber-50 text-amber-700",
    },
    {
      label: "Total Invoices",
      value: String(active.length),
      subtext: "Active consultations",
      icon: Receipt,
      iconWrap: "bg-sky-50 text-[#005c8a]",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map(({ label, value, subtext, icon: Icon, iconWrap }) => (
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
              <Skeleton className="mt-3 h-8 w-24" />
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
  )
}
