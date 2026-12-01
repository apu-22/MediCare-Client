"use client"

import { Calendar, Stethoscope } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

import PatientQueue from "@/components/dashboard/doctor/dashboard/patient-queue"
import DoctorStatsCards from "@/components/dashboard/doctor/dashboard/stats-cards"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "@/components/ui/toast"
import { updateAppointment } from "@/lib/actions/actionsAPI"
import {
  getAllAppointments,
  type Appointment,
  type AppointmentStatus,
} from "@/lib/api/getAPI"
import { useSession } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

function formatInputDate(isoDate: string) {
  if (!isoDate) return ""
  const [year, month, day] = isoDate.split("-").map(Number)
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

function getTodayIso() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, "0")
  const d = String(now.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

export default function DoctorDashboardPage() {
  const { data: session } = useSession()
  const doctorName = session?.user?.name || "Doctor"

  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [hasLoaded, setHasLoaded] = useState(false)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [refreshTick, setRefreshTick] = useState(0)
  const [selectedIsoDate, setSelectedIsoDate] = useState<string>("")

  useEffect(() => {
    let active = true
    getAllAppointments().then((data) => {
      if (active) {
        setAppointments(data)
        setHasLoaded(true)
      }
    })
    return () => {
      active = false
    }
  }, [refreshTick])

  const formattedFilterDate = formatInputDate(selectedIsoDate)
  const visibleAppointments = formattedFilterDate
    ? appointments.filter((item) => item.date === formattedFilterDate)
    : appointments

  const nextWaiting = visibleAppointments.find(
    (item) => item.status === "checked-in"
  )

  const handleRefresh = () => {
    setRefreshTick((n) => n + 1)
  }

  const handleUpdateStatus = async (id: string, status: AppointmentStatus) => {
    setUpdatingId(id)
    try {
      await updateAppointment(id, { status })
      setAppointments((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status } : item))
      )
      toast.add({
        title: "Queue Updated",
        description: `Appointment status changed to ${status}.`,
        type: "success",
      })
    } catch (error) {
      console.error("Failed to update appointment status:", error)
      toast.add({
        title: "Update Failed",
        description: "Could not update appointment status.",
        type: "error",
      })
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header & Quick Actions */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Chamber Overview
            </p>
            <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Good morning, {doctorName}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/dashboard/receptionist"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-10 gap-1.5 rounded-lg border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-2xs hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <Calendar className="size-4 text-teal-700" aria-hidden="true" />
              <span>Reception Desk</span>
            </Link>

            <Button
              type="button"
              disabled={!nextWaiting || updatingId === nextWaiting?._id}
              onClick={() =>
                nextWaiting &&
                handleUpdateStatus(nextWaiting._id, "in-consultation")
              }
              className="h-10 cursor-pointer gap-1.5 rounded-lg bg-teal-700 px-4 text-sm font-semibold text-white shadow-xs hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Stethoscope className="size-4" aria-hidden="true" />
              <span>
                {nextWaiting
                  ? `Call Next (${nextWaiting.token})`
                  : "No Waiting Patient"}
              </span>
            </Button>
          </div>
        </div>

        {/* Date Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <Calendar className="size-4 text-teal-700" aria-hidden="true" />
            <span>
              {formattedFilterDate
                ? `Showing queue for ${formattedFilterDate}`
                : "Showing queue for all dates"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              onClick={() => setSelectedIsoDate("")}
              className={cn(
                "h-8 cursor-pointer rounded-lg px-3 text-xs font-semibold",
                !selectedIsoDate
                  ? "bg-teal-700 text-white hover:bg-teal-800"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              All Dates
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => setSelectedIsoDate(getTodayIso())}
              className={cn(
                "h-8 cursor-pointer rounded-lg px-3 text-xs font-semibold",
                selectedIsoDate === getTodayIso()
                  ? "bg-teal-700 text-white hover:bg-teal-800"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              Today
            </Button>
            <Input
              type="date"
              value={selectedIsoDate}
              onChange={(e) => setSelectedIsoDate(e.target.value)}
              aria-label="Filter queue by date"
              className="h-8 w-auto border-slate-200 bg-white text-xs text-slate-900 focus-visible:border-teal-700 focus-visible:ring-teal-700/20"
            />
          </div>
        </div>

        {/* Daily KPI Summary */}
        <DoctorStatsCards
          appointments={visibleAppointments}
          loading={!hasLoaded}
        />

        {/* Live Patient Queue */}
        <section aria-labelledby="queue-section-heading" className="space-y-3">
          <h2
            id="queue-section-heading"
            className="text-base font-semibold text-slate-900"
          >
            Patient Queue
          </h2>
          <PatientQueue
            appointments={visibleAppointments}
            loading={!hasLoaded}
            updatingId={updatingId}
            onRefresh={handleRefresh}
            onUpdateStatus={handleUpdateStatus}
          />
        </section>
      </div>
    </div>
  )
}
