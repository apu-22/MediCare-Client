"use client"

import { useState } from "react"
import { Printer, RefreshCw, Search } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type DeskStatus =
  | "booked"
  | "checked-in"
  | "waiting"
  | "in-consultation"
  | "completed"

interface DeskAppointment {
  queueNo: string
  initials: string
  name: string
  meta: string
  time: string
  reason: string
  fee: string
  paid: boolean
  status: DeskStatus
  statusLabel: string
  actionType: "receipt" | "queued" | "collect-queued" | "with-doctor" | "check-in"
}

const DESK_APPOINTMENTS: DeskAppointment[] = [
  {
    queueNo: "06",
    initials: "AR",
    name: "Amina Rahman",
    meta: "34y · F · PT-84919 · 01819-442190",
    time: "10:15 AM",
    reason: "General Checkup",
    fee: "৳1,500",
    paid: true,
    status: "completed",
    statusLabel: "Completed",
    actionType: "receipt",
  },
  {
    queueNo: "07",
    initials: "EV",
    name: "Eleanor Vance",
    meta: "68y · F · PT-84920 · 01711-234567",
    time: "10:30 AM",
    reason: "Follow-up Visit",
    fee: "৳1,500",
    paid: true,
    status: "waiting",
    statusLabel: "Waiting · 12m",
    actionType: "queued",
  },
  {
    queueNo: "08",
    initials: "MC",
    name: "Marcus Chen",
    meta: "42y · M · PT-91204 · 01912-883412",
    time: "10:50 AM",
    reason: "Report Review",
    fee: "৳1,500",
    paid: false,
    status: "waiting",
    statusLabel: "Waiting · 5m",
    actionType: "collect-queued",
  },
  {
    queueNo: "05",
    initials: "NK",
    name: "Nayeem Kabir",
    meta: "51y · M · PT-77310 · 01715-609214",
    time: "10:00 AM",
    reason: "Now Consultation",
    fee: "৳1,500",
    paid: true,
    status: "in-consultation",
    statusLabel: "• In Consultation",
    actionType: "with-doctor",
  },
  {
    queueNo: "09",
    initials: "SA",
    name: "Sadia Afrin",
    meta: "27y · F · PT-88412 · 01611-774501",
    time: "11:10 AM",
    reason: "Chest Pain Checkup",
    fee: "৳1,500",
    paid: false,
    status: "checked-in",
    statusLabel: "Checked-in",
    actionType: "collect-queued",
  },
  {
    queueNo: "10",
    initials: "TH",
    name: "Tariqul Hasan",
    meta: "39y · M · PT-90125 · 01718-334910",
    time: "11:30 AM",
    reason: "Routine Follow-up",
    fee: "৳1,500",
    paid: true,
    status: "booked",
    statusLabel: "Booked",
    actionType: "check-in",
  },
]

const TABS: { key: "all" | DeskStatus; label: string }[] = [
  { key: "all", label: "All" },
  { key: "booked", label: "Booked" },
  { key: "checked-in", label: "Checked-in" },
  { key: "waiting", label: "Waiting" },
  { key: "in-consultation", label: "In Consultation" },
  { key: "completed", label: "Completed" },
]

export default function DeskAppointments() {
  const [activeTab, setActiveTab] = useState<"all" | DeskStatus>("all")
  const [query, setQuery] = useState("")

  const normalizedQuery = query.trim().toLowerCase()

  const filteredAppointments = DESK_APPOINTMENTS.filter((item) => {
    const matchesTab = activeTab === "all" || item.status === activeTab
    const matchesQuery =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.meta.toLowerCase().includes(normalizedQuery)
    return matchesTab && matchesQuery
  })

  const getCount = (key: "all" | DeskStatus) =>
    key === "all"
      ? DESK_APPOINTMENTS.length
      : DESK_APPOINTMENTS.filter((item) => item.status === key).length

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-0 xl:flex-row xl:items-center">
        <CardTitle className="sr-only">Today&apos;s Desk Appointments</CardTitle>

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
              placeholder="Search name, ID, phone..."
              aria-label="Search appointments by name, ID, or phone"
              className="h-8 border-slate-200 bg-white pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus-visible:border-emerald-700 focus-visible:ring-emerald-700/20"
            />
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 cursor-pointer gap-1.5 rounded-lg border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900"
          >
            <RefreshCw className="size-3.5" aria-hidden="true" />
            <span>Refresh</span>
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                <th className="py-3 pr-3 pl-6">Queue #</th>
                <th className="px-3 py-3">Patient</th>
                <th className="px-3 py-3">Time &amp; Reason</th>
                <th className="px-3 py-3">Payment</th>
                <th className="px-3 py-3">Status</th>
                <th className="py-3 pr-6 pl-3 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredAppointments.map((item) => (
                <tr
                  key={item.queueNo}
                  className="transition-colors hover:bg-slate-50/70"
                >
                  <td className="py-4 pr-3 pl-6 text-xs font-semibold text-slate-600">
                    {item.queueNo}
                  </td>

                  <td className="px-3 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-xs font-bold text-emerald-700">
                        {item.initials}
                      </span>
                      <div>
                        <p className="font-semibold text-slate-900">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {item.meta}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-3 py-4 whitespace-nowrap">
                    <p className="font-semibold text-slate-900">{item.time}</p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {item.reason}
                    </p>
                  </td>

                  <td className="px-3 py-4 whitespace-nowrap">
                    <p className="font-semibold text-slate-900">{item.fee}</p>
                    <Badge
                      className={cn(
                        "mt-1 rounded-md px-2 py-0.5 text-[11px] font-semibold",
                        item.paid
                          ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-100"
                          : "bg-amber-100 text-amber-800 hover:bg-amber-100"
                      )}
                    >
                      {item.paid ? "Paid" : "Unpaid"}
                    </Badge>
                  </td>

                  <td className="px-3 py-4 whitespace-nowrap">
                    <Badge
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                        item.status === "completed" &&
                          "bg-emerald-100 text-emerald-800 hover:bg-emerald-100",
                        item.status === "waiting" &&
                          "bg-sky-100 text-[#005c8a] hover:bg-sky-100",
                        item.status === "in-consultation" &&
                          "bg-teal-100 text-teal-800 hover:bg-teal-100",
                        item.status === "checked-in" &&
                          "bg-indigo-100 text-indigo-800 hover:bg-indigo-100",
                        item.status === "booked" &&
                          "bg-slate-100 text-slate-700 hover:bg-slate-100"
                      )}
                    >
                      {item.statusLabel}
                    </Badge>
                  </td>

                  <td className="py-4 pr-6 pl-3 text-right whitespace-nowrap">
                    {item.actionType === "receipt" ? (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-8 cursor-pointer gap-1.5 rounded-lg border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                      >
                        <Printer className="size-3.5" aria-hidden="true" />
                        <span>Receipt</span>
                      </Button>
                    ) : null}

                    {item.actionType === "queued" ? (
                      <span className="text-xs font-medium text-slate-400">
                        Queued
                      </span>
                    ) : null}

                    {item.actionType === "collect-queued" ? (
                      <div className="inline-flex items-center gap-2.5">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="h-8 cursor-pointer rounded-lg border-amber-300 bg-amber-50 px-3 text-xs font-semibold text-amber-800 hover:bg-amber-100"
                        >
                          Collect Fee
                        </Button>
                        <span className="text-xs font-medium text-slate-400">
                          Queued
                        </span>
                      </div>
                    ) : null}

                    {item.actionType === "with-doctor" ? (
                      <span className="text-xs font-medium text-teal-700">
                        With Doctor
                      </span>
                    ) : null}

                    {item.actionType === "check-in" ? (
                      <Button
                        type="button"
                        size="sm"
                        className="h-8 cursor-pointer rounded-lg bg-emerald-700 px-3.5 text-xs font-semibold text-white hover:bg-emerald-800"
                      >
                        Check In
                      </Button>
                    ) : null}
                  </td>
                </tr>
              ))}

              {filteredAppointments.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-8 text-center text-sm text-slate-500"
                  >
                    No appointments match your current filter.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
