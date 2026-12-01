"use client"

import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { BookingSource } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface DeskBookingSummaryProps {
  patientName: string
  patientPhone: string
  patientCode: string | null
  doctorName: string
  dateLabel: string
  timeLabel: string | null
  tokenLabel: string | null
  source: BookingSource
  checkInNow: boolean
  paymentStatus: "paid" | "unpaid"
  consultationFee: number
  canSubmit: boolean
  submitting: boolean
  error: string | null
  bookedResult: {
    token: string
    patientCode: string
    patientName: string
  } | null
  onSubmit: () => void
  onReset: () => void
}

export function DeskBookingSummary({
  patientName,
  patientPhone,
  patientCode,
  doctorName,
  dateLabel,
  timeLabel,
  tokenLabel,
  source,
  checkInNow,
  paymentStatus,
  consultationFee,
  canSubmit,
  submitting,
  error,
  bookedResult,
  onSubmit,
  onReset,
}: DeskBookingSummaryProps) {
  if (bookedResult) {
    return (
      <Card className="rounded-2xl border border-emerald-200 bg-white text-slate-900 shadow-xs lg:sticky lg:top-6">
        <CardContent className="space-y-4 p-6 text-center">
          <CheckCircle2
            className="mx-auto size-10 text-emerald-700"
            aria-hidden="true"
          />
          <div>
            <p className="text-base font-bold text-slate-900">
              Serial Generated!
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {bookedResult.patientName} &middot; #{bookedResult.patientCode}
            </p>
          </div>

          <div className="rounded-xl bg-emerald-50 py-3">
            <p className="text-xs text-emerald-700">Assigned Serial</p>
            <p className="text-2xl font-bold text-emerald-800">
              {bookedResult.token}
            </p>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <Button
              type="button"
              onClick={onReset}
              className="h-9 w-full cursor-pointer rounded-lg bg-emerald-700 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              Book Another Patient
            </Button>
            <Link
              href="/dashboard/receptionist"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-9 w-full rounded-lg border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              Go to Desk Queue
            </Link>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs lg:sticky lg:top-6">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-slate-900">
          Booking Summary
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 text-sm">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Patient</span>
            <span className="font-semibold text-slate-900">
              {patientName || "Not entered"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Phone</span>
            <span className="font-medium text-slate-800">
              {patientPhone || "—"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Profile</span>
            <span className="text-xs font-semibold text-[#005c8a]">
              {patientCode ? `#${patientCode}` : "New Walk-in Profile"}
            </span>
          </div>
        </div>

        <Separator className="bg-slate-200/80" />

        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Doctor</span>
            <span className="font-semibold text-slate-900">{doctorName}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Date</span>
            <span className="font-semibold text-slate-900">{dateLabel}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Time</span>
            <span
              className={
                timeLabel ? "font-semibold text-slate-900" : "text-slate-500"
              }
            >
              {timeLabel ?? "Not selected"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Serial</span>
            <span
              className={
                tokenLabel
                  ? "font-semibold text-emerald-700"
                  : "text-slate-500"
              }
            >
              {tokenLabel ?? "–"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Source / Status</span>
            <span className="text-xs font-semibold text-slate-800">
              {source === "walk_in" ? "Walk-in" : "Phone Call"} &middot;{" "}
              {checkInNow ? "Checked-in" : "Confirmed"}
            </span>
          </div>
        </div>

        <Separator className="bg-slate-200/80" />

        <div className="flex items-center justify-between">
          <span className="text-slate-600">
            Fee ({paymentStatus === "paid" ? "Paid" : "Unpaid"})
          </span>
          <span className="text-lg font-bold text-emerald-700">
            ৳{consultationFee}
          </span>
        </div>

        {error && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
            {error}
          </p>
        )}

        <Button
          type="button"
          disabled={!canSubmit || submitting}
          onClick={onSubmit}
          className="h-10 w-full cursor-pointer rounded-lg bg-emerald-700 text-sm font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 disabled:opacity-100"
        >
          {submitting ? "Generating Serial..." : "Confirm & Generate Serial"}
        </Button>
      </CardContent>
    </Card>
  )
}
