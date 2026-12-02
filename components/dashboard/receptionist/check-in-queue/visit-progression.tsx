"use client"

import { Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { Appointment, AppointmentStatus } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface VisitProgressionProps {
  appointment: Appointment | null
  loading: boolean
  updatingId: string | null
  hasInChamber: boolean
  onUpdateStatus: (id: string, status: AppointmentStatus) => Promise<void>
}

const STEPS = [
  { key: "confirmed", label: "Booked", sub: "Appointment slot" },
  { key: "checked-in", label: "Checked-in", sub: "Waiting room" },
  { key: "in-consultation", label: "Consultation", sub: "With doctor" },
  { key: "completed", label: "Rx & Discharge", sub: "Visit completed" },
] as const

function getStepNumber(status?: AppointmentStatus) {
  switch (status) {
    case "completed":
      return 4
    case "in-consultation":
      return 3
    case "checked-in":
      return 2
    default:
      return 1
  }
}

export function VisitProgression({
  appointment,
  loading,
  updatingId,
  hasInChamber,
  onUpdateStatus,
}: VisitProgressionProps) {
  if (loading) {
    return (
      <Card className="rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <CardContent className="space-y-4 p-5">
          <div className="flex justify-between">
            <Skeleton className="h-5 w-52" />
            <Skeleton className="h-8 w-28 rounded-lg" />
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full rounded-xl" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!appointment) {
    return (
      <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <CardContent className="py-8 text-center text-sm text-slate-500">
          No active appointments for today yet.
        </CardContent>
      </Card>
    )
  }

  const status: AppointmentStatus = appointment.status || "confirmed"
  const currentStep = getStepNumber(status)
  const isBusy = updatingId === appointment._id

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardContent className="space-y-5 p-5">
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              Visit Progression
            </span>
            <span className="text-slate-300">|</span>
            <span className="font-bold text-slate-900">
              {appointment.token} {appointment.patientName}
            </span>
            <span className="text-xs text-slate-500">
              ({appointment.visitType === "follow-up" ? "Follow-up" : "New visit"})
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-[#005c8a]">
              Step {currentStep} of 4 &middot;{" "}
              {STEPS[currentStep - 1]?.label}
            </span>

            {status === "confirmed" && (
              <Button
                type="button"
                size="sm"
                disabled={isBusy}
                onClick={() => onUpdateStatus(appointment._id, "checked-in")}
                className="h-8 cursor-pointer rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                Check In
              </Button>
            )}

            {status === "checked-in" && (
              <Button
                type="button"
                size="sm"
                disabled={isBusy || hasInChamber}
                onClick={() =>
                  onUpdateStatus(appointment._id, "in-consultation")
                }
                className="h-8 cursor-pointer rounded-lg bg-[#005c8a] px-3 text-xs font-semibold text-white hover:bg-[#004a70] disabled:opacity-50"
              >
                Send In
              </Button>
            )}

            {status === "in-consultation" && (
              <Button
                type="button"
                size="sm"
                disabled={isBusy}
                onClick={() => onUpdateStatus(appointment._id, "completed")}
                className="h-8 cursor-pointer rounded-lg bg-slate-900 px-3 text-xs font-semibold text-white hover:bg-slate-800"
              >
                Complete Visit
              </Button>
            )}
          </div>
        </div>

        {/* 4-Step Progress Bar */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STEPS.map((step, index) => {
            const stepNum = index + 1
            const isDone = stepNum < currentStep || status === "completed"
            const isActive = stepNum === currentStep && status !== "completed"

            return (
              <div key={step.key} className="space-y-2.5">
                <div
                  className={cn(
                    "h-1.5 w-full rounded-full",
                    isDone
                      ? "bg-emerald-700"
                      : isActive
                        ? "bg-[#005c8a]"
                        : "bg-slate-200"
                  )}
                />
                <div className="flex items-start gap-2.5">
                  <span
                    className={cn(
                      "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                      isDone
                        ? "bg-emerald-700 text-white"
                        : isActive
                          ? "bg-[#005c8a] text-white"
                          : "bg-slate-100 text-slate-400"
                    )}
                  >
                    {isDone ? <Check className="size-3.5" /> : stepNum}
                  </span>
                  <div>
                    <p
                      className={cn(
                        "text-xs font-semibold",
                        isActive
                          ? "text-[#005c8a]"
                          : isDone
                            ? "text-slate-900"
                            : "text-slate-400"
                      )}
                    >
                      {step.label}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {step.key === "confirmed" ? appointment.time : step.sub}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
