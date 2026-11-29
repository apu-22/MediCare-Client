"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export interface TimeSlot {
  id: string
  time: string
  token: string
  period: "Morning" | "Evening"
  booked: boolean
}

interface SelectTimeSlotProps {
  slots: TimeSlot[]
  selectedSlotId: string | null
  onSelectSlot: (slot: TimeSlot) => void
  formattedDate: string
}

const PERIODS: Array<"Morning" | "Evening"> = ["Morning", "Evening"]

export function SelectTimeSlot({
  slots,
  selectedSlotId,
  onSelectSlot,
  formattedDate,
}: SelectTimeSlotProps) {
  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-semibold text-slate-900">
          Select a time
        </CardTitle>
        <span className="text-xs text-slate-500">{formattedDate}</span>
      </CardHeader>

      <CardContent className="space-y-5">
        {PERIODS.map((period) => {
          const periodSlots = slots.filter((slot) => slot.period === period)

          return (
            <div key={period} className="space-y-2.5">
              <p className="text-xs font-medium text-slate-700">{period}</p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {periodSlots.map((slot) => {
                  const isSelected = selectedSlotId === slot.id

                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={slot.booked}
                      onClick={() => onSelectSlot(slot)}
                      className={cn(
                        "flex flex-col items-center justify-center rounded-lg border px-3 py-2.5 text-center transition-colors",
                        slot.booked &&
                          "cursor-not-allowed border-transparent bg-slate-100/90 text-slate-400",
                        !slot.booked &&
                          !isSelected &&
                          "border-slate-200 bg-white hover:border-[#005c8a]/60 hover:bg-sky-50/40",
                        isSelected &&
                          "border-[#005c8a] bg-sky-50/70 ring-1 ring-[#005c8a]"
                      )}
                    >
                      <span
                        className={cn(
                          "text-sm font-semibold",
                          slot.booked
                            ? "text-slate-400"
                            : isSelected
                              ? "text-[#005c8a]"
                              : "text-slate-900"
                        )}
                      >
                        {slot.time}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 text-xs",
                          slot.booked
                            ? "text-slate-400"
                            : isSelected
                              ? "text-[#005c8a]"
                              : "text-slate-500"
                        )}
                      >
                        {slot.booked ? "Booked" : slot.token}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
