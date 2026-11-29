import type { DoctorChamber } from "@/components/dashboard/patient/book-appointment/book-appointment-client"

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
    const res = await fetch(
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
