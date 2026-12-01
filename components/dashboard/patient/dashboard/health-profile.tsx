import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { OnlinePatientProfile } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface HealthProfileProps {
  profile: OnlinePatientProfile | null
  loading: boolean
}

function calculateBMI(heightStr?: string, weightStr?: string): string {
  if (!heightStr || !weightStr) return "—"

  const weightMatch = weightStr.match(/[\d.]+/)
  const weightKg = weightMatch ? parseFloat(weightMatch[0]) : NaN
  if (!weightKg || weightKg <= 0) return "—"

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

  if (!heightMeters || heightMeters <= 0) return "—"
  const bmi = weightKg / (heightMeters * heightMeters)
  return bmi.toFixed(1)
}

export default function HealthProfile({
  profile,
  loading,
}: HealthProfileProps) {
  const hasHealthInfo = Boolean(
    profile &&
      (profile.bloodGroup ||
        profile.height ||
        profile.weight ||
        profile.age ||
        profile.allergies)
  )

  const allergiesList = profile?.allergies
    ? profile.allergies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    : []

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base font-semibold text-slate-900">
          Health profile
        </CardTitle>
        <Link
          href="/dashboard/patient/profile&setting"
          className="text-xs font-semibold text-[#005c8a] hover:underline"
        >
          {hasHealthInfo ? "Edit" : "Set up"}
        </Link>
      </CardHeader>

      <CardContent className="space-y-4">
        {loading ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-x-4 gap-y-3.5">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-1.5">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-4 w-12" />
                </div>
              ))}
            </div>
            <div className="space-y-2 border-t border-slate-100 pt-3">
              <Skeleton className="h-3 w-14" />
              <div className="flex gap-2">
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>
            </div>
          </div>
        ) : !hasHealthInfo ? (
          <div className="space-y-3 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 p-4 text-center">
            <p className="text-xs leading-relaxed text-slate-600">
              Your health information is not set yet. Please go to your profile
              page and add your health details.
            </p>
            <Link
              href="/dashboard/patient/profile&setting"
              className={cn(
                buttonVariants({ size: "sm" }),
                "h-8 rounded-lg bg-[#005c8a] px-3.5 text-xs font-semibold text-white hover:bg-[#004a70]"
              )}
            >
              Go to Profile
            </Link>
          </div>
        ) : (
          <>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3.5 text-sm">
              <div>
                <dt className="text-xs text-slate-500">Blood group</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {profile?.bloodGroup || "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">BMI</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {calculateBMI(profile?.height, profile?.weight)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Height</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {profile?.height || "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Weight</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {profile?.weight || "—"}
                </dd>
              </div>
            </dl>

            <div className="border-t border-slate-100 pt-3">
              <p className="text-xs text-slate-500">Allergies</p>
              {allergiesList.length === 0 ? (
                <p className="mt-1 text-xs font-medium text-slate-400">
                  None noted
                </p>
              ) : (
                <div className="mt-2 flex flex-wrap gap-2">
                  {allergiesList.map((allergy, index) => (
                    <Badge
                      key={allergy}
                      className={
                        index === 0
                          ? "rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-semibold text-red-700 hover:bg-red-50"
                          : "rounded-full bg-[#edf1ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#005c8a] hover:bg-[#edf1ff]"
                      }
                    >
                      {allergy}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
