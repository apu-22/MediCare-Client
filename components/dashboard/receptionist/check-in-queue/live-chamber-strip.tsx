"use client"

import { ArrowRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { Appointment, AppointmentStatus } from "@/lib/api/getAPI"

interface LiveChamberStripProps {
  inChamber: Appointment | null
  upNext: Appointment | null
  updatingId: string | null
  onUpdateStatus: (id: string, status: AppointmentStatus) => Promise<void>
}

export function LiveChamberStrip({
  inChamber,
  upNext,
  updatingId,
  onUpdateStatus,
}: LiveChamberStripProps) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {/* Now In Chamber */}
      <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <CardContent className="flex items-center justify-between gap-3 px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <Badge className="shrink-0 rounded-md bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-[#005c8a] hover:bg-sky-50">
              NOW IN CHAMBER
            </Badge>
            <p className="truncate text-sm font-semibold text-slate-900">
              {inChamber
                ? `${inChamber.token} · ${inChamber.patientName}`
                : "Chamber is currently free"}
            </p>
          </div>

          {inChamber && (
            <Button
              type="button"
              size="sm"
              disabled={updatingId === inChamber._id}
              onClick={() => onUpdateStatus(inChamber._id, "completed")}
              className="h-8 shrink-0 cursor-pointer rounded-lg bg-slate-900 px-3 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Complete Visit
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Up Next */}
      <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <CardContent className="flex items-center justify-between gap-3 px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <Badge className="shrink-0 rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 hover:bg-emerald-50">
              UP NEXT
            </Badge>
            <p className="truncate text-sm font-semibold text-slate-900">
              {upNext
                ? `${upNext.token} · ${upNext.patientName}`
                : "No patient waiting in queue"}
            </p>
          </div>

          {upNext && (
            <Button
              type="button"
              size="sm"
              disabled={Boolean(inChamber) || updatingId === upNext._id}
              onClick={() => onUpdateStatus(upNext._id, "in-consultation")}
              className="h-8 shrink-0 cursor-pointer gap-1 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span>Send In</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
