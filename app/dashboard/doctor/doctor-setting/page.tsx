import { DoctorSettingsClient } from "@/components/dashboard/doctor/doctor-setting/doctor-settings-client"
import { getDoctor } from "@/lib/api/getAPI"
import { getServerReceptionists } from "@/lib/api/serverAPI"

export default async function DoctorSettingPage() {
  const [doctor, receptionists] = await Promise.all([
    getDoctor(),
    getServerReceptionists(),
  ])

  if (!doctor) {
    return (
      <div className="flex min-h-[calc(100svh-4rem)] items-center justify-center bg-[#f8fafc] p-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xs">
          <h2 className="text-lg font-semibold text-slate-900">
            Chamber settings unavailable
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Could not load doctor details. Please make sure the server is
            running.
          </p>
        </div>
      </div>
    )
  }

  return (
    <DoctorSettingsClient
      initialDoctor={doctor}
      initialReceptionists={receptionists}
    />
  )
}
