"use client"

import { useState } from "react"
import { AnimatePresence } from "framer-motion"
import { Clock, UserCog, Users } from "lucide-react"

import { DoctorProfileCard } from "@/components/dashboard/doctor/doctor-setting/doctor-profile-card"
import { ReceptionistManagerCard } from "@/components/dashboard/doctor/doctor-setting/receptionist-manager-card"
import { SlotManagerCard } from "@/components/dashboard/doctor/doctor-setting/slot-manager-card"
import type { DoctorChamber } from "@/components/dashboard/patient/book-appointment/book-appointment-client"
import { FadeIn } from "@/components/ui/motion-primitives"
import type { ReceptionistUser } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface DoctorSettingsClientProps {
  initialDoctor: DoctorChamber
  initialReceptionists: ReceptionistUser[]
}

type SettingsTab = "profile" | "slots" | "receptionists"

const TABS: Array<{
  key: SettingsTab
  label: string
  icon: typeof UserCog
}> = [
  { key: "profile", label: "Profile & Fees", icon: UserCog },
  { key: "slots", label: "Time Slots", icon: Clock },
  { key: "receptionists", label: "Receptionists", icon: Users },
]

export function DoctorSettingsClient({
  initialDoctor,
  initialReceptionists,
}: DoctorSettingsClientProps) {
  const [doctor, setDoctor] = useState<DoctorChamber>(initialDoctor)
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile")

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <FadeIn>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Chamber Settings
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage your doctor profile, consultation fee, appointment slots, and
            receptionist staff.
          </p>
        </FadeIn>

        {/* Section Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {TABS.map(({ key, label, icon: Icon }) => {
            const active = activeTab === key
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                  active
                    ? "bg-teal-700 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                <span>{label}</span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "profile" && (
            <FadeIn key="profile">
              <DoctorProfileCard doctor={doctor} onUpdated={setDoctor} />
            </FadeIn>
          )}

          {activeTab === "slots" && (
            <FadeIn key="slots">
              <SlotManagerCard doctor={doctor} onUpdated={setDoctor} />
            </FadeIn>
          )}

          {activeTab === "receptionists" && (
            <FadeIn key="receptionists">
              <ReceptionistManagerCard
                initialReceptionists={initialReceptionists}
              />
            </FadeIn>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
