"use client"

import { useEffect, useState } from "react"
import { AnimatePresence } from "framer-motion"
import { ClipboardList, FlaskConical, HeartPulse } from "lucide-react"

import { HealthProfileTab } from "@/components/dashboard/patient/medical-records/health-profile-tab"
import { LabReportsTab } from "@/components/dashboard/patient/medical-records/lab-reports-tab"
import { PrescriptionsTab } from "@/components/dashboard/patient/medical-records/prescriptions-tab"
import { Badge } from "@/components/ui/badge"
import { FadeIn } from "@/components/ui/motion-primitives"
import {
  getOnlinePatientProfile,
  getPrescriptions,
  type OnlinePatientProfile,
  type Prescription,
} from "@/lib/api/getAPI"
import { useSession } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

type RecordTab = "prescriptions" | "lab-reports" | "health-profile"

export default function MedicalRecordsPage() {
  const { data: session, isPending: isSessionPending } = useSession()
  const patientId = session?.user?.id

  const [activeTab, setActiveTab] = useState<RecordTab>("prescriptions")
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([])
  const [profile, setProfile] = useState<OnlinePatientProfile | null>(null)
  const [selectedPrescription, setSelectedPrescription] =
    useState<Prescription | null>(null)
  const [loadedPatientId, setLoadedPatientId] = useState<string | null>(null)

  useEffect(() => {
    if (!patientId) return

    let active = true
    Promise.all([
      getPrescriptions({ patientId }),
      getOnlinePatientProfile(patientId),
    ]).then(([rxData, profileData]) => {
      if (active) {
        setPrescriptions(rxData)
        setProfile(profileData)
        setSelectedPrescription(rxData[0] ?? null)
        setLoadedPatientId(patientId)
      }
    })

    return () => {
      active = false
    }
  }, [patientId])

  const loading =
    isSessionPending || (Boolean(patientId) && loadedPatientId !== patientId)

  const tabs: Array<{
    key: RecordTab
    label: string
    icon: typeof ClipboardList
    count?: number
  }> = [
    {
      key: "prescriptions",
      label: "Prescriptions",
      icon: ClipboardList,
      count: prescriptions.length,
    },
    {
      key: "lab-reports",
      label: "Lab Reports",
      icon: FlaskConical,
      count: 0,
    },
    {
      key: "health-profile",
      label: "Health Profile",
      icon: HeartPulse,
    },
  ]

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <FadeIn>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Medical Records
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Access your prescriptions, lab test reports, and health history in
            one place.
          </p>
        </FadeIn>

        {/* Section Tabs */}
        <div className="flex flex-wrap items-center gap-6 border-b border-slate-200">
          {tabs.map(({ key, label, icon: Icon, count }) => {
            const active = activeTab === key
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 border-b-2 pb-3 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm",
                  active
                    ? "border-[#005c8a] font-semibold text-[#005c8a]"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                <span>{label}</span>
                {typeof count === "number" && (
                  <Badge
                    className={cn(
                      "rounded-full px-2 py-0 text-[11px] font-semibold",
                      active
                        ? "bg-sky-100 text-[#005c8a] hover:bg-sky-100"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-100"
                    )}
                  >
                    {count}
                  </Badge>
                )}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "prescriptions" && (
            <FadeIn key={loading ? "rx-loading" : "rx-loaded"}>
              <PrescriptionsTab
                prescriptions={prescriptions}
                selectedPrescription={selectedPrescription}
                loading={loading}
                onSelect={setSelectedPrescription}
              />
            </FadeIn>
          )}

          {activeTab === "lab-reports" && (
            <FadeIn key="lab-reports">
              <LabReportsTab />
            </FadeIn>
          )}

          {activeTab === "health-profile" && (
            <FadeIn key={loading ? "hp-loading" : "hp-loaded"}>
              <HealthProfileTab
                profile={profile}
                prescriptions={prescriptions}
                loading={loading}
              />
            </FadeIn>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
