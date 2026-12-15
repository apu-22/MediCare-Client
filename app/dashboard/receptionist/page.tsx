"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Calendar, CalendarPlus, UserPlus } from "lucide-react"

import DeskAppointments from "@/components/dashboard/receptionist/dashboard/desk-appointments"
import ReceptionistStatsCards from "@/components/dashboard/receptionist/dashboard/stats-cards"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/motion-primitives"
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

export default function ReceptionistDashboardPage() {
  const { data: session } = useSession()
  const deskName = session?.user?.name || "Desk Reception"

  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [hasLoaded, setHasLoaded] = useState(false)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [refreshTick, setRefreshTick] = useState(0)
  const [selectedIsoDate, setSelectedIsoDate] = useState<string>(() =>
    getTodayIso()
  )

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

  const handleRefresh = () => {
    setRefreshTick((n) => n + 1)
  }

  const handleUpdateStatus = async (
    id: string,
    status: AppointmentStatus
  ) => {
    setUpdatingId(id)
    try {
      await updateAppointment(id, { status })
      setAppointments((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status } : item))
      )
      toast.add({
        title: "Status Updated",
        description: `Appointment marked as ${status}.`,
        type: "success",
      })
    } catch (error) {
      console.error("Failed to update status:", error)
      toast.add({
        title: "Update Failed",
        description: "Could not update appointment status.",
        type: "error",
      })
    } finally {
      setUpdatingId(null)
    }
  }

  const handleCollectFee = async (id: string) => {
    setUpdatingId(id)
    try {
      await updateAppointment(id, { paymentStatus: "paid" })
      setAppointments((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, paymentStatus: "paid" } : item
        )
      )
      toast.add({
        title: "Fee Collected",
        description: "Payment status updated to Paid.",
        type: "success",
      })
    } catch (error) {
      console.error("Failed to collect fee:", error)
      toast.add({
        title: "Payment Update Failed",
        description: "Could not update payment status.",
        type: "error",
      })
    } finally {
      setUpdatingId(null)
    }
  }

  const formattedFilterDate = formatInputDate(selectedIsoDate)
  const visibleAppointments = formattedFilterDate
    ? appointments.filter((item) => item.date === formattedFilterDate)
    : appointments

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header & Quick Desk Actions */}
        <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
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
              <span>Book Appointment</span>
            </Link>
          </div>
        </FadeIn>

        <StaggerContainer className="space-y-6">
          {/* Date Filter Bar */}
          <StaggerItem>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <Calendar className="size-4 text-emerald-700" aria-hidden="true" />
            <span>
              {formattedFilterDate
                ? `Showing appointments for ${formattedFilterDate}`
                : "Showing appointments for all dates"}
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
                  ? "bg-emerald-700 text-white hover:bg-emerald-800"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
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
                  ? "bg-emerald-700 text-white hover:bg-emerald-800"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              Today
            </Button>
            <Input
              type="date"
              value={selectedIsoDate}
              onChange={(e) => setSelectedIsoDate(e.target.value)}
              aria-label="Filter appointments by date"
              className="h-8 w-auto border-slate-200 bg-white text-xs text-slate-900 focus-visible:border-emerald-700 focus-visible:ring-emerald-700/20"
            />
          </div>
        </div>
          </StaggerItem>

        {/* Daily Desk KPI Summary */}
        <StaggerItem>
          <ReceptionistStatsCards
            key={hasLoaded ? "rstats-loaded" : "rstats-loading"}
            appointments={visibleAppointments}
            loading={!hasLoaded}
          />
        </StaggerItem>

        {/* Live Desk Appointments & Queue */}
        <StaggerItem>
          <section
            aria-labelledby="desk-appointments-heading"
            className="space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                id="desk-appointments-heading"
                className="text-base font-semibold text-slate-900"
              >
                Desk Appointments
              </h2>
              <p className="text-xs text-slate-500">
                Live Desk Queue &amp; Check-in Status
              </p>
            </div>

            <DeskAppointments
              appointments={visibleAppointments}
              loading={!hasLoaded}
              updatingId={updatingId}
              onRefresh={handleRefresh}
              onUpdateStatus={handleUpdateStatus}
              onCollectFee={handleCollectFee}
            />
          </section>
        </StaggerItem>
        </StaggerContainer>
      </div>
    </div>
  )
}
