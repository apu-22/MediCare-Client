"use client"

import { useState } from "react"
import { Search, User } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import type { DoctorPatientSummary } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface PatientsListProps {
  patients: DoctorPatientSummary[]
  selectedKey: string | null
  loading: boolean
  onSelect: (patient: DoctorPatientSummary) => void
}

export function PatientsList({
  patients,
  selectedKey,
  loading,
  onSelect,
}: PatientsListProps) {
  const [query, setQuery] = useState("")
  const normalized = query.trim().toLowerCase()

  const filtered = patients.filter((p) => {
    if (!normalized) return true
    return (
      p.name.toLowerCase().includes(normalized) ||
      p.phone.toLowerCase().includes(normalized) ||
      p.patientCode.toLowerCase().includes(normalized)
    )
  })

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="space-y-3 pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold text-slate-900">
            All Patients
          </CardTitle>
          <Badge className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800 hover:bg-teal-50">
            {patients.length}
          </Badge>
        </div>

        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, phone, ID..."
            aria-label="Search patients"
            className="h-8 border-slate-200 bg-white pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus-visible:border-teal-700 focus-visible:ring-teal-700/20"
          />
        </div>
      </CardHeader>

      <CardContent className="space-y-2.5">
        {loading ? (
          <div className="space-y-2.5">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5"
              >
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <Skeleton className="h-5 w-14 rounded-full" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
            No patients found.
          </div>
        ) : (
          filtered.map((patient) => {
            const isSelected = patient.key === selectedKey
            return (
              <button
                key={patient.key}
                type="button"
                onClick={() => onSelect(patient)}
                className={cn(
                  "flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors",
                  isSelected
                    ? "border-teal-700 bg-teal-50/50 ring-1 ring-teal-700/25"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60"
                )}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <User
                      className={cn(
                        "size-4 shrink-0",
                        isSelected ? "text-teal-700" : "text-slate-400"
                      )}
                      aria-hidden="true"
                    />
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {patient.name}
                    </p>
                  </div>
                  <p className="truncate text-xs text-slate-500">
                    {patient.phone || "No phone"} &middot;{" "}
                    {patient.appointments.length} visit
                    {patient.appointments.length > 1 ? "s" : ""}
                  </p>
                </div>

                <Badge
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                    patient.type === "Online"
                      ? "bg-sky-50 text-[#005c8a] hover:bg-sky-50"
                      : "bg-amber-50 text-amber-800 hover:bg-amber-50"
                  )}
                >
                  {patient.type}
                </Badge>
              </button>
            )
          })
        )}
      </CardContent>
    </Card>
  )
}
