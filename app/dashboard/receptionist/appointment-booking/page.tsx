import { DeskBookingClient } from "@/components/dashboard/receptionist/appointment-booking/desk-booking-client"
import { getDoctor } from "@/lib/api/getAPI"

export default async function ReceptionistAppointmentBookingPage() {
  const doctor = await getDoctor()

  if (!doctor) {
    return (
      <div className="flex min-h-[calc(100svh-4rem)] items-center justify-center bg-[#f8fafc] p-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xs">
          <h2 className="text-lg font-semibold text-slate-900">
            Chamber information unavailable
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Could not load doctor details. Please make sure the server is
            running.
          </p>
        </div>
      </div>
    )
  }

  return <DeskBookingClient doctor={doctor} />
}
