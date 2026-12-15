import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const PRESCRIPTIONS = [
  {
    id: "rx-1",
    medicines: "Amlodipine 5mg, Metoprolol 25mg",
    status: "Active" as const,
    doctor: "Dr. Sarah Jensen",
    date: "Oct 12, 2026",
  },
  {
    id: "rx-2",
    medicines: "Naproxen 500mg, Omeprazole 20mg",
    status: "Completed" as const,
    doctor: "Dr. Sarah Jensen",
    date: "Sep 18, 2026",
  },
]

export default function Prescriptions() {
  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base font-semibold text-slate-900">
          Prescriptions
        </CardTitle>
        <Link
          href="/dashboard/patient/medical-records"
          className="text-xs font-semibold text-[#005c8a] hover:underline"
        >
          View all
        </Link>
      </CardHeader>

      <CardContent className="divide-y divide-slate-100">
        {PRESCRIPTIONS.map((rx) => (
          <div
            key={rx.id}
            className="flex flex-wrap items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold text-slate-900">
                  {rx.medicines}
                </p>
                <Badge
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                    rx.status === "Active"
                      ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-100"
                      : "bg-[#edf1ff] text-slate-600 hover:bg-[#edf1ff]"
                  )}
                >
                  {rx.status}
                </Badge>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {rx.doctor} &middot; {rx.date}
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 cursor-pointer rounded-lg border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900"
            >
              View
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
