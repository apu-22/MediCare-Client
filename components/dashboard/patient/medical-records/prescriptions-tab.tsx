"use client"

import { PrescriptionDetails } from "@/components/dashboard/patient/my-prescription/prescription-details"
import { PrescriptionList } from "@/components/dashboard/patient/my-prescription/prescription-list"
import type { Prescription } from "@/lib/api/getAPI"

interface PrescriptionsTabProps {
  prescriptions: Prescription[]
  selectedPrescription: Prescription | null
  loading: boolean
  onSelect: (prescription: Prescription) => void
}

export function PrescriptionsTab({
  prescriptions,
  selectedPrescription,
  loading,
  onSelect,
}: PrescriptionsTabProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <PrescriptionList
          prescriptions={prescriptions}
          selectedId={selectedPrescription?._id ?? null}
          loading={loading}
          onSelect={onSelect}
        />
      </div>

      <div className="lg:col-span-8">
        <PrescriptionDetails
          prescription={selectedPrescription}
          loading={loading}
        />
      </div>
    </div>
  )
}
