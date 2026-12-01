"use client"

import { useEffect, useState } from "react"

import { PrescriptionDetails } from "@/components/dashboard/patient/my-prescription/prescription-details"
import { PrescriptionList } from "@/components/dashboard/patient/my-prescription/prescription-list"
import { getPrescriptions, type Prescription } from "@/lib/api/getAPI"
import { useSession } from "@/lib/auth-client"

export default function MyPrescriptionsPage() {
  const { data: session, isPending: isSessionPending } = useSession()
  const patientId = session?.user?.id

  const [prescriptions, setPrescriptions] = useState<Prescription[]>([])
  const [selectedPrescription, setSelectedPrescription] =
    useState<Prescription | null>(null)
  const [loadedPatientId, setLoadedPatientId] = useState<string | null>(null)

  useEffect(() => {
    if (!patientId) return

    let active = true
    getPrescriptions({ patientId }).then((data) => {
      if (active) {
        setPrescriptions(data)
        setSelectedPrescription(data[0] ?? null)
        setLoadedPatientId(patientId)
      }
    })

    return () => {
      active = false
    }
  }, [patientId])

  const loading =
    isSessionPending || (Boolean(patientId) && loadedPatientId !== patientId)

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Prescriptions
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Select a prescription on the left to view medicines, lab tests, and
            doctor&apos;s advice.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <PrescriptionList
              prescriptions={prescriptions}
              selectedId={selectedPrescription?._id ?? null}
              loading={loading}
              onSelect={setSelectedPrescription}
            />
          </div>

          <div className="lg:col-span-8">
            <PrescriptionDetails
              prescription={selectedPrescription}
              loading={loading}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
