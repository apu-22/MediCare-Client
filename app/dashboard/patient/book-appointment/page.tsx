"use client"

import { useState } from "react"

import { SelectDate } from "@/components/dashboard/patient/book-appointment/select-date"
import {
  SelectTimeSlot,
  type TimeSlot,
} from "@/components/dashboard/patient/book-appointment/select-time-slot"
import { SummaryCard } from "@/components/dashboard/patient/book-appointment/summary-card"
import {
  VisitDetails,
  type VisitType,
} from "@/components/dashboard/patient/book-appointment/visit-details"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"

const DUMMY_DOCTOR = {
  name: "Dr. Sarah Jensen",
  initials: "SJ",
  specialty: "Cardiologist",
  chamber: "Suite 400, Level 4",
  hours: "Mon–Sat, 9:30 AM – 8:00 PM",
  phone: "+1 (555) 019-4400",
  fee: "$120.00",
}

const DUMMY_PATIENT = {
  name: "John Doe",
  initials: "JD",
  id: "#MC-89210",
}

const DUMMY_SLOTS: TimeSlot[] = [
  { id: "m-1", time: "09:30 AM", token: "Token #01", period: "Morning", booked: true },
  { id: "m-2", time: "09:50 AM", token: "Token #02", period: "Morning", booked: true },
  { id: "m-3", time: "10:15 AM", token: "Token #03", period: "Morning", booked: true },
  { id: "m-4", time: "10:40 AM", token: "Token #04", period: "Morning", booked: false },
  { id: "m-5", time: "11:00 AM", token: "Token #05", period: "Morning", booked: false },
  { id: "m-6", time: "11:30 AM", token: "Token #06", period: "Morning", booked: false },
  { id: "e-1", time: "04:00 PM", token: "Token #07", period: "Evening", booked: false },
  { id: "e-2", time: "04:30 PM", token: "Token #08", period: "Evening", booked: false },
  { id: "e-3", time: "05:00 PM", token: "Token #09", period: "Evening", booked: false },
  { id: "e-4", time: "05:30 PM", token: "Token #10", period: "Evening", booked: false },
  { id: "e-5", time: "06:00 PM", token: "Token #11", period: "Evening", booked: false },
  { id: "e-6", time: "06:30 PM", token: "Token #12", period: "Evening", booked: false },
]

// Fixed dummy reference dates matching the initial calendar view
const TODAY = new Date(2025, 9, 23)
const INITIAL_SELECTED_DATE = new Date(2025, 9, 24)

export default function BookAppointmentPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 9, 1))
  const [selectedDate, setSelectedDate] = useState(INITIAL_SELECTED_DATE)
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null)
  const [visitType, setVisitType] = useState<VisitType>("new")
  const [reason, setReason] = useState("")
  const [isConfirmed, setIsConfirmed] = useState(false)

  const formattedDate = selectedDate.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  const handleSelectDate = (date: Date) => {
    setSelectedDate(date)
    setSelectedSlot(null)
    setIsConfirmed(false)
  }

  const handleSelectSlot = (slot: TimeSlot) => {
    setSelectedSlot(slot)
    setIsConfirmed(false)
  }

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Book an appointment
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Choose a date and time, and you will get a token number right away.
          </p>
        </div>

        {/* Doctor Info Banner */}
        <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
          <CardContent className="flex flex-col gap-5 py-1 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5">
              <Avatar className="size-11 bg-[#cfe2ff] after:border-transparent">
                <AvatarFallback className="bg-[#cfe2ff] text-sm font-semibold text-[#005c8a]">
                  {DUMMY_DOCTOR.initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-base font-semibold text-slate-900">
                  {DUMMY_DOCTOR.name}
                </p>
                <p className="text-sm text-slate-500">
                  {DUMMY_DOCTOR.specialty}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-8">
              <div>
                <p className="text-xs text-slate-500">Chamber</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  {DUMMY_DOCTOR.chamber}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Hours</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  {DUMMY_DOCTOR.hours}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Phone</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  {DUMMY_DOCTOR.phone}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main 2-Column Booking Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-8">
            <SelectDate
              currentMonth={currentMonth}
              onMonthChange={setCurrentMonth}
              selectedDate={selectedDate}
              onSelectDate={handleSelectDate}
              today={TODAY}
            />

            <SelectTimeSlot
              slots={DUMMY_SLOTS}
              selectedSlotId={selectedSlot?.id ?? null}
              onSelectSlot={handleSelectSlot}
              formattedDate={formattedDate}
            />

            <VisitDetails
              visitType={visitType}
              onVisitTypeChange={setVisitType}
              reason={reason}
              onReasonChange={setReason}
            />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4">
            <SummaryCard
              patientName={DUMMY_PATIENT.name}
              patientInitials={DUMMY_PATIENT.initials}
              patientId={DUMMY_PATIENT.id}
              doctorName={DUMMY_DOCTOR.name}
              dateLabel={formattedDate}
              timeLabel={selectedSlot?.time ?? null}
              tokenLabel={selectedSlot?.token ?? null}
              location={DUMMY_DOCTOR.chamber}
              consultationFee={DUMMY_DOCTOR.fee}
              isConfirmed={isConfirmed}
              onConfirm={() => setIsConfirmed(true)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
