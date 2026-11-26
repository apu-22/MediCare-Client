"use client"

import { useState } from "react"
import { AlertTriangle, RefreshCw } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type QueueStatus = "waiting" | "confirmed" | "completed"

interface QueuePatient {
  token: string
  initials: string
  name: string
  meta: string
  allergy?: string
  time: string
  timeNote: string
  vitals: string[]
  note: string
  status: QueueStatus
  statusLabel: string
  actionLabel: string
  primaryAction?: boolean
  showCancel?: boolean
}

const QUEUE_PATIENTS: QueuePatient[] = [
  {
    token: "07",
    initials: "EV",
    name: "Eleanor Vance",
    meta: "68y · F · MRN-84920",
    allergy: "Allergy: Penicillin",
    time: "10:30 AM",
    timeNote: "Next in queue",
    vitals: ["BP 132/84", "Pulse 74"],
    note: "Cardiology follow-up. Slight breathlessness after walking.",
    status: "waiting",
    statusLabel: "Waiting · 12m",
    actionLabel: "Call in",
    primaryAction: true,
  },
  {
    token: "08",
    initials: "MC",
    name: "Marcus Chen",
    meta: "42y · M · MRN-91204",
    time: "10:50 AM",
    timeNote: "In waiting area",
    vitals: ["BP 120/80", "Pulse 68"],
    note: "Chest tightness. ECG report uploaded.",
    status: "waiting",
    statusLabel: "Waiting · 5m",
    actionLabel: "Start consult",
  },
  {
    token: "09",
    initials: "DK",
    name: "David Kalu",
    meta: "35y · M · MRN-65821",
    time: "11:15 AM",
    timeNote: "Arrived early",
    vitals: ["BP 128/82", "SpO₂ 99%"],
    note: "ECG lab reports. Holter records attached.",
    status: "waiting",
    statusLabel: "Waiting · 2m",
    actionLabel: "View docs",
  },
  {
    token: "10",
    initials: "AY",
    name: "Amina Yusuf",
    meta: "29y · F · MRN-77312",
    time: "11:40 AM",
    timeNote: "Upcoming",
    vitals: [],
    note: "Lipid profile consultation. Fasting 12 hrs confirmed.",
    status: "confirmed",
    statusLabel: "Confirmed",
    actionLabel: "Triage",
    showCancel: true,
  },
  {
    token: "06",
    initials: "RM",
    name: "Robert Martinez",
    meta: "54y · M · MRN-40193",
    time: "10:10 AM",
    timeNote: "16 min consult",
    vitals: ["BP 138/88"],
    note: "Atorvastatin 20mg renewal sent.",
    status: "completed",
    statusLabel: "Completed",
    actionLabel: "View Rx",
  },
]

const TABS: { key: "all" | QueueStatus; label: string }[] = [
  { key: "all", label: "All" },
  { key: "waiting", label: "Waiting" },
  { key: "confirmed", label: "Confirmed" },
  { key: "completed", label: "Completed" },
]

export default function PatientQueue() {
  const [activeTab, setActiveTab] = useState<"all" | QueueStatus>("all")

  const filteredPatients =
    activeTab === "all"
      ? QUEUE_PATIENTS
      : QUEUE_PATIENTS.filter((p) => p.status === activeTab)

  const getCount = (key: "all" | QueueStatus) =>
    key === "all"
      ? QUEUE_PATIENTS.length
      : QUEUE_PATIENTS.filter((p) => p.status === key).length

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-0 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-5">
          <CardTitle className="sr-only">Today&apos;s Patient Queue</CardTitle>
          <div className="flex flex-wrap items-center gap-5">
            {TABS.map(({ key, label }) => {
              const active = activeTab === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={cn(
                    "cursor-pointer border-b-2 pb-3 text-sm font-medium transition-colors",
                    active
                      ? "border-teal-700 font-semibold text-teal-700"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  )}
                >
                  {label} ({getCount(key)})
                </button>
              )
            })}
          </div>
        </div>

        <div className="pb-3">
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
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                <th className="py-3 pr-3 pl-6">#</th>
                <th className="px-3 py-3">Patient</th>
                <th className="px-3 py-3">Time</th>
                <th className="px-3 py-3">Notes</th>
                <th className="px-3 py-3">Status</th>
                <th className="py-3 pr-6 pl-3 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredPatients.map((patient) => (
                <tr
                  key={patient.token}
                  className="transition-colors hover:bg-slate-50/70"
                >
                  <td className="py-4 pr-3 pl-6 text-xs font-medium text-slate-500">
                    {patient.token}
                  </td>

                  <td className="px-3 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-700">
                        {patient.initials}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-slate-900">
                            {patient.name}
                          </span>
                          {patient.allergy ? (
                            <Badge className="gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700 hover:bg-red-50">
                              <AlertTriangle
                                className="size-3"
                                aria-hidden="true"
                              />
                              <span>{patient.allergy}</span>
                            </Badge>
                          ) : null}
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {patient.meta}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-3 py-4 whitespace-nowrap">
                    <p className="font-semibold text-slate-900">
                      {patient.time}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {patient.timeNote}
                    </p>
                  </td>

                  <td className="px-3 py-4">
                    {patient.vitals.length > 0 ? (
                      <div className="mb-1 flex flex-wrap gap-1.5">
                        {patient.vitals.map((vital) => (
                          <span
                            key={vital}
                            className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                          >
                            {vital}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    <p className="text-xs text-slate-600">{patient.note}</p>
                  </td>

                  <td className="px-3 py-4 whitespace-nowrap">
                    <Badge
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                        patient.status === "waiting" &&
                          "bg-sky-100 text-[#005c8a] hover:bg-sky-100",
                        patient.status === "confirmed" &&
                          "bg-emerald-100 text-emerald-800 hover:bg-emerald-100",
                        patient.status === "completed" &&
                          "bg-[#edf1ff] text-slate-600 hover:bg-[#edf1ff]"
                      )}
                    >
                      {patient.statusLabel}
                    </Badge>
                  </td>

                  <td className="py-4 pr-6 pl-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-3">
                      {patient.showCancel ? (
                        <button
                          type="button"
                          className="cursor-pointer text-xs font-semibold text-red-600 transition-colors hover:text-red-700"
                        >
                          Cancel
                        </button>
                      ) : null}

                      <Button
                        type="button"
                        variant={patient.primaryAction ? "default" : "outline"}
                        size="sm"
                        className={cn(
                          "h-8 cursor-pointer rounded-lg px-3.5 text-xs font-semibold",
                          patient.primaryAction
                            ? "bg-teal-700 text-white hover:bg-teal-800"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                        )}
                      >
                        {patient.actionLabel}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
