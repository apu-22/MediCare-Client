"use client"

import { CheckCircle2, Phone, Search, UserPlus } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { VisitType } from "@/components/dashboard/patient/book-appointment/visit-details"
import type { BookingSource, PatientProfile } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface PatientLookupFormProps {
  phone: string
  onPhoneChange: (phone: string) => void
  onLookupPhone: () => void
  isSearching: boolean
  hasSearched: boolean
  foundPatient: PatientProfile | null
  name: string
  onNameChange: (name: string) => void
  age: string
  onAgeChange: (age: string) => void
  gender: string
  onGenderChange: (gender: string) => void
  source: BookingSource
  onSourceChange: (source: BookingSource) => void
  visitType: VisitType
  onVisitTypeChange: (type: VisitType) => void
  reason: string
  onReasonChange: (reason: string) => void
  checkInNow: boolean
  onCheckInNowChange: (checked: boolean) => void
  paymentStatus: "paid" | "unpaid"
  onPaymentStatusChange: (status: "paid" | "unpaid") => void
}

export function PatientLookupForm({
  phone,
  onPhoneChange,
  onLookupPhone,
  isSearching,
  hasSearched,
  foundPatient,
  name,
  onNameChange,
  age,
  onAgeChange,
  gender,
  onGenderChange,
  source,
  onSourceChange,
  visitType,
  onVisitTypeChange,
  reason,
  onReasonChange,
  checkInNow,
  onCheckInNowChange,
  paymentStatus,
  onPaymentStatusChange,
}: PatientLookupFormProps) {
  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold text-slate-900">
          1. Patient Lookup &amp; Desk Details
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        {/* Step 1: Mandatory Phone Search */}
        <div className="space-y-2">
          <Label
            htmlFor="desk-phone"
            className="text-xs font-semibold text-slate-800"
          >
            Patient Mobile Number
          </Label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Phone
                className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <Input
                id="desk-phone"
                type="tel"
                inputMode="numeric"
                maxLength={11}
                value={phone}
                onChange={(e) => onPhoneChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    onLookupPhone()
                  }
                }}
                placeholder="e.g. 01711000000"
                className="h-9 border-slate-200 bg-white pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-emerald-700 focus-visible:ring-emerald-700/20"
              />
            </div>

            <Button
              type="button"
              disabled={phone.length !== 11 || isSearching}
              onClick={onLookupPhone}
              className="h-9 cursor-pointer gap-1.5 rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Search className="size-3.5" aria-hidden="true" />
              <span>{isSearching ? "Checking..." : "Find Patient"}</span>
            </Button>
          </div>
          {phone.length > 0 && phone.length < 11 && (
            <p className="text-[11px] font-medium text-amber-600">
              Mobile number must be 11 digits ({phone.length}/11)
            </p>
          )}
        </div>

        {/* Returning Patient Card */}
        {foundPatient && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
            <div className="flex items-center gap-3">
              <CheckCircle2
                className="size-5 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-slate-900">
                    {foundPatient.name}
                  </p>
                  <Badge className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 hover:bg-emerald-100">
                    Returning Patient
                  </Badge>
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  ID: #{foundPatient.patientCode}
                  {foundPatient.age ? ` · ${foundPatient.age}y` : ""}
                  {foundPatient.gender ? ` · ${foundPatient.gender}` : ""}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Quick Registration Fields for New Patient */}
        {hasSearched && !foundPatient && (
          <div className="space-y-3 rounded-xl border border-sky-200 bg-sky-50/50 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#005c8a]">
              <UserPlus className="size-4" aria-hidden="true" />
              <span>New Patient &mdash; Quick Registration</span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              <div className="space-y-1 sm:col-span-6">
                <Label htmlFor="quick-name" className="text-xs font-medium">
                  Full Name *
                </Label>
                <Input
                  id="quick-name"
                  value={name}
                  onChange={(e) => onNameChange(e.target.value)}
                  placeholder="Patient full name"
                  className="h-9 border-slate-200 bg-white text-sm"
                />
              </div>

              <div className="space-y-1 sm:col-span-3">
                <Label htmlFor="quick-age" className="text-xs font-medium">
                  Age
                </Label>
                <Input
                  id="quick-age"
                  type="number"
                  min="0"
                  max="120"
                  value={age}
                  onChange={(e) => onAgeChange(e.target.value)}
                  placeholder="Years"
                  className="h-9 border-slate-200 bg-white text-sm"
                />
              </div>

              <div className="space-y-1 sm:col-span-3">
                <Label className="text-xs font-medium">Gender</Label>
                <Select
                  value={gender}
                  onValueChange={(val) => onGenderChange(val ?? "Male")}
                >
                  <SelectTrigger className="h-9 w-full border-slate-200 bg-white text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )}

        {/* Desk Appointment Details */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-slate-800">
              Booking Type
            </Label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: "walk_in" as const, label: "Walk-in" },
                { value: "phone_call" as const, label: "Phone Call" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onSourceChange(opt.value)
                    onCheckInNowChange(opt.value === "walk_in")
                  }}
                  className={cn(
                    "cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors",
                    source === opt.value
                      ? "border-emerald-700 bg-emerald-50 text-emerald-800"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-slate-800">
              Visit Type
            </Label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: "new" as const, label: "New visit" },
                { value: "follow-up" as const, label: "Follow-up" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onVisitTypeChange(opt.value)}
                  className={cn(
                    "cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors",
                    visitType === opt.value
                      ? "border-[#005c8a] bg-sky-50 text-[#005c8a]"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="desk-reason"
            className="text-xs font-semibold text-slate-800"
          >
            Chief Complaint / Reason (Optional)
          </Label>
          <Textarea
            id="desk-reason"
            value={reason}
            onChange={(e) => onReasonChange(e.target.value)}
            placeholder="e.g. Fever, routine follow-up..."
            className="min-h-16 border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-emerald-700 focus-visible:ring-emerald-700/20"
          />
        </div>

        {/* Desk Status & Payment Options */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3">
          <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-800">
            <Checkbox
              checked={checkInNow}
              onCheckedChange={(checked) =>
                onCheckInNowChange(Boolean(checked))
              }
            />
            <span>Patient is at desk (Check-in immediately)</span>
          </label>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Payment:</span>
            {(["unpaid", "paid"] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => onPaymentStatusChange(status)}
                className={cn(
                  "cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors",
                  paymentStatus === status
                    ? status === "paid"
                      ? "border-emerald-600 bg-emerald-100 text-emerald-800"
                      : "border-amber-400 bg-amber-100 text-amber-800"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                )}
              >
                {status === "paid" ? "Paid (Cash)" : "Unpaid"}
              </button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
