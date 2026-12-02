"use client"

import { useState } from "react"
import { Printer, RefreshCw, Search } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import type { Appointment } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface BillingTableProps {
  appointments: Appointment[]
  loading: boolean
  updatingId: string | null
  onRefresh: () => void
  onCollectFee: (id: string) => Promise<void>
  onViewReceipt: (appointment: Appointment) => void
}

type PaymentTab = "all" | "paid" | "unpaid"

const TABS: Array<{ key: PaymentTab; label: string }> = [
  { key: "all", label: "All Invoices" },
  { key: "paid", label: "Paid" },
  { key: "unpaid", label: "Unpaid" },
]

export function BillingTable({
  appointments,
  loading,
  updatingId,
  onRefresh,
  onCollectFee,
  onViewReceipt,
}: BillingTableProps) {
  const [activeTab, setActiveTab] = useState<PaymentTab>("all")
  const [query, setQuery] = useState("")

  const normalized = query.trim().toLowerCase()
  const activeInvoices = appointments.filter((a) => a.status !== "cancelled")

  const filtered = activeInvoices.filter((item) => {
    const isPaid = item.paymentStatus === "paid"
    const matchesTab =
      activeTab === "all" || (activeTab === "paid" ? isPaid : !isPaid)
    const matchesQuery =
      !normalized ||
      item.patientName.toLowerCase().includes(normalized) ||
      item.token.toLowerCase().includes(normalized) ||
      item.date.toLowerCase().includes(normalized)
    return matchesTab && matchesQuery
  })

  const getCount = (key: PaymentTab) => {
    if (key === "all") return activeInvoices.length
    return activeInvoices.filter((item) =>
      key === "paid"
        ? item.paymentStatus === "paid"
        : item.paymentStatus !== "paid"
    ).length
  }

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-0 xl:flex-row xl:items-center">
        <CardTitle className="sr-only">Billing Invoices</CardTitle>

        <div className="flex flex-wrap items-center gap-5">
          {TABS.map(({ key, label }) => {
            const active = activeTab === key
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={cn(
                  "cursor-pointer border-b-2 pb-3 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm",
                  active
                    ? "border-emerald-700 font-semibold text-emerald-700"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                )}
              >
                {label} ({getCount(key)})
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 pb-3">
          <div className="relative w-full sm:w-56">
            <Search
              className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search patient, token, date..."
              aria-label="Search invoices"
              className="h-8 border-slate-200 bg-white pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus-visible:border-emerald-700 focus-visible:ring-emerald-700/20"
            />
          </div>

          <Button
            type="button"
            size="sm"
            onClick={onRefresh}
            className="h-8 cursor-pointer gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900"
          >
            <RefreshCw className="size-3.5" aria-hidden="true" />
            <span>Refresh</span>
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {loading ? (
          <div className="divide-y divide-slate-100 p-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-4 py-3.5"
              >
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <Skeleton className="h-6 w-16 rounded-full" />
                <Skeleton className="h-8 w-24 rounded-lg" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-500">
            No invoices found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  <th className="py-3 pr-3 pl-6">Invoice #</th>
                  <th className="px-3 py-3">Patient</th>
                  <th className="px-3 py-3">Date &amp; Time</th>
                  <th className="px-3 py-3">Fee</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="py-3 pr-6 pl-3 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filtered.map((item) => {
                  const isPaid = item.paymentStatus === "paid"
                  const isBusy = updatingId === item._id
                  const invoiceNo = `INV-${item._id.slice(-6).toUpperCase()}`

                  return (
                    <tr
                      key={item._id}
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="py-4 pr-3 pl-6 text-xs font-semibold text-slate-700">
                        {invoiceNo}
                      </td>

                      <td className="px-3 py-4">
                        <p className="font-semibold text-slate-900">
                          {item.patientName}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {item.token}
                          {item.patientPhone ? ` · ${item.patientPhone}` : ""}
                        </p>
                      </td>

                      <td className="px-3 py-4 whitespace-nowrap">
                        <p className="font-semibold text-slate-900">
                          {item.date}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {item.time}
                        </p>
                      </td>

                      <td className="px-3 py-4 font-semibold whitespace-nowrap text-slate-900">
                        ৳{item.consultationFee}
                      </td>

                      <td className="px-3 py-4 whitespace-nowrap">
                        <Badge
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                            isPaid
                              ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-100"
                              : "bg-amber-100 text-amber-800 hover:bg-amber-100"
                          )}
                        >
                          {isPaid ? "Paid" : "Unpaid"}
                        </Badge>
                      </td>

                      <td className="py-4 pr-6 pl-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          {!isPaid && (
                            <Button
                              type="button"
                              size="sm"
                              disabled={isBusy}
                              onClick={() => onCollectFee(item._id)}
                              className="h-8 cursor-pointer rounded-lg border border-amber-300 bg-amber-50 px-3 text-xs font-semibold text-amber-800 hover:bg-amber-100 hover:text-amber-900"
                            >
                              Collect Fee
                            </Button>
                          )}

                          <Button
                            type="button"
                            size="sm"
                            onClick={() => onViewReceipt(item)}
                            className="h-8 cursor-pointer gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                          >
                            <Printer className="size-3.5" aria-hidden="true" />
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
