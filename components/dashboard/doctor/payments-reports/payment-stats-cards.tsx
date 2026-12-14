import { CheckCircle2, Clock, TrendingUp, Wallet } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { Appointment } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface PaymentStatsCardsProps {
  appointments: Appointment[]
  loading: boolean
}

export default function PaymentStatsCards({
  appointments,
  loading,
}: PaymentStatsCardsProps) {
  const active = appointments.filter((a) => a.status !== "cancelled")
  const paidList = active.filter((a) => a.paymentStatus === "paid")
  const unpaidList = active.filter((a) => a.paymentStatus !== "paid")

  const collectedRevenue = paidList.reduce(
    (sum, a) => sum + (a.consultationFee || 0),
    0
  )
  const pendingRevenue = unpaidList.reduce(
    (sum, a) => sum + (a.consultationFee || 0),
    0
  )

  const collectionRate =
    active.length > 0 ? Math.round((paidList.length / active.length) * 100) : 0

  const avgFee =
    paidList.length > 0 ? Math.round(collectedRevenue / paidList.length) : 0

  const uniqueFees = new Set(
    active.map((a) => a.consultationFee).filter((fee) => fee > 0)
  )
  const tariffLabel = uniqueFees.size <= 1 ? "Flat tariff" : "Mixed tariff"

  const rateBadge =
    collectionRate >= 80
      ? { text: "Healthy", className: "bg-emerald-50 text-emerald-700" }
      : collectionRate >= 50
        ? { text: "↑ Recovering", className: "bg-emerald-50 text-emerald-700" }
        : { text: "Low rate", className: "bg-amber-50 text-amber-700" }

  const stats = [
    {
      label: "Collected Revenue",
      value: `৳${collectedRevenue.toLocaleString()}`,
      subtext: `${paidList.length} paid consultation${paidList.length === 1 ? "" : "s"}`,
      pill: collectedRevenue > 0 ? "Active income" : "No collections",
      pillClass:
        collectedRevenue > 0
          ? "bg-emerald-50 text-emerald-700"
          : "bg-slate-100 text-slate-600",
      icon: Wallet,
      iconWrap: "bg-teal-50 text-teal-700",
    },
    {
      label: "Pending Payments",
      value: `৳${pendingRevenue.toLocaleString()}`,
      subtext: `${unpaidList.length} unpaid invoice${unpaidList.length === 1 ? "" : "s"}`,
      pill: unpaidList.length > 0 ? "Action needed" : "All clear",
      pillClass:
        unpaidList.length > 0
          ? "bg-amber-50 text-amber-700"
          : "bg-emerald-50 text-emerald-700",
      icon: Clock,
      iconWrap: "bg-amber-50 text-amber-700",
    },
    {
      label: "Collection Rate",
      value: `${collectionRate}%`,
      subtext: `${paidList.length} of ${active.length} active visits`,
      pill: rateBadge.text,
      pillClass: rateBadge.className,
      icon: CheckCircle2,
      iconWrap: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Avg. Fee / Paid Visit",
      value: `৳${avgFee.toLocaleString()}`,
      subtext: "Based on collected fees",
      pill: tariffLabel,
      pillClass: "bg-slate-100 text-slate-600",
      icon: TrendingUp,
      iconWrap: "bg-sky-50 text-[#005c8a]",
    },
  ]

  return (
    <section aria-labelledby="payment-stats-heading">
      <h2 id="payment-stats-heading" className="sr-only">
        Payment Summary Statistics
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {stats.map(
          ({ label, value, subtext, pill, pillClass, icon: Icon, iconWrap }) => (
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

                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className="text-xs text-slate-500">{subtext}</p>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap",
                      pillClass
                    )}
                  >
                    {pill}
                  </span>
                </div>
              </CardContent>
            </Card>
          )
        )}
      </div>
    </section>
  )
}
