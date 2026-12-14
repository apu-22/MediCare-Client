"use client"

import { useState } from "react"
import { CheckCircle2, Eye, RefreshCw, Search } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import type { Appointment } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface PaymentLedgerTableProps {
  appointments: Appointment[]
  loading: boolean
  updatingId: string | null
  onMarkPaid: (id: string) => void
  onViewReceipt: (appointment: Appointment) => void
  onRefresh: () => void
}

type PaymentFilter = "all" | "paid" | "unpaid"

export default function PaymentLedgerTable({
  appointments,
  loading,
  updatingId,
  onMarkPaid,
  onViewReceipt,
  onRefresh,
}: PaymentLedgerTableProps) {
  const [filter, setFilter] = useState<PaymentFilter>("all")
  const [search, setSearch] = useState("")

  const active = appointments.filter((a) => a.status !== "cancelled")
  const paidCount = active.filter((a) => a.paymentStatus === "paid").length
  const unpaidCount = active.length - paidCount

  const filtered = active.filter((item) => {
    const isPaid = item.paymentStatus === "paid"
    if (filter === "paid" && !isPaid) return false
    if (filter === "unpaid" && isPaid) return false

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      const matchName = item.patientName?.toLowerCase().includes(q)
      const matchToken = item.token?.toLowerCase().includes(q)
      const matchPhone = item.patientPhone?.toLowerCase().includes(q)
      return matchName || matchToken || matchPhone
    }
    return true
  })

  const tabs: { key: PaymentFilter; label: string; count: number }[] = [
    { key: "all", label: "All", count: active.length },
    { key: "paid", label: "Paid", count: paidCount },
    { key: "unpaid", label: "Unpaid", count: unpaidCount },
  ]

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="space-y-4 border-b border-slate-100 pb-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <CardTitle className="text-lg font-bold text-slate-900">
            Payment Ledger
          </CardTitle>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search patient, token, phone..."
                className="h-9 rounded-lg border-slate-200 bg-white pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus-visible:border-teal-700 focus-visible:ring-teal-700/20"
              />
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onRefresh}
              className="h-9 cursor-pointer gap-1.5 rounded-lg border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw className="size-3.5" aria-hidden="true" />
              <span>Refresh</span>
            </Button>
          </div>
        </div>

        {/* Status Tabs */}
        <div className="flex flex-wrap items-center gap-4 border-b border-slate-100 -mb-4">
          {tabs.map((tab) => {
            const isActive = filter === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={cn(
                  "cursor-pointer border-b-2 pb-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "border-teal-700 font-semibold text-teal-700"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                )}
              >
                {tab.label} ({tab.count})
              </button>
            )
          })}
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {loading ? (
          <div className="space-y-3 p-5">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-500">
            No payment records match your filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                <tr>
                  <th className="px-5 py-3">Token / Invoice</th>
                  <th className="px-5 py-3">Patient</th>
                  <th className="px-5 py-3">Visit Type</th>
                  <th className="px-5 py-3">Date &amp; Time</th>
                  <th className="px-5 py-3">Fee</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((item) => {
                  const isPaid = item.paymentStatus === "paid"
                  const invoiceNo = `INV-${item._id.slice(-6).toUpperCase()}`

                  return (
                    <tr
                      key={item._id}
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <p className="font-semibold text-teal-800">
                          {item.token}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {invoiceNo}
                        </p>
                      </td>

                      <td className="px-5 py-3.5">
                        <p className="font-semibold text-slate-900">
                          {item.patientName}
                        </p>
                        {item.patientPhone && (
                          <p className="text-xs text-slate-500">
                            {item.patientPhone}
                          </p>
                        )}
                      </td>

                      <td className="px-5 py-3.5 text-slate-700 whitespace-nowrap">
                        {item.visitType || "Consultation"}
                      </td>

                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <p className="text-slate-800">{item.date}</p>
                        <p className="text-xs text-slate-500">{item.time}</p>
                      </td>

                      <td className="px-5 py-3.5 font-semibold text-slate-900 whitespace-nowrap">
                        ৳{(item.consultationFee || 0).toLocaleString()}
                      </td>

                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <Badge
                          className={
                            isPaid
                              ? "rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                              : "rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800 hover:bg-amber-100"
                          }
                        >
                          {isPaid ? "Paid" : "Unpaid"}
                        </Badge>
                      </td>

                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-2">
                          {!isPaid && (
                            <Button
                              type="button"
                              size="sm"
                              disabled={updatingId === item._id}
                              onClick={() => onMarkPaid(item._id)}
                              className="h-8 cursor-pointer gap-1 rounded-lg bg-teal-700 px-3 text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-50"
                            >
                              <CheckCircle2
                                className="size-3.5"
                                aria-hidden="true"
                              />
                              <span>
                                {updatingId === item._id
                                  ? "Saving..."
                                  : "Mark Paid"}
                              </span>
                            </Button>
                          )}

                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => onViewReceipt(item)}
                            className="h-8 cursor-pointer gap-1 rounded-lg border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            <Eye className="size-3.5" aria-hidden="true" />
                            <span>Receipt</span>
                          </Button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
