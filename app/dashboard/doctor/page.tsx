"use client"

import Link from "next/link"
import { Calendar, Stethoscope } from "lucide-react"

import PatientQueue from "@/components/dashboard/doctor/dashboard/patient-queue"
import DoctorStatsCards from "@/components/dashboard/doctor/dashboard/stats-cards"
import { buttonVariants } from "@/components/ui/button"
import { useSession } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

export default function DoctorDashboardPage() {
  const { data: session } = useSession()
  const doctorName = session?.user?.name || "Dr. Sarah Jensen"

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header & Quick Actions */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Today&apos;s Chamber Overview
            </p>
            <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Good morning, {doctorName}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/dashboard/doctor/appointments"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-10 gap-1.5 rounded-lg border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-2xs hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <Calendar className="size-4 text-teal-700" aria-hidden="true" />
              <span>Appointments</span>
            </Link>

            <Link
              href="/dashboard/doctor/consultation"
              className={cn(
                buttonVariants({ variant: "default" }),
                "h-10 gap-1.5 rounded-lg bg-teal-700 px-4 text-sm font-semibold text-white shadow-xs hover:bg-teal-800"
              )}
            >
              <Stethoscope className="size-4" aria-hidden="true" />
              <span>Start next consultation</span>
            </Link>
          </div>
        </div>

        {/* Daily KPI Summary */}
        <DoctorStatsCards />

        {/* Live Patient Queue */}
        <section aria-labelledby="queue-section-heading" className="space-y-3">
          <h2
            id="queue-section-heading"
            className="text-base font-semibold text-slate-900"
          >
            Patient Queue
          </h2>
          <PatientQueue />
        </section>
      </div>
    </div>
  )
}
