"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

export type VisitType = "new" | "follow-up"

interface VisitDetailsProps {
  visitType: VisitType
  reason: string
  onReasonChange: (reason: string) => void
}

const VISIT_OPTIONS: Array<{
  value: VisitType
  title: string
  description: string
  feeLabel: string
}> = [
  {
    value: "new",
    title: "New visit",
    description: "First time booking · ৳500",
    feeLabel: "৳500",
  },
  {
    value: "follow-up",
    title: "Follow-up",
    description: "Returning patient · ৳300",
    feeLabel: "৳300",
  },
]

export function VisitDetails({
  visitType,
  reason,
  onReasonChange,
}: VisitDetailsProps) {
  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-slate-900">
          Visit details
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {VISIT_OPTIONS.map((option) => {
            const isSelected = visitType === option.value

            return (
              <div
                key={option.value}
                className={cn(
                  "flex flex-col items-start rounded-lg border px-4 py-3 text-left transition-colors",
                  isSelected
                    ? "border-[#005c8a] bg-sky-50/60 ring-1 ring-[#005c8a]/30"
                    : "border-slate-200 bg-slate-50/60 opacity-60"
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900">
                    {option.title}
                  </span>
                  <span className="text-xs font-semibold text-[#005c8a]">
                    {option.feeLabel}
                  </span>
                </div>
                <span className="mt-0.5 text-xs text-slate-500">
                  {option.description}
                </span>
              </div>
            )
          })}
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="visit-reason"
            className="text-xs font-semibold text-slate-900"
          >
            Reason for visit
          </Label>
          <Textarea
            id="visit-reason"
            value={reason}
            onChange={(e) => onReasonChange(e.target.value)}
            placeholder="Briefly describe your symptoms or what you would like to discuss"
            className="min-h-24 rounded-lg border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-[#005c8a] focus-visible:ring-[#005c8a]/20"
          />
        </div>
      </CardContent>
    </Card>
  )
}
