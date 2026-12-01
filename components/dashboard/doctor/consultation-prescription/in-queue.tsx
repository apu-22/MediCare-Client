"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { Appointment } from "@/lib/api/getAPI"

interface InQueueProps {
  queue: Appointment[]
  hasActiveConsultation: boolean
  loading: boolean
  updatingId: string | null
  onStartConsult: (appointment: Appointment) => void
}

export function InQueue({
  queue,
  hasActiveConsultation,
  loading,
  updatingId,
  onStartConsult,
}: InQueueProps) {
  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <div className="flex items-center gap-2">
          <CardTitle className="text-base font-semibold text-slate-900">
            In-Queue
          </CardTitle>
          <Badge className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#005c8a] hover:bg-sky-50">
            {queue.length} Waiting
          </Badge>
        </div>
        <span className="text-xs text-slate-400">Serial Order</span>
      </CardHeader>

      <CardContent className="space-y-2.5">
        {loading ? (
          <div className="space-y-2.5">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Skeleton className="h-5 w-16 rounded-md" />
                    <Skeleton className="h-4 w-28" />
                  </div>
                  <Skeleton className="h-3 w-36" />
                </div>
                <Skeleton className="h-7 w-20 rounded-lg" />
              </div>
            ))}
          </div>
        ) : queue.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
            No checked-in patients waiting in queue.
          </div>
        ) : (
          queue.map((patient, index) => {
            const isBusy = updatingId === patient._id
            const isDisabled = hasActiveConsultation || isBusy

            return (
              <div
                key={patient._id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-teal-900 px-1.5 py-0.5 text-[11px] font-bold text-white">
                      {patient.token}
                    </span>
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {patient.patientName}
                    </p>
                    {index === 0 && (
                      <Badge className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 hover:bg-amber-100">
                        Next
                      </Badge>
                    )}
                  </div>
                  <p className="truncate text-xs text-slate-500">
                    {patient.time} &middot;{" "}
                    {patient.reason ||
                      (patient.visitType === "follow-up"
                        ? "Follow-up visit"
                        : "New visit")}
                  </p>
                </div>

                <Button
                  type="button"
                  size="xs"
                  disabled={isDisabled}
                  onClick={() => onStartConsult(patient)}
                  className="shrink-0 cursor-pointer rounded-lg bg-[#005c8a] px-2.5 text-[11px] font-semibold text-white hover:bg-[#004a70] disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 disabled:opacity-100"
                >
                  {isBusy ? "Starting..." : "Start consult"}
                </Button>
              </div>
            )
          })
        )}
      </CardContent>
    </Card>
  )
}
