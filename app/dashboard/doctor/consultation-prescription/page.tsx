"use client"

import { useEffect, useState } from "react"

import { InConsultation } from "@/components/dashboard/doctor/consultation-prescription/in-consultation"
import { InQueue } from "@/components/dashboard/doctor/consultation-prescription/in-queue"
import { IssuePrescription } from "@/components/dashboard/doctor/consultation-prescription/issue-prescription"
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/motion-primitives"
import { toast } from "@/components/ui/toast"
import { updateAppointment } from "@/lib/actions/actionsAPI"
import { getAllAppointments, type Appointment } from "@/lib/api/getAPI"

export default function ConsultationPrescriptionPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [hasLoaded, setHasLoaded] = useState(false)
  const [updatingId, setUpdatingId] = useState<string | null>(null)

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
  }, [])

  const inConsultationPatient =
    appointments.find((item) => item.status === "in-consultation") ?? null

  const queuePatients = appointments.filter(
    (item) => item.status === "checked-in"
  )

  const handleCallIntoConsultation = async (appointment: Appointment) => {
    setUpdatingId(appointment._id)
    try {
      await updateAppointment(appointment._id, { status: "in-consultation" })
      setAppointments((prev) =>
        prev.map((item) =>
          item._id === appointment._id
            ? { ...item, status: "in-consultation" }
            : item
        )
      )
      toast.add({
        title: "Consultation Started",
        description: `${appointment.patientName} (${appointment.token}) is now in consultation.`,
        type: "info",
      })
    } catch (error) {
      console.error("Failed to start consultation:", error)
      toast.add({
        title: "Action Failed",
        description: "Could not start consultation.",
        type: "error",
      })
    } finally {
      setUpdatingId(null)
    }
  }

  const handlePrescriptionIssued = (appointmentId: string) => {
    setAppointments((prev) =>
      prev.map((item) =>
        item._id === appointmentId ? { ...item, status: "completed" } : item
      )
    )
  }

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <StaggerContainer className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: In-Queue */}
          <StaggerItem className="lg:col-span-4">
            <InQueue
              key={hasLoaded ? "queue-loaded" : "queue-loading"}
              queue={queuePatients}
              hasActiveConsultation={Boolean(inConsultationPatient)}
              loading={!hasLoaded}
              updatingId={updatingId}
              onStartConsult={handleCallIntoConsultation}
            />
          </StaggerItem>

          {/* Right Column: In-Consultation + Issue Prescription */}
          <div className="space-y-6 lg:col-span-8">
            <StaggerItem>
              <InConsultation
                key={hasLoaded ? "consult-loaded" : "consult-loading"}
                patient={inConsultationPatient}
                nextInQueue={queuePatients[0] ?? null}
                loading={!hasLoaded}
                updatingId={updatingId}
                onCallNext={handleCallIntoConsultation}
              />
            </StaggerItem>

            <StaggerItem>
              <IssuePrescription
                key={inConsultationPatient?._id || "no-patient"}
                patient={inConsultationPatient}
                onPrescriptionIssued={handlePrescriptionIssued}
              />
            </StaggerItem>
          </div>
        </StaggerContainer>
      </div>
    </div>
  )
}
