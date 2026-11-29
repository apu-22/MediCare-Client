"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const FULL_WEEKDAYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
]

interface SelectDateProps {
  currentMonth: Date
  onMonthChange: (month: Date) => void
  selectedDate: Date
  onSelectDate: (date: Date) => void
  today: Date
  closedDays?: string[]
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function SelectDate({
  currentMonth,
  onMonthChange,
  selectedDate,
  onSelectDate,
  today,
  closedDays = [],
}: SelectDateProps) {
  const normalizedClosedDays = closedDays.map((d) => d.toLowerCase())
  const closedText =
    closedDays.length > 0
      ? `${closedDays
          .map((d) => d.charAt(0).toUpperCase() + d.slice(1).toLowerCase() + "s")
          .join(", ")} are closed.`
      : null
  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()

  const firstDayOfMonth = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const monthLabel = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  })

  const cells: (Date | null)[] = [
    ...Array.from({ length: firstDayOfMonth }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1)),
  ]

  const handlePrevMonth = () => {
    onMonthChange(new Date(year, month - 1, 1))
  }

  const handleNextMonth = () => {
    onMonthChange(new Date(year, month + 1, 1))
  }

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-semibold text-slate-900">
          Select a date
        </CardTitle>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={handlePrevMonth}
            aria-label="Previous month"
            className="text-slate-600 hover:text-slate-900"
          >
            <ChevronLeft className="size-4" />
          </Button>
          <span className="min-w-28 text-center text-sm font-medium text-slate-900">
            {monthLabel}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={handleNextMonth}
            aria-label="Next month"
            className="text-slate-600 hover:text-slate-900"
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-7 gap-y-2 text-center">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              className="py-1 text-xs font-medium text-slate-500"
            >
              {day}
            </div>
          ))}

          {cells.map((date, idx) => {
            if (!date) {
              return <div key={`empty-${idx}`} />
            }

            const dayName = FULL_WEEKDAYS[date.getDay()]
            const isClosedDay = normalizedClosedDays.includes(dayName)
            const isPast =
              date <
              new Date(today.getFullYear(), today.getMonth(), today.getDate())
            const isDisabled = isClosedDay || isPast
            const isSelected = isSameDay(date, selectedDate)
            const isToday = isSameDay(date, today)

            return (
              <div key={date.toISOString()} className="flex justify-center">
                <button
                  type="button"
                  disabled={isDisabled}
                  onClick={() => onSelectDate(date)}
                  className={cn(
                    "flex h-9 w-12 items-center justify-center rounded-lg text-sm transition-colors",
                    isDisabled && "cursor-not-allowed text-slate-300",
                    !isDisabled &&
                      !isSelected &&
                      "font-medium text-slate-900 hover:bg-slate-100",
                    isToday &&
                      !isSelected &&
                      "border border-[#005c8a] font-semibold text-[#005c8a]",
                    isSelected &&
                      "bg-[#005c8a] font-semibold text-white hover:bg-[#004a70]"
                  )}
                >
                  {date.getDate()}
                </button>
              </div>
            )
          })}
        </div>

        {closedText && (
          <p className="mt-4 text-xs text-slate-500">{closedText}</p>
        )}
      </CardContent>
    </Card>
  )
}
