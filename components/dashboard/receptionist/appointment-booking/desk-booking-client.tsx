"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

import type { DoctorChamber } from "@/components/dashboard/patient/book-appointment/book-appointment-client"
import { SelectDate } from "@/components/dashboard/patient/book-appointment/select-date"
import {
  SelectTimeSlot,
  type TimeSlot,
} from "@/components/dashboard/patient/book-appointment/select-time-slot"
import type { VisitType } from "@/components/dashboard/patient/book-appointment/visit-details"
import { DeskBookingSummary } from "@/components/dashboard/receptionist/appointment-booking/desk-booking-summary"
import { PatientLookupForm } from "@/components/dashboard/receptionist/appointment-booking/patient-lookup-form"
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/motion-primitives"
import { toast } from "@/components/ui/toast"
import { postAppointment, postPatient } from "@/lib/actions/actionsAPI"
import {
  getBookedTimesByDate,
  getPatientByPhone,
  type BookingSource,
  type PatientProfile,
} from "@/lib/api/getAPI"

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

export function DeskBookingClient({ doctor }: { doctor: DoctorChamber }) {

  const router = useRouter()

  const [today] = useState(() => new Date())
  const [currentMonth, setCurrentMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  )
  const [selectedDate, setSelectedDate] = useState(() =>
    getFirstOpenDate(today, doctor.closedDays)
  )
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null)
  const [bookedTimes, setBookedTimes] = useState<string[]>([])

  // Patient lookup & quick registration state
  const [phone, setPhone] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [foundPatient, setFoundPatient] = useState<PatientProfile | null>(null)
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [gender, setGender] = useState("Male")

  // Desk options
  const [source, setSource] = useState<BookingSource>("walk_in")
  const [visitType, setVisitType] = useState<VisitType>("new")
  const [reason, setReason] = useState("")
  const [checkInNow, setCheckInNow] = useState(true)
  const [paymentStatus, setPaymentStatus] = useState<"paid" | "unpaid">(
    "unpaid"
  )

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [bookedResult, setBookedResult] = useState<{
    token: string
    patientCode: string
    patientName: string
  } | null>(null)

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

  const slots: TimeSlot[] = doctor.slots.map((slot) => ({
    ...slot,
    booked: bookedTimes.includes(slot.time),
  }))

  const isValidPhone = /^\d{11}$/.test(phone)

  const handlePhoneChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, "").slice(0, 11)
    setPhone(digitsOnly)
    setHasSearched(false)
    setFoundPatient(null)
    setError(null)
  }

  const handleLookupPhone = async () => {
    if (!isValidPhone) {
      toast.add({
        title: "Invalid Mobile Number",
        description: "Mobile number must be exactly 11 digits.",
        type: "error",
      })
      return
    }
    setIsSearching(true)
    setError(null)
    try {
      const patient = await getPatientByPhone(phone)
      setFoundPatient(patient)
      setHasSearched(true)
      if (patient) {
        setName(patient.name)
      }
    } finally {
      setIsSearching(false)
    }
  }

  const effectiveName = foundPatient ? foundPatient.name : name.trim()
  const canSubmit = Boolean(
    isValidPhone && hasSearched && effectiveName && selectedSlot
  )

  const handleConfirmBooking = async () => {
    if (!canSubmit || !selectedSlot) return
    setSubmitting(true)
    setError(null)

    try {
      const patientProfile =
        foundPatient ||
        (await postPatient({
          name: effectiveName,
          phone: phone.trim(),
          age,
          gender,
        }))

      const res = await postAppointment({
        patientId: patientProfile.authUserId || null,
        patientProfileId: patientProfile._id,
        patientName: patientProfile.name,
        patientPhone: patientProfile.phone,
        doctorId: doctor._id,
        doctorName: doctor.name,
        date: formattedDate,
        time: selectedSlot.time,
        token: selectedSlot.token,
        visitType,
        reason: reason.trim(),
        location: `${doctor.chamberName}, ${doctor.chamberAddress}`,
        consultationFee: doctor.consultationFee,
        source,
        status: checkInNow ? "checked-in" : "confirmed",
        paymentStatus,
      })

      setBookedTimes((prev) => [...prev, selectedSlot.time])
      setBookedResult({
        token: selectedSlot.token,
        patientCode: patientProfile.patientCode,
        patientName: patientProfile.name,
      })

      if (res) {
        router.refresh()
        toast.add({
          title: "Serial Generated",
          description: `${selectedSlot.token} assigned to ${patientProfile.name}.`,
          type: "success",
        })
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to book appointment."
      setError(msg)
      toast.add({
        title: "Booking Failed",
        description: msg,
        type: "error",
      })
      const latestBooked = await getBookedTimesByDate(formattedDate)
      setBookedTimes(latestBooked)
    } finally {
      setSubmitting(false)
    }
  }

  const handleReset = () => {
    setPhone("")
    setHasSearched(false)
    setFoundPatient(null)
    setName("")
    setAge("")
    setGender("Male")
    setReason("")
    setSelectedSlot(null)
    setBookedResult(null)
    setError(null)
  }

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <FadeIn>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Desk Appointment Booking
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Search by patient phone number to book a walk-in or phone-call
            appointment.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <StaggerContainer className="space-y-6 lg:col-span-8">
            <StaggerItem>
              <PatientLookupForm
                phone={phone}
                onPhoneChange={handlePhoneChange}
                onLookupPhone={handleLookupPhone}
                isSearching={isSearching}
                hasSearched={hasSearched}
                foundPatient={foundPatient}
                name={name}
                onNameChange={setName}
                age={age}
                onAgeChange={setAge}
                gender={gender}
                onGenderChange={setGender}
                source={source}
                onSourceChange={setSource}
                visitType={visitType}
                onVisitTypeChange={setVisitType}
                reason={reason}
                onReasonChange={setReason}
                checkInNow={checkInNow}
                onCheckInNowChange={setCheckInNow}
                paymentStatus={paymentStatus}
                onPaymentStatusChange={setPaymentStatus}
              />
            </StaggerItem>

            <StaggerItem>
              <SelectDate
                currentMonth={currentMonth}
                onMonthChange={setCurrentMonth}
                selectedDate={selectedDate}
                onSelectDate={(date) => {
                  setSelectedDate(date)
                  setSelectedSlot(null)
                }}
                today={today}
                closedDays={doctor.closedDays}
              />
            </StaggerItem>

            <StaggerItem>
              <SelectTimeSlot
                slots={slots}
                selectedSlotId={selectedSlot?.id ?? null}
                onSelectSlot={setSelectedSlot}
                formattedDate={formattedDate}
              />
            </StaggerItem>
          </StaggerContainer>

          <FadeIn delay={0.1} className="lg:col-span-4">
            <DeskBookingSummary
              patientName={effectiveName}
              patientPhone={phone}
              patientCode={foundPatient?.patientCode ?? null}
              doctorName={doctor.name}
              dateLabel={formattedDate}
              timeLabel={selectedSlot?.time ?? null}
              tokenLabel={selectedSlot?.token ?? null}
              source={source}
              checkInNow={checkInNow}
              paymentStatus={paymentStatus}
              consultationFee={doctor.consultationFee}
              canSubmit={canSubmit}
              submitting={submitting}
              error={error}
              bookedResult={bookedResult}
              onSubmit={handleConfirmBooking}
              onReset={handleReset}
            />
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
