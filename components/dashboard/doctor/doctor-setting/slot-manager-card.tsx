"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"

import type {
  DoctorChamber,
  DoctorSlot,
} from "@/components/dashboard/patient/book-appointment/book-appointment-client"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "@/components/ui/toast"
import { updateDoctorChamber } from "@/lib/actions/actionsAPI"

interface SlotManagerCardProps {
  doctor: DoctorChamber
  onUpdated: (doctor: DoctorChamber) => void
}

export function SlotManagerCard({ doctor, onUpdated }: SlotManagerCardProps) {
  const [slots, setSlots] = useState<DoctorSlot[]>(doctor.slots)
  const [time, setTime] = useState("")
  const [token, setToken] = useState("")
  const [period, setPeriod] = useState<"Morning" | "Evening">("Morning")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleAddSlot = () => {
    setError(null)
    setSuccess(null)
    if (!time.trim()) {
      setError("Please enter a slot time (e.g. 07:00 PM).")
      return
    }

    const nextNumber = String(slots.length + 1).padStart(2, "0")
    const newSlot: DoctorSlot = {
      id: `slot-${Date.now()}`,
      time: time.trim(),
      token: token.trim() || `Token #${nextNumber}`,
      period,
    }

    setSlots((prev) => [...prev, newSlot])
    setTime("")
    setToken("")
  }

  const handleRemoveSlot = (id: string) => {
    setSuccess(null)
    setSlots((prev) => prev.filter((s) => s.id !== id))
  }

  const handleSaveSlots = async () => {
    setError(null)
    setSuccess(null)
    setSaving(true)
    try {
      await updateDoctorChamber(doctor._id, { slots })
      onUpdated({ ...doctor, slots })
      setSuccess("Appointment slots saved successfully.")
      toast.add({
        title: "Slots Saved",
        description: "Appointment time slots have been updated.",
        type: "success",
      })
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to save slots."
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
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base font-semibold text-slate-900">
              Time Slots Management
            </CardTitle>
            <p className="text-xs text-slate-500">
              Add or remove available morning and evening chamber slots.
            </p>
          </div>
          <Badge className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 hover:bg-teal-50">
            {slots.length} Slots
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-5">
        {/* Add New Slot */}
        <div className="grid grid-cols-1 items-end gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-12">
          <div className="space-y-1 sm:col-span-4">
            <Label htmlFor="slot-time" className="text-xs font-medium">
              Time *
            </Label>
            <Input
              id="slot-time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="e.g. 07:00 PM"
              className="h-9 border-slate-200 bg-white text-sm"
            />
          </div>

          <div className="space-y-1 sm:col-span-3">
            <Label htmlFor="slot-token" className="text-xs font-medium">
              Token Label
            </Label>
            <Input
              id="slot-token"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder={`Token #${String(slots.length + 1).padStart(2, "0")}`}
              className="h-9 border-slate-200 bg-white text-sm"
            />
          </div>

          <div className="space-y-1 sm:col-span-3">
            <Label className="text-xs font-medium">Period</Label>
            <Select
              value={period}
              onValueChange={(val) =>
                setPeriod((val as "Morning" | "Evening") ?? "Morning")
              }
            >
              <SelectTrigger className="h-9 w-full border-slate-200 bg-white text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Morning">Morning</SelectItem>
                <SelectItem value="Evening">Evening</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="sm:col-span-2">
            <Button
              type="button"
              onClick={handleAddSlot}
              className="h-9 w-full cursor-pointer gap-1 rounded-lg border border-teal-700 bg-teal-50 text-xs font-semibold text-teal-800 hover:bg-teal-100"
            >
              <Plus className="size-3.5" />
              <span>Add</span>
            </Button>
          </div>
        </div>

        {/* Existing Slots Grouped by Period */}
        {(["Morning", "Evening"] as const).map((group) => {
          const groupSlots = slots.filter((s) => s.period === group)
          return (
            <div key={group} className="space-y-2.5">
              <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                {group} ({groupSlots.length})
              </p>

              {groupSlots.length === 0 ? (
                <p className="text-xs text-slate-400">
                  No {group.toLowerCase()} slots configured.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {groupSlots.map((slot) => (
                    <div
                      key={slot.id}
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {slot.time}
                        </p>
                        <p className="text-xs text-slate-500">{slot.token}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveSlot(slot.id)}
                        aria-label={`Remove ${slot.time}`}
                        className="cursor-pointer rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}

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
            type="button"
            disabled={saving}
            onClick={handleSaveSlots}
            className="h-9 cursor-pointer rounded-lg bg-teal-700 px-5 text-xs font-semibold text-white hover:bg-teal-800"
          >
            {saving ? "Saving..." : "Save Slots"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
