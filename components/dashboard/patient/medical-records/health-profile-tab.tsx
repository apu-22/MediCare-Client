import { Activity, AlertCircle, ClipboardCheck, ShieldAlert, User } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { OnlinePatientProfile, Prescription } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface HealthProfileTabProps {
  profile: OnlinePatientProfile | null
  prescriptions: Prescription[]
  loading: boolean
}

function getBMIInfo(heightStr?: string, weightStr?: string) {
  if (!heightStr || !weightStr) return { value: "—", label: null }

  const weightMatch = weightStr.match(/[\d.]+/)
  const weightKg = weightMatch ? parseFloat(weightMatch[0]) : NaN
  if (!weightKg || weightKg <= 0) return { value: "—", label: null }

  let heightMeters = NaN
  const feetInchesMatch = heightStr.match(/(\d+)\s*['’ft]+\s*(\d+)?/i)

  if (feetInchesMatch) {
    const feet = parseInt(feetInchesMatch[1], 10)
    const inches = feetInchesMatch[2] ? parseInt(feetInchesMatch[2], 10) : 0
    heightMeters = (feet * 12 + inches) * 0.0254
  } else {
    const numMatch = heightStr.match(/[\d.]+/)
    const val = numMatch ? parseFloat(numMatch[0]) : NaN
    if (val > 0) {
      heightMeters = val > 3 ? val / 100 : val
    }
  }

  if (!heightMeters || heightMeters <= 0) return { value: "—", label: null }
  const bmi = weightKg / (heightMeters * heightMeters)
  const label =
    bmi < 18.5
      ? "Underweight"
      : bmi < 25
        ? "Normal"
        : bmi < 30
          ? "Overweight"
          : "Obese"

  return { value: bmi.toFixed(1), label }
}

export function HealthProfileTab({
  profile,
  prescriptions,
  loading,
}: HealthProfileTabProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card
            key={i}
            className="rounded-2xl border border-slate-200/80 bg-white shadow-xs"
          >
            <CardContent className="space-y-3 p-5">
              <Skeleton className="h-5 w-40" />
              <div className="grid grid-cols-2 gap-3">
                <Skeleton className="h-16 w-full rounded-xl" />
                <Skeleton className="h-16 w-full rounded-xl" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  const bmi = getBMIInfo(profile?.height, profile?.weight)
  const allergiesList = profile?.allergies
    ? profile.allergies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    : []

  const diagnoses = prescriptions
    .filter((rx) => rx.diagnosis?.trim())
    .slice(0, 4)

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Top Left: Basic Vitals & Biometrics */}
      <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Activity className="size-4 text-[#005c8a]" aria-hidden="true" />
            <CardTitle className="text-base font-semibold text-slate-900">
              Basic Vitals &amp; Biometrics
            </CardTitle>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
              <p className="text-xs text-slate-500">Blood Group</p>
              <p className="mt-1 text-base font-bold text-[#005c8a]">
                {profile?.bloodGroup || "—"}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
              <p className="text-xs text-slate-500">Height</p>
              <p className="mt-1 text-base font-bold text-slate-900">
                {profile?.height || "—"}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
              <p className="text-xs text-slate-500">Weight</p>
              <p className="mt-1 text-base font-bold text-slate-900">
                {profile?.weight || "—"}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
              <p className="text-xs text-slate-500">BMI</p>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-base font-bold text-slate-900">
                  {bmi.value}
                </span>
                {bmi.label && (
                  <Badge
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                      bmi.label === "Normal"
                        ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-100"
                        : "bg-amber-100 text-amber-800 hover:bg-amber-100"
                    )}
                  >
                    {bmi.label}
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            {profile?.age || profile?.gender
              ? `Age: ${profile?.age ? `${profile.age} yrs` : "—"} · Gender: ${profile?.gender || "—"}`
              : "Update your biometrics from Profile & Settings."}
          </p>
        </CardContent>
      </Card>

      {/* Top Right: Allergies */}
      <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="size-4 text-amber-600" aria-hidden="true" />
            <CardTitle className="text-base font-semibold text-slate-900">
              Allergies
            </CardTitle>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {allergiesList.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-200 py-6 text-center text-xs text-slate-500">
              No allergies recorded.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {allergiesList.map((allergy) => (
                <Badge
                  key={allergy}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {allergy}
                </Badge>
              ))}
            </div>
          )}

          <p className="flex items-center gap-1.5 text-xs text-slate-500">
            <AlertCircle className="size-3.5 text-slate-400" />
            <span>Alert shown to doctor during consultation</span>
          </p>
        </CardContent>
      </Card>

      {/* Bottom Left: Recorded Diagnoses */}
      <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <ClipboardCheck
              className="size-4 text-[#005c8a]"
              aria-hidden="true"
            />
            <CardTitle className="text-base font-semibold text-slate-900">
              Recorded Diagnoses
            </CardTitle>
          </div>
        </CardHeader>

        <CardContent>
          {diagnoses.length === 0 ? (
            <p className="text-xs text-slate-500">
              No clinical diagnoses recorded from consultations yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {diagnoses.map((rx) => (
                <div
                  key={rx._id}
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {rx.diagnosis}
                    </p>
                    <p className="text-xs text-slate-500">
                      {rx.doctorName} &middot; {rx.date}
                    </p>
                  </div>
                  <Badge className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100">
                    Recorded
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Bottom Right: Contact & Personal Summary */}
      <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <User className="size-4 text-[#005c8a]" aria-hidden="true" />
            <CardTitle className="text-base font-semibold text-slate-900">
              Personal &amp; Contact Summary
            </CardTitle>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
            <p className="text-xs font-semibold text-slate-700">
              Phone Number
            </p>
            <p className="mt-0.5 text-sm text-slate-600">
              {profile?.phone || "Not recorded"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
            <p className="text-xs font-semibold text-slate-700">
              Profile Updates
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              To update any personal or health details, visit{" "}
              <strong className="text-slate-700">Profile &amp; Settings</strong>{" "}
              from the sidebar.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
