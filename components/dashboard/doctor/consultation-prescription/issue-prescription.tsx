"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"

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
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { postPrescription, updateAppointment } from "@/lib/actions/actionsAPI"
import type { Appointment, PrescriptionMedicine } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface IssuePrescriptionProps {
  patient: Appointment | null
  onPrescriptionIssued: (appointmentId: string) => void
}

const COMMON_LAB_TESTS = [
  "CBC",
  "Lipid Profile",
  "HbA1c",
  "ECG",
  "Serum Creatinine",
  "Chest X-Ray",
  "TSH",
  "Urine R/E",
]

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

export function IssuePrescription({
  patient,
  onPrescriptionIssued,
}: IssuePrescriptionProps) {
  const [chiefComplaint, setChiefComplaint] = useState(patient?.reason || "")
  const [diagnosis, setDiagnosis] = useState("")
  const [medicines, setMedicines] = useState<PrescriptionMedicine[]>([
    { ...EMPTY_MEDICINE },
  ])
  const [labTests, setLabTests] = useState<string[]>([])
  const [customTest, setCustomTest] = useState("")
  const [advice, setAdvice] = useState("")
  const [followUpDate, setFollowUpDate] = useState("")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)

  const handleMedicineChange = (
    index: number,
    field: keyof PrescriptionMedicine,
    value: string
  ) => {
    setMedicines((prev) =>
      prev.map((med, i) => (i === index ? { ...med, [field]: value } : med))
    )
  }

  const handleToggleLabTest = (test: string) => {
    setLabTests((prev) =>
      prev.includes(test) ? prev.filter((t) => t !== test) : [...prev, test]
    )
  }

  const handleAddCustomTest = () => {
    const trimmed = customTest.trim()
    if (!trimmed) return
    if (!labTests.includes(trimmed)) {
      setLabTests((prev) => [...prev, trimmed])
    }
    setCustomTest("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!patient) return

    setError(null)
    setSuccessMsg(null)

    const validMedicines = medicines.filter((m) => m.name.trim() !== "")
    if (!diagnosis.trim() && validMedicines.length === 0) {
      setError("Please enter a clinical diagnosis or at least one medicine.")
      return
    }

    setSaving(true)
    try {
      await postPrescription({
        appointmentId: patient._id,
        patientId: patient.patientId,
        patientName: patient.patientName,
        doctorName: patient.doctorName,
        date: patient.date,
        chiefComplaint: chiefComplaint.trim(),
        diagnosis: diagnosis.trim(),
        medicines: validMedicines,
        labTests,
        advice: advice.trim(),
        followUpDate,
      })

      await updateAppointment(patient._id, { status: "completed" })
      setSuccessMsg(`Prescription saved for ${patient.patientName}.`)
      toast.add({
        title: "Prescription Saved",
        description: `Prescription issued for ${patient.patientName} and visit completed.`,
        type: "success",
      })
      onPrescriptionIssued(patient._id)
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to save prescription."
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

  if (!patient) {
    return (
      <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <CardContent className="py-12 text-center text-sm text-slate-500">
          Select or call a patient into consultation to issue a prescription.
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="border-b border-slate-100 pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-sky-50 text-sm font-bold text-[#005c8a]">
            Rx
          </span>
          <div>
            <CardTitle className="text-base font-semibold text-slate-900">
              Issue Prescription &mdash; {patient.patientName}
            </CardTitle>
            <p className="text-xs text-slate-500">
              {patient.doctorName} &middot; {patient.location}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-5">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Chief Complaint & Diagnosis */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label
                htmlFor="chief-complaint"
                className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase"
              >
                Chief Complaint (C/C)
              </Label>
              <Input
                id="chief-complaint"
                value={chiefComplaint}
                onChange={(e) => setChiefComplaint(e.target.value)}
                placeholder="e.g. Follow-up: blood pressure, mild headache"
                className="border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-[#005c8a] focus-visible:ring-[#005c8a]/20"
              />
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="clinical-diagnosis"
                className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase"
              >
                Clinical Diagnosis (DX)
              </Label>
              <Input
                id="clinical-diagnosis"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                placeholder="e.g. Essential Hypertension"
                className="border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-[#005c8a] focus-visible:ring-[#005c8a]/20"
              />
            </div>
          </div>

          {/* Medicines */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <Label className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                Medicines (Rx)
              </Label>
              <button
                type="button"
                onClick={() =>
                  setMedicines((prev) => [...prev, { ...EMPTY_MEDICINE }])
                }
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#005c8a] hover:underline"
              >
                <Plus className="size-3.5" />
                Add medicine
              </button>
            </div>

            <div className="space-y-2.5">
              {medicines.map((med, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 sm:grid-cols-12"
                >
                  <span className="hidden text-center text-xs font-medium text-slate-400 sm:col-span-1 sm:block">
                    {idx + 1}.
                  </span>
                  <Input
                    value={med.name}
                    onChange={(e) =>
                      handleMedicineChange(idx, "name", e.target.value)
                    }
                    placeholder="Tab. Amlodipine 5mg"
                    className="h-8 border-slate-200 bg-white text-xs sm:col-span-4"
                  />
                  <Input
                    value={med.dosage}
                    onChange={(e) =>
                      handleMedicineChange(idx, "dosage", e.target.value)
                    }
                    placeholder="1+0+1"
                    className="h-8 border-slate-200 bg-white text-center text-xs sm:col-span-2"
                  />
                  <div className="sm:col-span-2">
                    <Select
                      value={med.instructions || "After meal"}
                      onValueChange={(value) =>
                        handleMedicineChange(
                          idx,
                          "instructions",
                          value ?? "After meal"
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
                    placeholder="30 days"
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

          {/* Investigations / Lab Tests */}
          <div className="space-y-2.5">
            <Label className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Investigations / Lab Tests (Optional)
            </Label>

            <div className="flex flex-wrap gap-2">
              {COMMON_LAB_TESTS.map((test) => {
                const selected = labTests.includes(test)
                return (
                  <button
                    key={test}
                    type="button"
                    onClick={() => handleToggleLabTest(test)}
                    className={cn(
                      "cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                      selected
                        ? "border-[#005c8a] bg-[#005c8a] text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    )}
                  >
                    {selected ? `✓ ${test}` : `+ ${test}`}
                  </button>
                )
              })}
              {labTests
                .filter((t) => !COMMON_LAB_TESTS.includes(t))
                .map((custom) => (
                  <button
                    key={custom}
                    type="button"
                    onClick={() => handleToggleLabTest(custom)}
                    className="cursor-pointer rounded-full border border-[#005c8a] bg-[#005c8a] px-3 py-1 text-xs font-medium text-white"
                  >
                    ✓ {custom}
                  </button>
                ))}
            </div>

            <div className="flex max-w-sm gap-2">
              <Input
                value={customTest}
                onChange={(e) => setCustomTest(e.target.value)}
                placeholder="Add custom lab test..."
                className="h-8 border-slate-200 bg-white text-xs"
              />
              <Button
                type="button"
                size="sm"
                onClick={handleAddCustomTest}
                className="h-8 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              >
                Add
              </Button>
            </div>
          </div>

          {/* Advice & Next Follow-up Date */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
            <div className="space-y-1.5 sm:col-span-8">
              <Label
                htmlFor="rx-advice"
                className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase"
              >
                Advice / Lifestyle Instructions
              </Label>
              <Textarea
                id="rx-advice"
                value={advice}
                onChange={(e) => setAdvice(e.target.value)}
                placeholder="Low salt intake, 30 mins brisk walking daily, monitor BP twice weekly..."
                className="min-h-20 border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-[#005c8a] focus-visible:ring-[#005c8a]/20"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-4">
              <Label
                htmlFor="follow-up-date"
                className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase"
              >
                Next Follow-up Date
              </Label>
              <Input
                id="follow-up-date"
                type="date"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
                className="border-slate-200 bg-white text-sm text-slate-900 focus-visible:border-[#005c8a] focus-visible:ring-[#005c8a]/20"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
              {error}
            </p>
          )}
          {successMsg && (
            <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
              {successMsg}
            </p>
          )}

          <div className="flex justify-end pt-1">
            <Button
              type="submit"
              disabled={saving}
              className="h-10 cursor-pointer rounded-lg bg-[#005c8a] px-5 text-sm font-semibold text-white hover:bg-[#004a70]"
            >
              {saving ? "Saving..." : "Save Prescription & Complete"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
