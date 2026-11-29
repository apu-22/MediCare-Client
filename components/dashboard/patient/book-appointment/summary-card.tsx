"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

interface SummaryCardProps {
  patientName: string
  patientImageUrl?: string
  patientInitials: string
  patientId: string
  doctorName: string
  dateLabel: string
  timeLabel: string | null
  tokenLabel: string | null
  location: string
  consultationFee: string
  isConfirmed: boolean
  handleBookAppointment: () => void
}

export function SummaryCard({
  patientName,
  patientImageUrl,
  patientInitials,
  patientId,
  doctorName,
  dateLabel,
  timeLabel,
  tokenLabel,
  location,
  consultationFee,
  isConfirmed,
  handleBookAppointment,
}: SummaryCardProps) {
  const canConfirm = Boolean(timeLabel)

  // console.log("patientID: ", patientId)

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs lg:sticky lg:top-6">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-slate-900">
          Summary
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center gap-3">
          <Avatar size="lg" className="bg-[#cfe2ff] after:border-transparent">
            <AvatarImage src={patientImageUrl || ""} />
            <AvatarFallback className="bg-[#cfe2ff] text-sm font-semibold text-[#005c8a]">
              {patientInitials}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {patientName}
            </p>
            <p className="text-xs text-slate-500">ID {patientId}</p>
          </div>
        </div>

        <Separator className="bg-slate-200/80" />

        <div className="space-y-2.5 text-sm">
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
            <span className="text-slate-500">Token</span>
            <span
              className={
                tokenLabel ? "font-semibold text-[#005c8a]" : "text-slate-500"
              }
            >
              {tokenLabel ?? "–"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Location</span>
            <span className="font-semibold text-slate-900">{location}</span>
          </div>
        </div>

        <Separator className="bg-slate-200/80" />

        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-600">Consultation fee</span>
          <span className="text-lg font-bold text-[#005c8a]">
            {consultationFee}
          </span>
        </div>

        <div className="space-y-2">
          <Button
            type="button"
            disabled={!canConfirm || isConfirmed}
            onClick={handleBookAppointment}
            className="h-10 w-full rounded-lg bg-[#005c8a] text-sm font-semibold text-white hover:bg-[#004a70] disabled:bg-[#dbeafe] disabled:text-slate-500 disabled:opacity-100"
          >
            {isConfirmed ? "Appointment confirmed" : "Confirm appointment"}
          </Button>
          <p className="text-xs text-slate-500">
            Pay at the chamber when you arrive.
          </p>
        </div>

        <Separator className="bg-slate-200/80" />

        <p className="text-xs leading-relaxed text-slate-500">
          For chest pain or trouble breathing, call{" "}
          <span className="font-semibold text-red-600">911</span> instead of
          booking.
        </p>
      </CardContent>
    </Card>
  )
}
