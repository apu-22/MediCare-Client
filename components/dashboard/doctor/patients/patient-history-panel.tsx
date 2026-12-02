"use client"

import { useState } from "react"
import { Calendar, FileText, Pencil, Pill } from "lucide-react"

import { EditPrescriptionDialog } from "@/components/dashboard/doctor/patients/edit-prescription-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { DoctorPatientSummary, Prescription } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface PatientHistoryPanelProps {
  patient: DoctorPatientSummary | null
  loading: boolean
  onPrescriptionUpdated: (patientKey: string, updated: Prescription) => void
}

export function PatientHistoryPanel({
  patient,
  loading,
  onPrescriptionUpdated,
}: PatientHistoryPanelProps) {
  const [activeTab, setActiveTab] = useState<"prescriptions" | "appointments">(
    "prescriptions"
  )
  const [editingRx, setEditingRx] = useState<Prescription | null>(null)

  if (loading) {
    return (
      <Card className="rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <CardHeader className="border-b border-slate-100 pb-4">
          <div className="space-y-2">
            <Skeleton className="h-5 w-44" />
            <Skeleton className="h-3.5 w-60" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-28 w-full rounded-xl" />
        </CardContent>
      </Card>
    )
  }

  if (!patient) {
    return (
      <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <CardContent className="py-16 text-center text-sm text-slate-500">
          Select a patient on the left to view their appointment and
          prescription history.
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <div className="space-y-5">
        {/* Patient Profile Summary */}
        <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-lg font-bold text-slate-900">
                  {patient.name}
                </CardTitle>
                <Badge
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                    patient.type === "Online"
                      ? "bg-sky-50 text-[#005c8a] hover:bg-sky-50"
                      : "bg-amber-50 text-amber-800 hover:bg-amber-50"
                  )}
                >
                  {patient.type}
                </Badge>
                {patient.patientCode && (
                  <span className="text-xs font-medium text-slate-500">
                    #{patient.patientCode}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Phone: {patient.phone || "Not provided"} &middot; Total Visits:{" "}
                {patient.appointments.length}
              </p>
            </div>
          </CardHeader>

          <CardContent className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3">
              <p className="text-[11px] font-medium text-slate-500 uppercase">
                Age
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {patient.age ? `${patient.age} yrs` : "—"}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3">
              <p className="text-[11px] font-medium text-slate-500 uppercase">
                Gender
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {patient.gender || "—"}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3">
              <p className="text-[11px] font-medium text-slate-500 uppercase">
                Blood Group
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {patient.bloodGroup || "—"}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3">
              <p className="text-[11px] font-medium text-slate-500 uppercase">
                Allergies
              </p>
              <p className="mt-1 truncate text-sm font-semibold text-slate-900">
                {patient.allergies || "None"}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* History Tabs */}
        <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
          <CardHeader className="border-b border-slate-100 pb-0">
            <div className="flex gap-6">
              <button
                type="button"
                onClick={() => setActiveTab("prescriptions")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-3 text-sm font-medium transition-colors",
                  activeTab === "prescriptions"
                    ? "border-teal-700 font-semibold text-teal-700"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                )}
              >
                <Pill className="size-4" aria-hidden="true" />
                <span>Prescriptions ({patient.prescriptions.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("appointments")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-3 text-sm font-medium transition-colors",
                  activeTab === "appointments"
                    ? "border-teal-700 font-semibold text-teal-700"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                )}
              >
                <Calendar className="size-4" aria-hidden="true" />
                <span>Appointments ({patient.appointments.length})</span>
              </button>
            </div>
          </CardHeader>

          <CardContent className="pt-5">
            {activeTab === "prescriptions" ? (
              patient.prescriptions.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-500">
                  No prescriptions recorded for this patient yet.
                </p>
              ) : (
                <div className="space-y-4">
                  {patient.prescriptions.map((rx) => (
                    <div
                      key={rx._id}
                      className="space-y-3 rounded-xl border border-slate-200 p-4 text-sm"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <FileText className="size-4 text-teal-700" />
                            <p className="font-semibold text-slate-900">
                              {rx.diagnosis || "Consultation Prescription"}
                            </p>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {rx.date}
                            {rx.chiefComplaint
                              ? ` · C/C: ${rx.chiefComplaint}`
                              : ""}
                          </p>
                        </div>

                        <Button
                          type="button"
                          size="xs"
                          onClick={() => setEditingRx(rx)}
                          className="cursor-pointer gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-teal-700"
                        >
                          <Pencil className="size-3" aria-hidden="true" />
                          <span>Edit Rx</span>
                        </Button>
                      </div>

                      {rx.medicines.length > 0 && (
                        <div className="divide-y divide-slate-100 rounded-lg border border-slate-100 bg-slate-50/50">
                          {rx.medicines.map((med, i) => (
                            <div
                              key={i}
                              className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs"
                            >
                              <span className="font-semibold text-slate-800">
                                {i + 1}. {med.name}
                              </span>
                              <span className="text-slate-600">
                                {[med.dosage, med.instructions, med.duration]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {rx.advice && (
                        <p className="text-xs text-slate-600">
                          <strong className="text-slate-800">Advice:</strong>{" "}
                          {rx.advice}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )
            ) : patient.appointments.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">
                No appointments found.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {patient.appointments.map((appt) => (
                  <div
                    key={appt._id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {appt.date} &middot; {appt.time}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {appt.token} &middot;{" "}
                        {appt.reason ||
                          (appt.visitType === "follow-up"
                            ? "Follow-up visit"
                            : "New visit")}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-slate-700 hover:bg-slate-100">
                        {appt.status || "confirmed"}
                      </Badge>
                      <Badge
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                          appt.paymentStatus === "paid"
                            ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-100"
                            : "bg-amber-100 text-amber-800 hover:bg-amber-100"
                        )}
                      >
                        {appt.paymentStatus === "paid" ? "Paid" : "Unpaid"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <EditPrescriptionDialog
        key={editingRx?._id || "none"}
        prescription={editingRx}
        open={Boolean(editingRx)}
        onOpenChange={(open) => !open && setEditingRx(null)}
        onUpdated={(updated) => onPrescriptionUpdated(patient.key, updated)}
      />
    </>
  )
}
