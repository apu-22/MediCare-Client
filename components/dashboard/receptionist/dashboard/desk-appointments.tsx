"use client"

import { useState } from "react"
import { ArrowRight, RefreshCw, Search } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import type { Appointment, AppointmentStatus } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface DeskAppointmentsProps {
  appointments: Appointment[]
  loading: boolean
  updatingId: string | null
  onRefresh: () => void
  onUpdateStatus: (id: string, status: AppointmentStatus) => Promise<void>
  onCollectFee: (id: string) => Promise<void>
}

const TABS: { key: "all" | AppointmentStatus; label: string }[] = [
  { key: "all", label: "All" },
  { key: "confirmed", label: "Confirmed" },
  { key: "checked-in", label: "Checked-in" },
  { key: "in-consultation", label: "In Consultation" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
]

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

function getStatusBadge(status: AppointmentStatus) {
  switch (status) {
    case "completed":
      return "bg-emerald-100 text-emerald-800 hover:bg-emerald-100"
    case "in-consultation":
      return "bg-teal-100 text-teal-800 hover:bg-teal-100"
    case "checked-in":
      return "bg-indigo-100 text-indigo-800 hover:bg-indigo-100"
    case "cancelled":
      return "bg-red-100 text-red-700 hover:bg-red-100"
    default:
      return "bg-slate-100 text-slate-700 hover:bg-slate-100"
  }
}

function formatStatusLabel(status: AppointmentStatus) {
  if (status === "in-consultation") return "In Consultation"
  return status.charAt(0).toUpperCase() + status.slice(1)
}

export default function DeskAppointments({
  appointments,
  loading,
  updatingId,
  onRefresh,
  onUpdateStatus,
  onCollectFee,
}: DeskAppointmentsProps) {
  const [activeTab, setActiveTab] = useState<"all" | AppointmentStatus>("all")
  const [query, setQuery] = useState("")

  const normalizedQuery = query.trim().toLowerCase()

  const filteredAppointments = appointments.filter((item) => {
    const status: AppointmentStatus = item.status || "confirmed"
    const matchesTab = activeTab === "all" || status === activeTab
    const matchesQuery =
      !normalizedQuery ||
      item.patientName.toLowerCase().includes(normalizedQuery) ||
      item.token.toLowerCase().includes(normalizedQuery) ||
      item.date.toLowerCase().includes(normalizedQuery) ||
      item.reason.toLowerCase().includes(normalizedQuery)
    return matchesTab && matchesQuery
  })

  const getCount = (key: "all" | AppointmentStatus) =>
    key === "all"
      ? appointments.length
      : appointments.filter(
          (item) => (item.status || "confirmed") === key
        ).length

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-0 xl:flex-row xl:items-center">
        <CardTitle className="sr-only">Desk Appointments</CardTitle>

        <div className="flex flex-wrap items-center gap-4">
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
              placeholder="Search name, token, date..."
              aria-label="Search appointments by name, token, or date"
              className="h-8 border-slate-200 bg-white pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus-visible:border-emerald-700 focus-visible:ring-emerald-700/20"
            />
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onRefresh}
            className="h-8 cursor-pointer gap-1.5 rounded-lg border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900"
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
                <div className="flex items-center gap-3">
                  <Skeleton className="h-4 w-14" />
                  <Skeleton className="size-9 rounded-full" />
                  <div className="space-y-1.5">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-8 w-24 rounded-lg" />
              </div>
            ))}
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-500">
            No appointments found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  <th className="py-3 pr-3 pl-6">Token</th>
                  <th className="px-3 py-3">Patient</th>
                  <th className="px-3 py-3">Date &amp; Time</th>
                  <th className="px-3 py-3">Payment</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="py-3 pr-6 pl-3 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredAppointments.map((item) => {
                  const status: AppointmentStatus = item.status || "confirmed"
                  const isPaid = item.paymentStatus === "paid"
                  const isBusy = updatingId === item._id

                  return (
                    <tr
                      key={item._id}
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="py-4 pr-3 pl-6 text-xs font-semibold text-slate-700">
                        {item.token}
                      </td>

                      <td className="px-3 py-4">
                        <div className="flex items-center gap-3">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-xs font-bold text-emerald-700">
                            {getInitials(item.patientName) || "P"}
                          </span>
                          <div>
                            <p className="font-semibold text-slate-900">
                              {item.patientName}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500">
                              {item.reason ||
                                (item.visitType === "follow-up"
                                  ? "Follow-up visit"
                                  : "New visit")}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-3 py-4 whitespace-nowrap">
                        <p className="font-semibold text-slate-900">
                          {item.time}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {item.date}
                        </p>
                      </td>

                      <td className="px-3 py-4 whitespace-nowrap">
                        <p className="font-semibold text-slate-900">
                          ৳{item.consultationFee}
                        </p>
                        <Badge
                          className={cn(
                            "mt-1 rounded-md px-2 py-0.5 text-[11px] font-semibold",
                            isPaid
                              ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-100"
                              : "bg-amber-100 text-amber-800 hover:bg-amber-100"
                          )}
                        >
                          {isPaid ? "Paid" : "Unpaid"}
                        </Badge>
                      </td>

                      <td className="px-3 py-4 whitespace-nowrap">
                        <Badge
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                            getStatusBadge(status)
                          )}
                        >
                          {formatStatusLabel(status)}
                        </Badge>
                      </td>

                      <td className="py-4 pr-6 pl-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          {!isPaid && status !== "cancelled" && (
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

                          {status === "confirmed" && (
                            <>
                              <Button
                                type="button"
                                size="sm"
                                disabled={isBusy}
                                onClick={() =>
                                  onUpdateStatus(item._id, "checked-in")
                                }
                                className="h-8 cursor-pointer rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800"
                              >
                                Check-in
                              </Button>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                disabled={isBusy}
                                onClick={() =>
                                  onUpdateStatus(item._id, "cancelled")
                                }
                                className="h-8 cursor-pointer rounded-lg px-2.5 text-xs font-semibold text-red-600 hover:bg-red-50 hover:text-red-700"
                              >
                                Cancel
                              </Button>
                            </>
                          )}

                          {status === "checked-in" && (
                            <Button
                              type="button"
                              size="sm"
                              disabled={isBusy}
                              onClick={() =>
                                onUpdateStatus(item._id, "in-consultation")
                              }
                              className="h-8 cursor-pointer gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 text-xs font-semibold text-[#005c8a] hover:bg-sky-100 hover:text-[#004a70]"
                            >
                              <span>Send to Doctor</span>
                              <ArrowRight className="size-3.5" aria-hidden="true" />
                            </Button>
                          )}

                          {status === "in-consultation" && (
                            <Button
                              type="button"
                              size="sm"
                              disabled={isBusy}
                              onClick={() =>
                                onUpdateStatus(item._id, "completed")
                              }
                              className="h-8 cursor-pointer rounded-lg bg-[#005c8a] px-3 text-xs font-semibold text-white hover:bg-[#004a70]"
                            >
                              Complete
                            </Button>
                          )}

                          {(status === "completed" || status === "cancelled") &&
                            isPaid && (
                              <span className="text-xs font-medium text-slate-400">
                                —
                              </span>
                            )}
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
