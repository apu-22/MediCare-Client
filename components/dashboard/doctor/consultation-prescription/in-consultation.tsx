"use client"

import { Calendar, Clock, CreditCard, Stethoscope, User } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { Appointment } from "@/lib/api/getAPI"

interface InConsultationProps {
  patient: Appointment | null
  nextInQueue: Appointment | null
  loading: boolean
  updatingId: string | null
  onCallNext: (appointment: Appointment) => void
}

export function InConsultation({
  patient,
  nextInQueue,
  loading,
  updatingId,
  onCallNext,
}: InConsultationProps) {
  if (loading) {
    return (
      <Card className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white py-0 shadow-xs">
        <div className="h-11 bg-slate-200/75" />
        <CardContent className="space-y-4 p-5">
          <div className="space-y-2">
            <Skeleton className="h-5 w-44" />
            <Skeleton className="h-3.5 w-64" />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full rounded-xl" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!patient) {
    return (
      <Card className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <div className="flex items-center justify-between bg-[#005c8a] px-5 py-3 text-white">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide uppercase">
            <span className="size-2 rounded-full bg-emerald-300" />
            <span>In-Consultation</span>
          </div>
          <span className="text-xs text-sky-100">No active patient</span>
        </div>

        <CardContent className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              No patient is currently in consultation
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Select a patient from the In-Queue list or call the next waiting
              patient.
            </p>
          </div>

          {nextInQueue && (
            <Button
              type="button"
              disabled={updatingId === nextInQueue._id}
              onClick={() => onCallNext(nextInQueue)}
              className="h-9 cursor-pointer gap-1.5 rounded-lg bg-[#005c8a] px-4 text-xs font-semibold text-white hover:bg-[#004a70]"
            >
              <Stethoscope className="size-3.5" aria-hidden="true" />
              <span>
                Call Next ({nextInQueue.token} · {nextInQueue.patientName})
              </span>
            </Button>
          )}
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white py-0 text-slate-900 shadow-xs">
      {/* Top Teal Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#005c8a] px-5 py-3 text-white">
        <div className="flex items-center gap-2.5 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 tracking-wide uppercase">
            <span className="size-1.5 rounded-full bg-emerald-300" />
            In-Consultation
          </span>
          <span className="text-sky-100">
            {patient.token} &middot; ID:{" "}
            {patient.patientId
              ? `#${patient.patientId.slice(-6).toUpperCase()}`
              : "Walk-in"}
          </span>
        </div>

        <span className="text-xs font-medium text-sky-100">
          {patient.date}
        </span>
      </div>

      {/* Patient Details */}
      <CardContent className="space-y-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                {patient.patientName}
              </h2>
              <Badge className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-[#005c8a] hover:bg-sky-50">
                {patient.visitType === "follow-up" ? "Follow-up" : "New visit"}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Scheduled: <strong className="text-slate-700">{patient.time}</strong>{" "}
              &middot; Reason:{" "}
              <strong className="text-slate-700">
                {patient.reason || "General consultation"}
              </strong>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 uppercase">
              <Calendar className="size-3.5 text-[#005c8a]" />
              <span>Date</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {patient.date}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 uppercase">
              <Clock className="size-3.5 text-[#005c8a]" />
              <span>Time Slot</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {patient.time}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 uppercase">
              <User className="size-3.5 text-[#005c8a]" />
              <span>Visit Type</span>
            </div>
            <p className="mt-1 text-sm font-semibold capitalize text-slate-900">
              {patient.visitType === "follow-up" ? "Follow-up" : "New visit"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 uppercase">
              <CreditCard className="size-3.5 text-[#005c8a]" />
              <span>Fee Status</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              ৳{patient.consultationFee} &middot;{" "}
              <span
                className={
                  patient.paymentStatus === "paid"
                    ? "text-emerald-700"
                    : "text-amber-700"
                }
              >
                {patient.paymentStatus === "paid" ? "Paid" : "Unpaid"}
              </span>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
