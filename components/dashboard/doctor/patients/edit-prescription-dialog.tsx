"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"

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
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { updatePrescription } from "@/lib/actions/actionsAPI"
import type { Prescription, PrescriptionMedicine } from "@/lib/api/getAPI"

interface EditPrescriptionDialogProps {
  prescription: Prescription | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onUpdated: (updated: Prescription) => void
}

const INSTRUCTION_OPTIONS = [
  "After meal",
  "Before meal",
  "With meal",
  "After meal (SOS)",
]

const EMPTY_MEDICINE: PrescriptionMedicine = {
  name: "",
  dosage: "",
  duration: "",
  instructions: "After meal",
}

export function EditPrescriptionDialog({
  prescription,
  open,
  onOpenChange,
  onUpdated,
}: EditPrescriptionDialogProps) {
  const [chiefComplaint, setChiefComplaint] = useState(
    prescription?.chiefComplaint || ""
  )
  const [diagnosis, setDiagnosis] = useState(prescription?.diagnosis || "")
  const [medicines, setMedicines] = useState<PrescriptionMedicine[]>(
    prescription?.medicines?.length
      ? prescription.medicines
      : [{ ...EMPTY_MEDICINE }]
  )
  const [labTestsText, setLabTestsText] = useState(
    (prescription?.labTests || []).join(", ")
  )
  const [advice, setAdvice] = useState(prescription?.advice || "")
  const [followUpDate, setFollowUpDate] = useState(
    prescription?.followUpDate || ""
  )
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!prescription) return null

  const handleMedicineChange = (
    index: number,
    field: keyof PrescriptionMedicine,
    value: string
  ) => {
    setMedicines((prev) =>
      prev.map((med, i) => (i === index ? { ...med, [field]: value } : med))
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const validMedicines = medicines.filter((m) => m.name.trim() !== "")
    const labTests = labTestsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)

    if (!diagnosis.trim() && validMedicines.length === 0) {
      setError("Please enter a diagnosis or at least one medicine.")
      return
    }

    setSaving(true)
    try {
      const updated = await updatePrescription(prescription._id, {
        chiefComplaint: chiefComplaint.trim(),
        diagnosis: diagnosis.trim(),
        medicines: validMedicines,
        labTests,
        advice: advice.trim(),
        followUpDate,
      })

      onUpdated(updated)
      onOpenChange(false)
      toast.add({
        title: "Prescription Updated",
        description: `Updated prescription for ${prescription.patientName}.`,
        type: "success",
      })
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to update prescription."
      setError(msg)
      toast.add({
        title: "Update Failed",
        description: msg,
        type: "error",
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto bg-white text-slate-900 sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit Prescription</DialogTitle>
          <DialogDescription>
            {prescription.patientName} &middot; {prescription.date}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="edit-cc" className="text-xs font-semibold">
                Chief Complaint (C/C)
              </Label>
              <Input
                id="edit-cc"
                value={chiefComplaint}
                onChange={(e) => setChiefComplaint(e.target.value)}
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-dx" className="text-xs font-semibold">
                Clinical Diagnosis (DX)
              </Label>
              <Input
                id="edit-dx"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs font-semibold">Medicines (Rx)</Label>
              <button
                type="button"
                onClick={() =>
                  setMedicines((prev) => [...prev, { ...EMPTY_MEDICINE }])
                }
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-teal-700 hover:underline"
              >
                <Plus className="size-3.5" />
                Add medicine
              </button>
            </div>

            <div className="space-y-2">
              {medicines.map((med, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/60 p-2.5 sm:grid-cols-12"
                >
                  <Input
                    value={med.name}
                    onChange={(e) =>
                      handleMedicineChange(idx, "name", e.target.value)
                    }
                    placeholder="Medicine name"
                    className="h-8 border-slate-200 bg-white text-xs sm:col-span-4"
                  />
                  <Input
                    value={med.dosage}
                    onChange={(e) =>
                      handleMedicineChange(idx, "dosage", e.target.value)
                    }
                    placeholder="1+0+1"
                    className="h-8 border-slate-200 bg-white text-xs sm:col-span-2"
                  />
                  <div className="sm:col-span-3">
                    <Select
                      value={med.instructions || "After meal"}
                      onValueChange={(val) =>
                        handleMedicineChange(
                          idx,
                          "instructions",
                          val ?? "After meal"
                        )
                      }
                    >
                      <SelectTrigger className="h-8 w-full border-slate-200 bg-white text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {INSTRUCTION_OPTIONS.map((opt) => (
                          <SelectItem key={opt} value={opt}>
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Input
                    value={med.duration}
                    onChange={(e) =>
                      handleMedicineChange(idx, "duration", e.target.value)
                    }
                    placeholder="7 days"
                    className="h-8 border-slate-200 bg-white text-xs sm:col-span-2"
                  />
                  <div className="flex justify-end sm:col-span-1">
                    {medicines.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setMedicines((prev) =>
                            prev.filter((_, i) => i !== idx)
                          )
                        }
                        aria-label="Remove medicine"
                        className="cursor-pointer rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="edit-labs" className="text-xs font-semibold">
                Lab Tests (comma separated)
              </Label>
              <Input
                id="edit-labs"
                value={labTestsText}
                onChange={(e) => setLabTestsText(e.target.value)}
                placeholder="CBC, ECG"
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-followup" className="text-xs font-semibold">
                Follow-up Date
              </Label>
              <Input
                id="edit-followup"
                type="date"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
                className="h-9 border-slate-200 bg-white text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="edit-advice" className="text-xs font-semibold">
              Advice &amp; Instructions
            </Label>
            <Textarea
              id="edit-advice"
              value={advice}
              onChange={(e) => setAdvice(e.target.value)}
              className="min-h-20 border-slate-200 bg-white text-sm"
            />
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
              className="h-9 cursor-pointer rounded-lg bg-teal-700 px-4 text-xs font-semibold text-white hover:bg-teal-800"
            >
              {saving ? "Saving..." : "Save Prescription"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
