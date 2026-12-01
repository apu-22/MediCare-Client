"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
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
import { upsertPatientProfile } from "@/lib/actions/actionsAPI"
import type { OnlinePatientProfile } from "@/lib/api/getAPI"

interface EditProfileDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  userId: string
  defaultName: string
  profile: OnlinePatientProfile | null
  onSaved: (profile: OnlinePatientProfile) => void
}

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]

export function EditProfileDialog({
  open,
  onOpenChange,
  userId,
  defaultName,
  profile,
  onSaved,
}: EditProfileDialogProps) {
  const [name, setName] = useState(profile?.name || defaultName)
  const [phone, setPhone] = useState(profile?.phone || "")
  const [age, setAge] = useState(profile?.age || "")
  const [gender, setGender] = useState(profile?.gender || "Male")
  const [bloodGroup, setBloodGroup] = useState(profile?.bloodGroup || "O+")
  const [height, setHeight] = useState(profile?.height || "")
  const [weight, setWeight] = useState(profile?.weight || "")
  const [allergies, setAllergies] = useState(profile?.allergies || "")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!name.trim()) {
      setError("Full name is required.")
      return
    }

    setSaving(true)
    try {
      const saved = await upsertPatientProfile({
        userId,
        name: name.trim(),
        phone: phone.trim(),
        age: age.trim(),
        gender,
        bloodGroup,
        height: height.trim(),
        weight: weight.trim(),
        allergies: allergies.trim(),
      })
      onSaved(saved)
      onOpenChange(false)
      toast.add({
        title: "Profile Updated",
        description: "Your personal and health details have been saved.",
        type: "success",
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save profile.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto bg-white text-slate-900 sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
          <DialogDescription>
            Update your personal and basic health details.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="edit-name" className="text-xs font-semibold">
                Full Name *
              </Label>
              <Input
                id="edit-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-phone" className="text-xs font-semibold">
                Phone Number
              </Label>
              <Input
                id="edit-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 01711-000000"
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-age" className="text-xs font-semibold">
                Age
              </Label>
              <Input
                id="edit-age"
                type="number"
                min="0"
                max="120"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="e.g. 26"
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Gender</Label>
              <Select
                value={gender}
                onValueChange={(val) => setGender(val ?? "Male")}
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

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Blood Group</Label>
              <Select
                value={bloodGroup}
                onValueChange={(val) => setBloodGroup(val ?? "O+")}
              >
                <SelectTrigger className="h-9 w-full border-slate-200 bg-white text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {BLOOD_GROUPS.map((bg) => (
                    <SelectItem key={bg} value={bg}>
                      {bg}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-height" className="text-xs font-semibold">
                Height
              </Label>
              <Input
                id="edit-height"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="e.g. 5'8&quot; or 172 cm"
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-weight" className="text-xs font-semibold">
                Weight
              </Label>
              <Input
                id="edit-weight"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="e.g. 68 kg"
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-allergies" className="text-xs font-semibold">
                Allergies
              </Label>
              <Input
                id="edit-allergies"
                value={allergies}
                onChange={(e) => setAllergies(e.target.value)}
                placeholder="e.g. Penicillin or None"
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              onClick={() => onOpenChange(false)}
              className="h-9 cursor-pointer rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={saving}
              className="h-9 cursor-pointer rounded-lg bg-[#005c8a] px-4 text-xs font-semibold text-white hover:bg-[#004a70]"
            >
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
