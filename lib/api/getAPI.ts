import { authFetch } from "@/lib/jwtToken/authFetch"
import type { DoctorChamber } from "@/components/dashboard/patient/book-appointment/book-appointment-client"
import type { VisitType } from "@/components/dashboard/patient/book-appointment/visit-details"

export type AppointmentStatus =
  | "confirmed"
  | "checked-in"
  | "in-consultation"
  | "completed"
  | "cancelled"

export type BookingSource = "online" | "walk_in" | "phone_call"

export interface PatientProfile {
  _id: string
  name: string
  phone: string
  age: number | null
  gender: string | null
  patientCode: string
  authUserId: string | null
  accountStatus: "unclaimed" | "active"
  createdAt?: string
}

export interface OnlinePatientProfile {
  _id?: string
  userId: string
  name: string
  phone: string
  age: string
  gender: string
  bloodGroup: string
  height: string
  weight: string
  allergies: string
}

export interface Appointment {
  _id: string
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
  createdAt?: string
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

export async function getDoctor(): Promise<DoctorChamber | null> {
  try {
    const res = await fetch(`${API_URL}/doctor`, { cache: "no-store" })
    if (!res.ok) return null

    const data: DoctorChamber[] = await res.json()
    return data[0] ?? null
  } catch {
    return null
  }
}

export async function getBookedTimesByDate(date: string): Promise<string[]> {
  try {
    const res = await authFetch(
      `${API_URL}/appointments?date=${encodeURIComponent(date)}`,
      { cache: "no-store" }
    )
    if (!res.ok) return []

    const data: Array<{ time: string }> = await res.json()
    return data.map((item) => item.time)
  } catch {
    return []
  }
}

export async function getPatientAppointments(
  patientId: string
): Promise<Appointment[]> {
  try {
    const res = await authFetch(
      `${API_URL}/appointments?patientId=${encodeURIComponent(patientId)}`,
      { cache: "no-store" }
    )
    if (!res.ok) return []

    return res.json()
  } catch {
    return []
  }
}

export async function getAllAppointments(
  date?: string
): Promise<Appointment[]> {
  try {
    const url = date
      ? `${API_URL}/appointments?date=${encodeURIComponent(date)}`
      : `${API_URL}/appointments`
    const res = await authFetch(url, { cache: "no-store" })
    if (!res.ok) return []

    return res.json()
  } catch {
    return []
  }
}

export interface PrescriptionMedicine {
  name: string
  dosage: string
  duration: string
  instructions?: string
}

export interface Prescription {
  _id: string
  appointmentId: string
  patientId: string | null
  patientName: string
  doctorName: string
  date: string
  chiefComplaint?: string
  diagnosis: string
  medicines: PrescriptionMedicine[]
  labTests?: string[]
  advice: string
  followUpDate?: string
  createdAt?: string
}

export async function getPrescriptions(params?: {
  patientId?: string
  appointmentId?: string
}): Promise<Prescription[]> {
  try {
    const searchParams = new URLSearchParams()
    if (params?.patientId) searchParams.set("patientId", params.patientId)
    if (params?.appointmentId) {
      searchParams.set("appointmentId", params.appointmentId)
    }

    const query = searchParams.toString()
    const url = query
      ? `${API_URL}/prescriptions?${query}`
      : `${API_URL}/prescriptions`
    const res = await authFetch(url, { cache: "no-store" })
    if (!res.ok) return []

    return res.json()
  } catch {
    return []
  }
}

export async function getPatientByPhone(
  phone: string
): Promise<PatientProfile | null> {
  const cleanPhone = phone.trim()
  if (!cleanPhone) return null

  try {
    const res = await authFetch(
      `${API_URL}/desk-patients/search?phone=${encodeURIComponent(cleanPhone)}`,
      { cache: "no-store" }
    )
    if (!res.ok) return null

    const data = await res.json()
    return data ?? null
  } catch {
    return null
  }
}

export interface ReceptionistUser {
  _id: string
  name: string
  email: string
  image?: string
  role: string
}

export async function getReceptionists(): Promise<ReceptionistUser[]> {
  try {
    const res = await authFetch(`${API_URL}/receptionists`, { cache: "no-store" })
    if (!res.ok) return []

    return res.json()
  } catch {
    return []
  }
}

export async function getOnlinePatientProfile(
  userId: string
): Promise<OnlinePatientProfile | null> {
  if (!userId) return null

  try {
    const res = await authFetch(
      `${API_URL}/patient-profile?userId=${encodeURIComponent(userId)}`,
      { cache: "no-store" }
    )
    if (!res.ok) return null

    const data = await res.json()
    return data ?? null
  } catch {
    return null
  }
}

export interface DoctorPatientSummary {
  key: string
  name: string
  phone: string
  age: string
  gender: string
  bloodGroup: string
  allergies: string
  patientCode: string
  type: "Online" | "Walk-in"
  appointments: Appointment[]
  prescriptions: Prescription[]
}

export async function getDoctorPatients(): Promise<DoctorPatientSummary[]> {
  try {
    const res = await authFetch(`${API_URL}/doctor/patients`, { cache: "no-store" })
    if (!res.ok) return []

    return res.json()
  } catch {
    return []
  }
}
