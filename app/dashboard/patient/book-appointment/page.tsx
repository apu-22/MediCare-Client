import {
  BookAppointmentClient,
  type DoctorChamber,
} from "@/components/dashboard/patient/book-appointment/book-appointment-client"

async function getDoctor(): Promise<DoctorChamber | null> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

  try {
    const res = await fetch(`${apiUrl}/doctor`, { cache: "no-store" })
    if (!res.ok) return null

    const data: DoctorChamber[] = await res.json()
    return data[0] ?? null
  } catch {
    return null
  }
}

export default async function BookAppointmentPage() {
  const doctor = await getDoctor()

  if (!doctor) {
    return (
      <div className="flex min-h-[calc(100svh-4rem)] items-center justify-center bg-[#f8fafc] p-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xs">
          <h2 className="text-lg font-semibold text-slate-900">
            Chamber information unavailable
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Could not load doctor details. Please make sure the server is running.
          </p>
        </div>
      </div>
    )
  }

  return <BookAppointmentClient doctor={doctor} />
}
