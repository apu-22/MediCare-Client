"use client"

import { Calendar, FlaskConical, Pill, Stethoscope } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { Prescription } from "@/lib/api/getAPI"

interface PrescriptionDetailsProps {
  prescription: Prescription | null
  loading: boolean
}

export function PrescriptionDetails({
  prescription,
  loading,
}: PrescriptionDetailsProps) {
  if (loading) {
    return (
      <Card className="rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <CardHeader className="flex flex-row items-center gap-3 border-b border-slate-100 pb-4">
          <Skeleton className="size-10 rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-3 w-48" />
          </div>
        </CardHeader>
        <CardContent className="space-y-5 pt-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Skeleton className="h-16 w-full rounded-xl" />
            <Skeleton className="h-16 w-full rounded-xl" />
          </div>
          <div className="space-y-2.5">
            <Skeleton className="h-3.5 w-28" />
            <Skeleton className="h-14 w-full rounded-xl" />
            <Skeleton className="h-14 w-full rounded-xl" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!prescription) {
    return (
      <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <CardContent className="py-16 text-center text-sm text-slate-500">
          Select a prescription from the list to view full details.
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-sky-50 text-sm font-bold text-[#005c8a]">
            Rx
          </span>
          <div>
            <CardTitle className="text-base font-semibold text-slate-900">
              {prescription.doctorName}
            </CardTitle>
            <p className="text-xs text-slate-500">
              Patient: {prescription.patientName} &middot; Issued on{" "}
              {prescription.date}
            </p>
          </div>
        </div>

        {prescription.followUpDate && (
          <Badge className="gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-50">
            <Calendar className="size-3.5" aria-hidden="true" />
            <span>Follow-up: {prescription.followUpDate}</span>
          </Badge>
        )}
      </CardHeader>

      <CardContent className="space-y-5 pt-5 text-sm">
        {/* Chief Complaint & Clinical Diagnosis */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Chief Complaint (C/C)
            </p>
            <p className="mt-1 font-medium text-slate-900">
              {prescription.chiefComplaint || "—"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Clinical Diagnosis (DX)
            </p>
            <p className="mt-1 font-semibold text-slate-900">
              {prescription.diagnosis || "—"}
            </p>
          </div>
        </div>

        {/* Medicines */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            <Pill className="size-3.5 text-[#005c8a]" aria-hidden="true" />
            <span>Medicines (Rx)</span>
          </div>

          {prescription.medicines.length === 0 ? (
            <p className="text-xs text-slate-500">No medicines prescribed.</p>
          ) : (
            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
              {prescription.medicines.map((med, idx) => (
                <div
                  key={idx}
                  className="flex flex-wrap items-center justify-between gap-2 px-4 py-3"
                >
                  <div>
                    <p className="font-semibold text-slate-900">
                      {idx + 1}. {med.name}
                    </p>
                    {med.instructions && (
                      <p className="mt-0.5 text-xs text-slate-500">
                        {med.instructions}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-[#005c8a]">
                      {med.dosage || "As directed"}
                    </p>
                    {med.duration && (
                      <p className="mt-0.5 text-xs text-slate-500">
                        {med.duration}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Lab Tests */}
        {prescription.labTests && prescription.labTests.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              <FlaskConical
                className="size-3.5 text-[#005c8a]"
                aria-hidden="true"
              />
              <span>Investigations / Lab Tests</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {prescription.labTests.map((test) => (
                <Badge
                  key={test}
                  className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-[#005c8a] hover:bg-sky-50"
                >
                  {test}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Advice */}
        {prescription.advice && (
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              <Stethoscope
                className="size-3.5 text-[#005c8a]"
                aria-hidden="true"
              />
              <span>Advice &amp; Lifestyle Instructions</span>
            </div>
            <p className="mt-1.5 leading-relaxed text-slate-700">
              {prescription.advice}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
