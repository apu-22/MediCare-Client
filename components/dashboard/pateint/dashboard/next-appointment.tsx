import { Ticket } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const NEXT_APPOINTMENT = {
  doctorName: "Dr. Sarah Jensen",
  initials: "SJ",
  specialty: "Senior Consultant Physician",
  status: "Confirmed",
  date: "Fri, Nov 28, 2026",
  time: "5:30 – 6:00 PM",
  location: "Suite 400, Opposite Osmani Medical",
  token: "#08",
  queueNote: "Two patients are ahead of you, about 20 min wait.",
}

export default function NextAppointment() {
  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base font-semibold text-slate-900">
          Next appointment
        </CardTitle>
        <Badge className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100">
          {NEXT_APPOINTMENT.status}
        </Badge>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="flex items-center gap-3.5 border-b border-slate-100 pb-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sm font-bold text-[#005c8a]">
            {NEXT_APPOINTMENT.initials}
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {NEXT_APPOINTMENT.doctorName}
            </p>
            <p className="text-xs text-slate-500">
              {NEXT_APPOINTMENT.specialty}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-slate-500">Date</dt>
            <dd className="mt-0.5 font-semibold text-slate-900">
              {NEXT_APPOINTMENT.date}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Time</dt>
            <dd className="mt-0.5 font-semibold text-slate-900">
              {NEXT_APPOINTMENT.time}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Location</dt>
            <dd className="mt-0.5 font-semibold text-slate-900">
              {NEXT_APPOINTMENT.location}
            </dd>
          </div>
        </dl>

        <div className="flex items-center gap-2.5 rounded-xl bg-[#edf1ff] px-3.5 py-2.5 text-xs text-slate-700 sm:text-sm">
          <Ticket
            className="size-4 shrink-0 text-[#005c8a]"
            aria-hidden="true"
          />
          <p>
            Your token is{" "}
            <strong className="font-bold text-slate-900">
              {NEXT_APPOINTMENT.token}
            </strong>
            . {NEXT_APPOINTMENT.queueNote}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              className="h-9 cursor-pointer rounded-lg bg-[#005c8a] px-4 text-xs font-semibold text-white hover:bg-[#004a70]"
            >
              View token pass
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-9 cursor-pointer rounded-lg border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900"
            >
              Reschedule
            </Button>
          </div>

          <button
            type="button"
            className="cursor-pointer text-xs font-semibold text-red-600 transition-colors hover:text-red-700"
          >
            Cancel
          </button>
        </div>
      </CardContent>
    </Card>
  )
}
