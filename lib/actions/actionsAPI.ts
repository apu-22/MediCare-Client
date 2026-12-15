import { authFetch } from "@/lib/jwtToken/authFetch"
import type {
  DoctorChamber,
  DoctorSlot,
} from "@/components/dashboard/patient/book-appointment/book-appointment-client"
import type { VisitType } from "@/components/dashboard/patient/book-appointment/visit-details"
import type { AppointmentStatus, BookingSource } from "@/lib/api/getAPI"

export interface CreateAppointmentPayload {
  patientId: string | null
  patientProfileId?: string
  patientName: string
  patientPhone?: string
  doctorId: string
  doctorName: string
  date: string
  time: string
  token: string
  visitType: VisitType
  reason: string
  location: string
  consultationFee: number
  source?: BookingSource
  status?: AppointmentStatus
  paymentStatus?: "paid" | "unpaid"
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

export async function postAppointment(payload: CreateAppointmentPayload) {
  const res = await authFetch(`${API_URL}/appointment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const errData = await res.json().catch(() => null)
    throw new Error(
      errData?.message || `Failed to book appointment (${res.status})`
    )
  }

  return res.json()
}

export async function updateAppointment(
  appointmentId: string,
  updates: {
    status?: AppointmentStatus
    paymentStatus?: "paid" | "unpaid"
  }
) {
  const res = await authFetch(`${API_URL}/appointment/${appointmentId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  })

  if (!res.ok) {
    const errData = await res.json().catch(() => null)
    throw new Error(
      errData?.message || `Failed to update appointment (${res.status})`
    )
  }

  return res.json()
}

export async function updateAppointmentStatus(
  appointmentId: string,
  status: AppointmentStatus
) {
  return updateAppointment(appointmentId, { status })
}

export interface CreatePrescriptionPayload {
  appointmentId: string
  patientId: string | null
  patientName: string
  doctorName: string
  date: string
  chiefComplaint?: string
  diagnosis: string
  medicines: Array<{
    name: string
    dosage: string
    duration: string
    instructions?: string
  }>
  labTests?: string[]
  advice: string
  followUpDate?: string
}

export async function postPrescription(payload: CreatePrescriptionPayload) {
  const res = await authFetch(`${API_URL}/prescriptions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const errData = await res.json().catch(() => null)
    throw new Error(
      errData?.message || `Failed to save prescription (${res.status})`
    )
  }

  return res.json()
}

export interface CreatePatientPayload {
  name: string
  phone: string
  age?: string
  gender?: string
}

export async function postPatient(payload: CreatePatientPayload) {
  const res = await authFetch(`${API_URL}/desk-patients`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const errData = await res.json().catch(() => null)
    throw new Error(
      errData?.message || `Failed to register patient (${res.status})`
    )
  }

  return res.json()
}

export async function updateDoctorChamber(
  doctorId: string,
  updates: Partial<{
    name: DoctorChamber["name"]
    specialty: DoctorChamber["specialty"]
    chamberName: DoctorChamber["chamberName"]
    chamberAddress: DoctorChamber["chamberAddress"]
    hours: DoctorChamber["hours"]
    phone: DoctorChamber["phone"]
    image: DoctorChamber["image"]
    consultationFee: DoctorChamber["consultationFee"]
    closedDays: DoctorChamber["closedDays"]
    slots: DoctorSlot[]
  }>
) {
  const res = await authFetch(`${API_URL}/doctor/${doctorId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  })

  if (!res.ok) {
    const errData = await res.json().catch(() => null)
    throw new Error(
      errData?.message || `Failed to update chamber settings (${res.status})`
    )
  }

  return res.json()
}

export async function assignReceptionist(email: string) {
  const res = await authFetch(`${API_URL}/receptionists/assign`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  })

  if (!res.ok) {
    const errData = await res.json().catch(() => null)
    throw new Error(
      errData?.message || `Failed to assign receptionist (${res.status})`
    )
  }

  return res.json()
}

export async function removeReceptionist(userId: string) {
  const res = await authFetch(`${API_URL}/receptionists/${userId}/remove`, {
    method: "PATCH",
  })

  if (!res.ok) {
    const errData = await res.json().catch(() => null)
    throw new Error(
      errData?.message || `Failed to remove receptionist (${res.status})`
    )
  }

  return res.json()
}

export async function upsertPatientProfile(payload: {
  userId: string
  name: string
  phone: string
  age: string
  gender: string
  bloodGroup: string
  height: string
  weight: string
  allergies: string
}) {
  const res = await authFetch(`${API_URL}/patient-profile`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const errData = await res.json().catch(() => null)
    throw new Error(
      errData?.message || `Failed to save profile (${res.status})`
    )
  }

  return res.json()
}

export async function updatePrescription(
  prescriptionId: string,
  updates: {
    chiefComplaint?: string
    diagnosis: string
    medicines: Array<{
      name: string
      dosage: string
      duration: string
      instructions?: string
    }>
    labTests?: string[]
    advice: string
    followUpDate?: string
  }
) {
  const res = await authFetch(`${API_URL}/prescriptions/${prescriptionId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  })

  if (!res.ok) {
    const errData = await res.json().catch(() => null)
    throw new Error(
      errData?.message || `Failed to update prescription (${res.status})`
    )
  }

  return res.json()
}
