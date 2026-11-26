import Link from "next/link"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const RECENT_VISITS = [
  {
    id: "visit-1",
    title: "Routine blood pressure follow-up",
    summary: "Dr. Sarah Jensen · BP 124/82, pulse 72 bpm",
    date: "Oct 12, 2026",
  },
  {
    id: "visit-2",
    title: "Knee pain & mobility assessment",
    summary: "Dr. Sarah Jensen · X-ray clear, physiotherapy advised",
    date: "Sep 18, 2026",
  },
]

export default function RecentVisits() {
  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base font-semibold text-slate-900">
          Recent visits
        </CardTitle>
        <Link
          href="/dashboard/patient/medical-history"
          className="text-xs font-semibold text-[#005c8a] hover:underline"
        >
          View history
        </Link>
      </CardHeader>

      <CardContent className="divide-y divide-slate-100">
        {RECENT_VISITS.map((visit) => (
          <div
            key={visit.id}
            className="flex flex-wrap items-start justify-between gap-2 py-3.5 first:pt-1 last:pb-1"
          >
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {visit.title}
              </p>
              <p className="mt-1 text-xs text-slate-500">{visit.summary}</p>
            </div>
            <span className="text-xs font-medium text-slate-500">
              {visit.date}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
