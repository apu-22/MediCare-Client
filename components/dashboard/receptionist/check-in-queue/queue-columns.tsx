"use client"

import { ArrowRight, UserCheck } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { Appointment, AppointmentStatus } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface QueueColumnsProps {
  awaitingArrival: Appointment[]
  waitingQueue: Appointment[]
  selectedId: string | null
  loading: boolean
  updatingId: string | null
  hasInChamber: boolean
  onSelect: (appointment: Appointment) => void
  onUpdateStatus: (id: string, status: AppointmentStatus) => Promise<void>
}

export function QueueColumns({
  awaitingArrival,
  waitingQueue,
  selectedId,
  loading,
  updatingId,
  hasInChamber,
  onSelect,
  onUpdateStatus,
}: QueueColumnsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Left: Awaiting Arrival */}
      <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <div className="flex items-center gap-2">
            <CardTitle className="text-base font-semibold text-slate-900">
              Awaiting Arrival
            </CardTitle>
            <Badge className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100">
              {awaitingArrival.length}
            </Badge>
          </div>
          <span className="text-xs text-slate-400">
            Click card to preview progress
          </span>
        </CardHeader>

        <CardContent className="space-y-2.5">
          {loading ? (
            <div className="space-y-2.5">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full rounded-xl" />
              ))}
            </div>
          ) : awaitingArrival.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
              All scheduled patients have checked in.
            </div>
          ) : (
            awaitingArrival.map((item) => {
              const isSelected = item._id === selectedId
              const isPaid = item.paymentStatus === "paid"
              const isBusy = updatingId === item._id

              return (
                <div
                  key={item._id}
                  onClick={() => onSelect(item)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors",
                    isSelected
                      ? "border-[#005c8a] bg-sky-50/40"
                      : "border-slate-200 bg-white hover:bg-slate-50/60"
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 min-w-12 shrink-0 items-center justify-center rounded-lg bg-slate-100 px-2 text-xs font-bold text-slate-700">
                      {item.token.replace("Token ", "")}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {item.patientName}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {item.time} &middot;{" "}
                        <span
                          className={cn(
                            "font-semibold",
                            isPaid ? "text-emerald-700" : "text-amber-700"
                          )}
                        >
                          {isPaid ? "Paid" : `৳${item.consultationFee} Due`}
                        </span>
                      </p>
                    </div>
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    disabled={isBusy}
                    onClick={(e) => {
                      e.stopPropagation()
                      onUpdateStatus(item._id, "checked-in")
                    }}
                    className="h-8 shrink-0 cursor-pointer gap-1.5 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    <UserCheck className="size-3.5" aria-hidden="true" />
                    <span>Check In</span>
                  </Button>
                </div>
              )
            })
          )}
        </CardContent>
      </Card>

      {/* Right: Waiting Room Queue */}
      <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <div className="flex items-center gap-2">
            <CardTitle className="text-base font-semibold text-slate-900">
              Waiting Room Queue
            </CardTitle>
            <Badge className="rounded-full bg-emerald-700 px-2.5 py-0.5 text-[11px] font-semibold text-white hover:bg-emerald-700">
              {waitingQueue.length}
            </Badge>
          </div>
          <span className="text-xs text-slate-400">Ordered by serial</span>
        </CardHeader>

        <CardContent className="space-y-2.5">
          {loading ? (
            <div className="space-y-2.5">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full rounded-xl" />
              ))}
            </div>
          ) : waitingQueue.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
              No patients currently waiting.
            </div>
          ) : (
            waitingQueue.map((item, idx) => {
              const isSelected = item._id === selectedId
              const isPaid = item.paymentStatus === "paid"
              const isBusy = updatingId === item._id

              return (
                <div
                  key={item._id}
                  onClick={() => onSelect(item)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors",
                    isSelected
                      ? "border-emerald-700 bg-emerald-50/40"
                      : "border-slate-200 bg-white hover:bg-slate-50/60"
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 min-w-12 shrink-0 items-center justify-center rounded-lg bg-emerald-700 px-2 text-xs font-bold text-white">
                      {item.token.replace("Token ", "")}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {item.patientName}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {item.time} &middot;{" "}
                        <span
                          className={cn(
                            "font-semibold",
                            isPaid ? "text-emerald-700" : "text-amber-700"
                          )}
                        >
                          {isPaid ? "Paid" : `৳${item.consultationFee} Due`}
                        </span>
                      </p>
                    </div>
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    disabled={isBusy || hasInChamber}
                    onClick={(e) => {
                      e.stopPropagation()
                      onUpdateStatus(item._id, "in-consultation")
                    }}
                    className={cn(
                      "h-8 shrink-0 cursor-pointer gap-1 rounded-lg px-3 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50",
                      idx === 0
                        ? "bg-emerald-700 hover:bg-emerald-800"
                        : "bg-slate-900 hover:bg-slate-800"
                    )}
                  >
                    <span>Send In</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Button>
                </div>
              )
            })
          )}
        </CardContent>
      </Card>
    </div>
  )
}
