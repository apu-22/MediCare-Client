"use client"

import Link from "next/link"
import { CalendarPlus, Ticket } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Skeleton } from "@/components/ui/skeleton"
import type { Appointment } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface NextAppointmentProps {
  appointment: Appointment | null
  doctorImage?: string
  loading: boolean
  onCancel: (id: string) => Promise<void>
  isCancelling: boolean
}

function getInitials(name: string) {
  return name
    .replace(/^Dr\.?\s+/i, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

export default function NextAppointment({
  appointment,
  doctorImage,
  loading,
  onCancel,
  isCancelling,
}: NextAppointmentProps) {
  if (loading) {
    return (
      <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-slate-900">
            Next appointment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-center gap-3.5 border-b border-slate-100 pb-4">
            <Skeleton className="size-11 shrink-0 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Skeleton className="h-3 w-12" />
              <Skeleton className="h-4 w-28" />
            </div>
            <div className="space-y-1.5">
              <Skeleton className="h-3 w-12" />
              <Skeleton className="h-4 w-20" />
            </div>
            <div className="space-y-1.5">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
          <Skeleton className="h-10 w-full rounded-xl" />
        </CardContent>
      </Card>
    )
  }

  if (!appointment) {
    return (
      <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-slate-900">
            Next appointment
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-start justify-between gap-4 py-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-slate-800">
              No upcoming chamber appointments
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Book a date and time slot to get your token number right away.
            </p>
          </div>
          <Link
            href="/dashboard/patient/book-appointment"
            className={cn(
              buttonVariants({ variant: "default" }),
              "h-9 gap-1.5 rounded-lg bg-[#005c8a] px-4 text-xs font-semibold text-white hover:bg-[#004a70]"
            )}
          >
            <CalendarPlus className="size-4" aria-hidden="true" />
            <span>Book appointment</span>
          </Link>
        </CardContent>
      </Card>
    )
  }

  const statusLabel = appointment.status
    ? appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)
    : "Confirmed"

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base font-semibold text-slate-900">
          Next appointment
        </CardTitle>
        <Badge className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100">
          {statusLabel}
        </Badge>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="flex items-center gap-3.5 border-b border-slate-100 pb-4">
          <Avatar className="size-11 bg-sky-100 after:border-transparent">
            <AvatarImage
              src={doctorImage || ""}
              alt={appointment.doctorName}
            />
            <AvatarFallback className="bg-sky-100 text-sm font-bold text-[#005c8a]">
              {getInitials(appointment.doctorName)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {appointment.doctorName}
            </p>
            <p className="text-xs capitalize text-slate-500">
              {appointment.visitType === "follow-up"
                ? "Follow-up visit"
                : "New visit"}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-slate-500">Date</dt>
            <dd className="mt-0.5 font-semibold text-slate-900">
              {appointment.date}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Time</dt>
            <dd className="mt-0.5 font-semibold text-slate-900">
              {appointment.time}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Location</dt>
            <dd className="mt-0.5 font-semibold text-slate-900">
              {appointment.location}
            </dd>
          </div>
        </dl>

        <div className="flex items-center gap-2.5 rounded-xl bg-[#edf1ff] px-3.5 py-2.5 text-xs text-slate-700 sm:text-sm">
          <Ticket
            className="size-4 shrink-0 text-[#005c8a]"
            aria-hidden="true"
          />
          <p>
            Your token is{" "}
            <strong className="font-bold text-slate-900">
              {appointment.token}
            </strong>
            . Please arrive 10 minutes before your slot.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <Dialog>
              <DialogTrigger
                render={
                  <Button
                    type="button"
                    className="h-9 cursor-pointer rounded-lg bg-[#005c8a] px-4 text-xs font-semibold text-white hover:bg-[#004a70]"
                  />
                }
              >
                View token pass
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Chamber Token Pass</DialogTitle>
                  <DialogDescription>
                    Show this pass at the reception desk when you arrive.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Token</span>
                    <span className="text-lg font-bold text-[#005c8a]">
                      {appointment.token}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Patient</span>
                    <span className="font-semibold text-slate-900">
                      {appointment.patientName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Doctor</span>
                    <span className="font-semibold text-slate-900">
                      {appointment.doctorName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Date & Time</span>
                    <span className="font-semibold text-slate-900">
                      {appointment.date} · {appointment.time}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Fee</span>
                    <span className="font-semibold text-slate-900">
                      ৳{appointment.consultationFee}
                    </span>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <Link
              href="/dashboard/patient/book-appointment"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-9 cursor-pointer rounded-lg border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              Book another
            </Link>
          </div>

          <button
            type="button"
            disabled={isCancelling}
            onClick={() => onCancel(appointment._id)}
            className="cursor-pointer text-xs font-semibold text-red-600 transition-colors hover:text-red-700 disabled:opacity-50"
          >
            {isCancelling ? "Cancelling..." : "Cancel"}
          </button>
        </div>
      </CardContent>
    </Card>
  )
}
