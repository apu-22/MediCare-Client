"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Plus, RefreshCw, Search } from "lucide-react"

import type { DoctorChamber } from "@/components/dashboard/patient/book-appointment/book-appointment-client"
import { LiveChamberStrip } from "@/components/dashboard/receptionist/check-in-queue/live-chamber-strip"
import { QueueColumns } from "@/components/dashboard/receptionist/check-in-queue/queue-columns"
import { VisitProgression } from "@/components/dashboard/receptionist/check-in-queue/visit-progression"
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
  getDoctor,
  type Appointment,
  type AppointmentStatus,
} from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

function getTodayFormatted() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export default function CheckInQueuePage() {
  const [todayLabel] = useState(() => getTodayFormatted())
  const [doctor, setDoctor] = useState<DoctorChamber | null>(null)
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [hasLoaded, setHasLoaded] = useState(false)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [query, setQuery] = useState("")
  const [refreshTick, setRefreshTick] = useState(0)

  useEffect(() => {
    let active = true
    Promise.all([getAllAppointments(todayLabel), getDoctor()]).then(
      ([apptData, docData]) => {
        if (active) {
          setAppointments(apptData)
          setDoctor(docData)
          setHasLoaded(true)
        }
      }
    )
    return () => {
      active = false
    }
  }, [todayLabel, refreshTick])

  const normalized = query.trim().toLowerCase()
  const filtered = appointments.filter((item) => {
    if (!normalized) return true
    return (
      item.patientName.toLowerCase().includes(normalized) ||
      item.token.toLowerCase().includes(normalized)
    )
  })

  const inChamber =
    filtered.find((item) => item.status === "in-consultation") ?? null
  const waitingQueue = filtered.filter((item) => item.status === "checked-in")
  const awaitingArrival = filtered.filter(
    (item) => !item.status || item.status === "confirmed"
  )
  const upNext = waitingQueue[0] ?? null

  const previewAppointment =
    appointments.find((item) => item._id === selectedId) ??
    inChamber ??
    upNext ??
    awaitingArrival[0] ??
    null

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
      setSelectedId(id)
      toast.add({
        title: "Queue Updated",
        description: `Patient marked as ${status}.`,
        type: "success",
      })
    } catch {
      toast.add({
        title: "Update Failed",
        description: "Could not update queue status.",
        type: "error",
      })
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-5">
        {/* Header */}
        <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Check-in &amp; Queue
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              {todayLabel}
              {doctor ? ` · ${doctor.name} (${doctor.chamberName})` : ""}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative w-full sm:w-56">
              <Search
                className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search token or patient..."
                aria-label="Search token or patient"
                className="h-9 border-slate-200 bg-white pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus-visible:border-emerald-700 focus-visible:ring-emerald-700/20"
              />
            </div>

            <Button
              type="button"
              size="sm"
              onClick={() => setRefreshTick((n) => n + 1)}
              className="h-9 cursor-pointer gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900"
            >
              <RefreshCw className="size-3.5" aria-hidden="true" />
              <span>Refresh</span>
            </Button>

            <Link
              href="/dashboard/receptionist/appointment-booking"
              className={cn(
                buttonVariants({ variant: "default" }),
                "h-9 gap-1 rounded-lg bg-emerald-700 px-3.5 text-xs font-semibold text-white hover:bg-emerald-800"
              )}
            >
              <Plus className="size-4" aria-hidden="true" />
              <span>Walk-in</span>
            </Link>
          </div>
        </FadeIn>

        <StaggerContainer className="space-y-5">
          {/* Selected Visit Progression */}
          <StaggerItem>
            <VisitProgression
              key={hasLoaded ? "vp-loaded" : "vp-loading"}
              appointment={previewAppointment}
              loading={!hasLoaded}
              updatingId={updatingId}
              hasInChamber={Boolean(inChamber)}
              onUpdateStatus={handleUpdateStatus}
            />
          </StaggerItem>

          {/* Now In Chamber + Up Next */}
          <StaggerItem>
            <LiveChamberStrip
              inChamber={inChamber}
              upNext={upNext}
              updatingId={updatingId}
              onUpdateStatus={handleUpdateStatus}
            />
          </StaggerItem>

          {/* Awaiting Arrival & Waiting Room Queue */}
          <StaggerItem>
            <QueueColumns
              key={hasLoaded ? "qc-loaded" : "qc-loading"}
              awaitingArrival={awaitingArrival}
              waitingQueue={waitingQueue}
              selectedId={previewAppointment?._id ?? null}
              loading={!hasLoaded}
              updatingId={updatingId}
              hasInChamber={Boolean(inChamber)}
              onSelect={(item) => setSelectedId(item._id)}
              onUpdateStatus={handleUpdateStatus}
            />
          </StaggerItem>
        </StaggerContainer>
      </div>
    </div>
  )
}
