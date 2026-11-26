"use client"

import Link from "next/link"
import { CalendarPlus, UserPlus } from "lucide-react"

import DeskAppointments from "@/components/dashboard/receptionist/dashboard/desk-appointments"
import ReceptionistStatsCards from "@/components/dashboard/receptionist/dashboard/stats-cards"
import { buttonVariants } from "@/components/ui/button"
import { useSession } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

export default function ReceptionistDashboardPage() {
  const { data: session } = useSession()
  const deskName = session?.user?.name || "Desk Reception"

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header & Quick Desk Actions */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Receptionist Desk Overview
            </p>
            <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Good morning, {deskName}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/dashboard/receptionist/patient-registration"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-10 gap-1.5 rounded-lg border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-2xs hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <UserPlus
                className="size-4 text-emerald-700"
                aria-hidden="true"
              />
              <span>Register Patient</span>
            </Link>

            <Link
              href="/dashboard/receptionist/appointment-booking"
              className={cn(
                buttonVariants({ variant: "default" }),
                "h-10 gap-1.5 rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white shadow-xs hover:bg-emerald-800"
              )}
            >
              <CalendarPlus className="size-4" aria-hidden="true" />
              <span>+ Book Appointment</span>
            </Link>
          </div>
        </div>

        {/* Daily Desk KPI Summary */}
        <ReceptionistStatsCards />

        {/* Live Desk Appointments & Queue */}
        <section
          aria-labelledby="desk-appointments-heading"
          className="space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="desk-appointments-heading"
              className="text-base font-semibold text-slate-900"
            >
              Today&apos;s Appointments
            </h2>
            <p className="text-xs text-slate-500">
              Live Desk Queue &amp; Check-in Status
            </p>
          </div>

          <DeskAppointments />
        </section>
      </div>
    </div>
  )
}
