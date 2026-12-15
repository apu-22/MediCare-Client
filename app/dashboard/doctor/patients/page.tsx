"use client"

import { useEffect, useState } from "react"

import { PatientHistoryPanel } from "@/components/dashboard/doctor/patients/patient-history-panel"
import { PatientsList } from "@/components/dashboard/doctor/patients/patients-list"
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/motion-primitives"
import {
  getDoctorPatients,
  type DoctorPatientSummary,
  type Prescription,
} from "@/lib/api/getAPI"

export default function DoctorPatientsPage() {
  const [patients, setPatients] = useState<DoctorPatientSummary[]>([])
  const [selectedKey, setSelectedKey] = useState<string | null>(null)
  const [hasLoaded, setHasLoaded] = useState(false)

  useEffect(() => {
    let active = true
    getDoctorPatients().then((data) => {
      if (active) {
        setPatients(data)
        setSelectedKey(data[0]?.key ?? null)
        setHasLoaded(true)
      }
    })
    return () => {
      active = false
    }
  }, [])

  const selectedPatient =
    patients.find((p) => p.key === selectedKey) ?? null

  const handlePrescriptionUpdated = (
    patientKey: string,
    updated: Prescription
  ) => {
    setPatients((prev) =>
      prev.map((p) =>
        p.key === patientKey
          ? {
              ...p,
              prescriptions: p.prescriptions.map((rx) =>
                rx._id === updated._id ? updated : rx
              ),
            }
          : p
      )
    )
  }

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <FadeIn>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            All Patients
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Search online and walk-in patients to review visit history and edit
            prescriptions.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <StaggerItem className="lg:col-span-4">
            <PatientsList
              key={hasLoaded ? "patients-loaded" : "patients-loading"}
              patients={patients}
              selectedKey={selectedKey}
              loading={!hasLoaded}
              onSelect={(p) => setSelectedKey(p.key)}
            />
          </StaggerItem>

          <StaggerItem className="lg:col-span-8">
            <PatientHistoryPanel
              key={hasLoaded ? "history-loaded" : "history-loading"}
              patient={selectedPatient}
              loading={!hasLoaded}
              onPrescriptionUpdated={handlePrescriptionUpdated}
            />
          </StaggerItem>
        </StaggerContainer>
      </div>
    </div>
  )
}
