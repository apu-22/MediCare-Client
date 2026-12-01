"use client"

import { useState } from "react"

import type { DoctorChamber } from "@/components/dashboard/patient/book-appointment/book-appointment-client"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/toast"
import { updateDoctorChamber } from "@/lib/actions/actionsAPI"
import { cn } from "@/lib/utils"

interface DoctorProfileCardProps {
  doctor: DoctorChamber
  onUpdated: (doctor: DoctorChamber) => void
}

const WEEKDAYS = [
  "saturday",
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
]

export function DoctorProfileCard({
  doctor,
  onUpdated,
}: DoctorProfileCardProps) {
  const [name, setName] = useState(doctor.name)
  const [specialty, setSpecialty] = useState(doctor.specialty)
  const [phone, setPhone] = useState(doctor.phone)
  const [image, setImage] = useState(doctor.image || "")
  const [chamberName, setChamberName] = useState(doctor.chamberName)
  const [chamberAddress, setChamberAddress] = useState(doctor.chamberAddress)
  const [hours, setHours] = useState(doctor.hours)
  const [consultationFee, setConsultationFee] = useState(
    String(doctor.consultationFee)
  )
  const [closedDays, setClosedDays] = useState<string[]>(
    (doctor.closedDays || []).map((d) => d.toLowerCase())
  )

  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const toggleClosedDay = (day: string) => {
    setClosedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    const feeNumber = Number(consultationFee)
    if (!name.trim() || !chamberName.trim() || Number.isNaN(feeNumber) || feeNumber < 0) {
      setError("Please provide valid doctor name, chamber name, and fee.")
      return
    }

    const updates = {
      name: name.trim(),
      specialty: specialty.trim(),
      phone: phone.trim(),
      image: image.trim(),
      chamberName: chamberName.trim(),
      chamberAddress: chamberAddress.trim(),
      hours: hours.trim(),
      consultationFee: feeNumber,
      closedDays,
    }

    setSaving(true)
    try {
      await updateDoctorChamber(doctor._id, updates)
      onUpdated({ ...doctor, ...updates })
      setSuccess("Chamber profile and consultation fee updated.")
      toast.add({
        title: "Settings Saved",
        description: "Chamber profile and consultation fee updated.",
        type: "success",
      })
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to save chamber settings."
      setError(msg)
      toast.add({
        title: "Save Failed",
        description: msg,
        type: "error",
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3.5">
          <Avatar className="size-12 bg-teal-50 after:border-transparent">
            <AvatarImage src={image || ""} alt={name} />
            <AvatarFallback className="bg-teal-50 text-sm font-bold text-teal-700">
              {name.replace(/^Dr\.?\s+/i, "")[0]?.toUpperCase() || "D"}
            </AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-base font-semibold text-slate-900">
              Doctor Profile, Chamber &amp; Fees
            </CardTitle>
            <p className="text-xs text-slate-500">
              Changes appear immediately on patient and desk booking pages.
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-5">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="doc-name" className="text-xs font-semibold">
                Doctor Name *
              </Label>
              <Input
                id="doc-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="doc-specialty" className="text-xs font-semibold">
                Specialty
              </Label>
              <Input
                id="doc-specialty"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="doc-phone" className="text-xs font-semibold">
                Chamber Phone
              </Label>
              <Input
                id="doc-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="doc-fee" className="text-xs font-semibold">
                Consultation Fee (৳) *
              </Label>
              <Input
                id="doc-fee"
                type="number"
                min="0"
                value={consultationFee}
                onChange={(e) => setConsultationFee(e.target.value)}
                className="h-9 border-slate-200 bg-white text-sm font-semibold text-teal-800"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="chamber-name" className="text-xs font-semibold">
                Chamber Name *
              </Label>
              <Input
                id="chamber-name"
                value={chamberName}
                onChange={(e) => setChamberName(e.target.value)}
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="chamber-address"
                className="text-xs font-semibold"
              >
                Chamber Address
              </Label>
              <Input
                id="chamber-address"
                value={chamberAddress}
                onChange={(e) => setChamberAddress(e.target.value)}
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="doc-hours" className="text-xs font-semibold">
                Visiting Hours Label
              </Label>
              <Input
                id="doc-hours"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                placeholder="e.g. Sat–Thu, 9:30 AM – 8:00 PM"
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="doc-image" className="text-xs font-semibold">
                Profile Image URL
              </Label>
              <Input
                id="doc-image"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://..."
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-semibold">Closed Days</Label>
            <div className="flex flex-wrap gap-2">
              {WEEKDAYS.map((day) => {
                const isClosed = closedDays.includes(day)
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleClosedDay(day)}
                    className={cn(
                      "cursor-pointer rounded-full border px-3 py-1 text-xs font-medium capitalize transition-colors",
                      isClosed
                        ? "border-red-300 bg-red-50 text-red-700"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    )}
                  >
                    {day}
                  </button>
                )
              })}
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
              {error}
            </p>
          )}
          {success && (
            <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
              {success}
            </p>
          )}

          <div className="flex justify-end pt-1">
            <Button
              type="submit"
              disabled={saving}
              className="h-9 cursor-pointer rounded-lg bg-teal-700 px-5 text-xs font-semibold text-white hover:bg-teal-800"
            >
              {saving ? "Saving..." : "Save Chamber & Fee"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
