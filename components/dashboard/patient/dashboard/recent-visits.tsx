import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Appointment } from "@/lib/api/getAPI"

interface RecentVisitsProps {
  appointments: Appointment[]
}

export default function RecentVisits({ appointments }: RecentVisitsProps) {
  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base font-semibold text-slate-900">
          Recent appointments
        </CardTitle>
        <Link
          href="/dashboard/patient/book-appointment"
          className="text-xs font-semibold text-[#005c8a] hover:underline"
        >
          Book new
        </Link>
      </CardHeader>

      <CardContent className="divide-y divide-slate-100">
        {appointments.length === 0 ? (
          <p className="py-2 text-xs text-slate-500">
            No past or cancelled appointments yet.
          </p>
        ) : (
          appointments.slice(0, 5).map((visit) => (
            <div
              key={visit._id}
              className="flex flex-wrap items-start justify-between gap-2 py-3.5 first:pt-1 last:pb-1"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {visit.reason ||
                    (visit.visitType === "follow-up"
                      ? "Follow-up consultation"
                      : "New consultation")}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {visit.doctorName} · {visit.time} ({visit.token})
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant="secondary"
                  className={
                    visit.status === "cancelled"
                      ? "bg-red-50 text-red-700"
                      : "bg-slate-100 text-slate-700"
                  }
                >
                  {visit.status || "completed"}
                </Badge>
                <span className="text-xs font-medium text-slate-500">
                  {visit.date}
                </span>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}
