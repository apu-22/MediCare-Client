import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const HEALTH_PROFILE = {
  bloodGroup: "A+",
  bmi: "22.8",
  height: "180 cm",
  weight: "74 kg",
  allergies: ["Penicillin", "Dust mites"],
}

export default function HealthProfile() {
  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base font-semibold text-slate-900">
          Health profile
        </CardTitle>
        <Link
          href="/dashboard/patient/settings"
          className="text-xs font-semibold text-[#005c8a] hover:underline"
        >
          Edit
        </Link>
      </CardHeader>

      <CardContent className="space-y-4">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3.5 text-sm">
          <div>
            <dt className="text-xs text-slate-500">Blood group</dt>
            <dd className="mt-0.5 font-semibold text-slate-900">
              {HEALTH_PROFILE.bloodGroup}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">BMI</dt>
            <dd className="mt-0.5 font-semibold text-slate-900">
              {HEALTH_PROFILE.bmi}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Height</dt>
            <dd className="mt-0.5 font-semibold text-slate-900">
              {HEALTH_PROFILE.height}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Weight</dt>
            <dd className="mt-0.5 font-semibold text-slate-900">
              {HEALTH_PROFILE.weight}
            </dd>
          </div>
        </dl>

        <div className="border-t border-slate-100 pt-3">
          <p className="text-xs text-slate-500">Allergies</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {HEALTH_PROFILE.allergies.map((allergy, index) => (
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
        </div>
      </CardContent>
    </Card>
  )
}
