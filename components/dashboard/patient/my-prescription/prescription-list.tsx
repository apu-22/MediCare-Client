"use client"

import { useState } from "react"
import { FileText, Search } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import type { Prescription } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface PrescriptionListProps {
  prescriptions: Prescription[]
  selectedId: string | null
  loading: boolean
  onSelect: (prescription: Prescription) => void
}

export function PrescriptionList({
  prescriptions,
  selectedId,
  loading,
  onSelect,
}: PrescriptionListProps) {
  const [query, setQuery] = useState("")
  const normalizedQuery = query.trim().toLowerCase()

  const filtered = prescriptions.filter((rx) => {
    if (!normalizedQuery) return true
    const medNames = rx.medicines.map((m) => m.name).join(" ")
    return (
      rx.diagnosis.toLowerCase().includes(normalizedQuery) ||
      rx.doctorName.toLowerCase().includes(normalizedQuery) ||
      rx.date.toLowerCase().includes(normalizedQuery) ||
      medNames.toLowerCase().includes(normalizedQuery)
    )
  })

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="space-y-3 pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold text-slate-900">
            All Prescriptions
          </CardTitle>
          <Badge className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#005c8a] hover:bg-sky-50">
            {prescriptions.length}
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
            placeholder="Search diagnosis, medicine, date..."
            aria-label="Search prescriptions"
            className="h-8 border-slate-200 bg-white pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus-visible:border-[#005c8a] focus-visible:ring-[#005c8a]/20"
          />
        </div>
      </CardHeader>

      <CardContent className="space-y-2.5">
        {loading ? (
          <div className="space-y-2.5">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5"
              >
                <div className="space-y-2">
                  <Skeleton className="h-4 w-36" />
                  <Skeleton className="h-3 w-28" />
                </div>
                <Skeleton className="h-5 w-14 rounded-full" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
            {prescriptions.length === 0
              ? "No prescriptions found yet."
              : "No prescriptions match your search."}
          </div>
        ) : (
          filtered.map((rx) => {
            const isSelected = rx._id === selectedId
            const title =
              rx.diagnosis ||
              rx.medicines.map((m) => m.name).join(", ") ||
              "Consultation Prescription"

            return (
              <button
                key={rx._id}
                type="button"
                onClick={() => onSelect(rx)}
                className={cn(
                  "flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors",
                  isSelected
                    ? "border-[#005c8a] bg-sky-50/50 ring-1 ring-[#005c8a]/30"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60"
                )}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <FileText
                      className={cn(
                        "size-4 shrink-0",
                        isSelected ? "text-[#005c8a]" : "text-slate-400"
                      )}
                      aria-hidden="true"
                    />
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {title}
                    </p>
                  </div>
                  <p className="truncate text-xs text-slate-500">
                    {rx.doctorName} &middot; {rx.date}
                  </p>
                </div>

                <Badge className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700 hover:bg-slate-100">
                  {rx.medicines.length} Meds
                </Badge>
              </button>
            )
          })
        )}
      </CardContent>
    </Card>
  )
}
