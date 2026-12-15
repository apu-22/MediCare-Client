"use client"

import { useEffect, useState } from "react"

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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/motion-primitives"
import { toast } from "@/components/ui/toast"
import { postAppointment } from "@/lib/actions/actionsAPI"
import {
  getBookedTimesByDate,
  getPatientAppointments,
} from "@/lib/api/getAPI"
import { useSession } from "@/lib/auth-client"

export interface DoctorSlot {
  id: string
  time: string
  token: string
  period: "Morning" | "Evening"
}

export interface DoctorChamber {
  _id: string
  name: string
  specialty: string
  chamberName: string
  chamberAddress: string
  image?: string
  hours: string
  phone: string
  consultationFee: number
  closedDays?: string[]
  slots: DoctorSlot[]
}

function getInitials(name: string) {
  return name
    .replace(/^Dr\.?\s+/i, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

function getFirstOpenDate(start: Date, closedDays: string[] = []) {
  const normalized = closedDays.map((d) => d.toLowerCase())
  const candidate = new Date(
    start.getFullYear(),
    start.getMonth(),
    start.getDate()
  )

  for (let i = 0; i < 7; i++) {
    const dayName = candidate
      .toLocaleDateString("en-US", { weekday: "long" })
      .toLowerCase()
    if (!normalized.includes(dayName)) {
      return candidate
    }
    candidate.setDate(candidate.getDate() + 1)
  }
  return start
}

export function BookAppointmentClient({ doctor }: { doctor: DoctorChamber }) {
  const { data: session } = useSession()

  const [today] = useState(() => new Date())
  const [currentMonth, setCurrentMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  )
  const [selectedDate, setSelectedDate] = useState(() =>
    getFirstOpenDate(today, doctor.closedDays)
  )
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null)
  const [visitType, setVisitType] = useState<VisitType>("new")
  const [reason, setReason] = useState("")
  const [isConfirmed, setIsConfirmed] = useState(false)
  const [bookedTimes, setBookedTimes] = useState<string[]>([])
  const [bookingError, setBookingError] = useState<string | null>(null)

  const patientName = session?.user?.name || "Patient"
  const patientInitials = getInitials(patientName) || "P"
  const patientId = session?.user?.id
    ? `#${session.user.id.slice(-6).toUpperCase()}`
    : "—"

  const formattedDate = selectedDate.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  useEffect(() => {
    let active = true
    getBookedTimesByDate(formattedDate).then((times) => {
      if (active) setBookedTimes(times)
    })
    return () => {
      active = false
    }
  }, [formattedDate])

  useEffect(() => {
    if (!session?.user?.id) return
    let active = true
    getPatientAppointments(session.user.id).then((appointments) => {
      if (!active) return
      const hasPreviousVisit = appointments.some(
        (appt) => appt.status !== "cancelled"
      )
      setVisitType(hasPreviousVisit ? "follow-up" : "new")
    })
    return () => {
      active = false
    }
  }, [session?.user?.id])

  const consultationFee = visitType === "new" ? 500 : 300

  const slots: TimeSlot[] = doctor.slots.map((slot) => ({
    ...slot,
    booked: bookedTimes.includes(slot.time),
  }))

  const handleSelectDate = (date: Date) => {
    if (isConfirmed) setVisitType("follow-up")
    setSelectedDate(date)
    setSelectedSlot(null)
    setIsConfirmed(false)
    setBookingError(null)
  }

  const handleSelectSlot = (slot: TimeSlot) => {
    if (isConfirmed) setVisitType("follow-up")
    setSelectedSlot(slot)
    setIsConfirmed(false)
    setBookingError(null)
  }

  const handleBookAppointment = async () => {
    if (!selectedSlot) return
    setBookingError(null)

    const appointmentData = {
      patientId: session?.user?.id || null,
      patientName,
      doctorId: doctor._id,
      doctorName: doctor.name,
      date: formattedDate,
      time: selectedSlot.time,
      token: selectedSlot.token,
      visitType,
      reason,
      location: `${doctor.chamberName}, ${doctor.chamberAddress}`,
      consultationFee,
    }

    try {
      await postAppointment(appointmentData)
      setBookedTimes((prev) => [...prev, selectedSlot.time])
      setIsConfirmed(true)
      toast.add({
        title: "Appointment Confirmed",
        description: `${selectedSlot.token} booked for ${formattedDate} at ${selectedSlot.time}.`,
        type: "success",
      })
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to book appointment."
      setBookingError(message)
      toast.add({
        title: "Booking Failed",
        description: message,
        type: "error",
      })
      const latestBooked = await getBookedTimesByDate(formattedDate)
      setBookedTimes(latestBooked)
    }
  }

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Page Header */}
        <FadeIn>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Book an appointment
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Choose a date and time, and you will get a token number right away.
          </p>
        </FadeIn>

        {/* Doctor Info Banner */}
        <FadeIn delay={0.05}>
        <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
          <CardContent className="flex flex-col gap-5 py-1 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5">
              <Avatar className="size-11 bg-[#cfe2ff] after:border-transparent">
                <AvatarImage src={doctor?.image || ""} />
                <AvatarFallback className="bg-[#cfe2ff] text-sm font-semibold text-[#005c8a]">
                  {getInitials(doctor.name)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-base font-semibold text-slate-900">
                  {doctor.name}
                </p>
                <p className="text-sm text-slate-500">{doctor.specialty}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-8">
              <div>
                <p className="text-xs text-slate-500">Chamber</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  {doctor.chamberName}
                </p>
                <p className="text-xs text-slate-500">
                  {doctor.chamberAddress}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Hours</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  {doctor.hours}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Phone</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  {doctor.phone}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        </FadeIn>

        {/* Main 2-Column Booking Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column */}
          <StaggerContainer className="space-y-6 lg:col-span-8">
            <StaggerItem>
              <SelectDate
                currentMonth={currentMonth}
                onMonthChange={setCurrentMonth}
                selectedDate={selectedDate}
                onSelectDate={handleSelectDate}
                today={today}
                closedDays={doctor.closedDays}
              />
            </StaggerItem>

            <StaggerItem>
              <SelectTimeSlot
                slots={slots}
                selectedSlotId={selectedSlot?.id ?? null}
                onSelectSlot={handleSelectSlot}
                formattedDate={formattedDate}
              />
            </StaggerItem>

            <StaggerItem>
              <VisitDetails
                visitType={visitType}
                reason={reason}
                onReasonChange={setReason}
              />
            </StaggerItem>
          </StaggerContainer>

          {/* Right Column */}
          <FadeIn delay={0.12} className="space-y-3 lg:col-span-4">
            <SummaryCard
              patientName={patientName}
              patientImageUrl={session?.user?.image || undefined}
              patientInitials={patientInitials}
              patientId={patientId}
              doctorName={doctor.name}
              dateLabel={formattedDate}
              timeLabel={selectedSlot?.time ?? null}
              tokenLabel={selectedSlot?.token ?? null}
              location={`${doctor.chamberName}, ${doctor.chamberAddress}`}
              consultationFee={`৳${consultationFee}`}
              isConfirmed={isConfirmed}
              handleBookAppointment={handleBookAppointment}
            />
            {bookingError && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                {bookingError}
              </p>
            )}
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
