"use client"

import { useState } from "react"
import { Trash2, UserPlus } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/toast"
import { assignReceptionist, removeReceptionist } from "@/lib/actions/actionsAPI"
import type { ReceptionistUser } from "@/lib/api/getAPI"

interface ReceptionistManagerCardProps {
  initialReceptionists: ReceptionistUser[]
}

export function ReceptionistManagerCard({
  initialReceptionists,
}: ReceptionistManagerCardProps) {
  const [receptionists, setReceptionists] =
    useState<ReceptionistUser[]>(initialReceptionists)
  const [email, setEmail] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [removingId, setRemovingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleAssign = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail) {
      setError("Please enter the staff member's registered email.")
      return
    }

    setSubmitting(true)
    try {
      const assigned: ReceptionistUser = await assignReceptionist(cleanEmail)
      setReceptionists((prev) =>
        prev.some((r) => r._id === assigned._id) ? prev : [...prev, assigned]
      )
      setEmail("")
      setSuccess(`${assigned.name} is now assigned as a Receptionist.`)
      toast.add({
        title: "Receptionist Assigned",
        description: `${assigned.name} now has receptionist desk access.`,
        type: "success",
      })
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to assign receptionist."
      setError(msg)
      toast.add({
        title: "Assignment Failed",
        description: msg,
        type: "error",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const handleRemove = async (id: string) => {
    setError(null)
    setSuccess(null)
    setRemovingId(id)
    try {
      await removeReceptionist(id)
      setReceptionists((prev) => prev.filter((r) => r._id !== id))
      setSuccess("Receptionist access removed.")
      toast.add({
        title: "Access Removed",
        description: "Receptionist role has been removed.",
        type: "info",
      })
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to remove receptionist."
      setError(msg)
      toast.add({
        title: "Action Failed",
        description: msg,
        type: "error",
      })
    } finally {
      setRemovingId(null)
    }
  }

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="border-b border-slate-100 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base font-semibold text-slate-900">
              Receptionist Staff Management
            </CardTitle>
            <p className="text-xs text-slate-500">
              Assign receptionist desk access to a registered user by email.
            </p>
          </div>
          <Badge className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-50">
            {receptionists.length} Active
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-5 pt-5">
        <form onSubmit={handleAssign} className="space-y-2">
          <Label htmlFor="staff-email" className="text-xs font-semibold">
            Assign by Registered Email
          </Label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              id="staff-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="staff@example.com"
              className="h-9 flex-1 border-slate-200 bg-white text-sm"
            />
            <Button
              type="submit"
              disabled={submitting}
              className="h-9 cursor-pointer gap-1.5 rounded-lg bg-teal-700 px-4 text-xs font-semibold text-white hover:bg-teal-800"
            >
              <UserPlus className="size-3.5" aria-hidden="true" />
              <span>{submitting ? "Assigning..." : "Add Receptionist"}</span>
            </Button>
          </div>
        </form>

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

        <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
          {receptionists.length === 0 ? (
            <p className="py-8 text-center text-xs text-slate-500">
              No receptionists assigned yet.
            </p>
          ) : (
            receptionists.map((staff) => (
              <div
                key={staff._id}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="size-9 bg-emerald-50 after:border-transparent">
                    <AvatarImage src={staff.image || ""} alt={staff.name} />
                    <AvatarFallback className="bg-emerald-50 text-xs font-bold text-emerald-700">
                      {staff.name?.[0]?.toUpperCase() || "R"}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {staff.name}
                    </p>
                    <p className="text-xs text-slate-500">{staff.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100">
                    Receptionist
                  </Badge>
                  <button
                    type="button"
                    disabled={removingId === staff._id}
                    onClick={() => handleRemove(staff._id)}
                    aria-label={`Remove ${staff.name}`}
                    className="cursor-pointer rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
