"use client"

import { Printer } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import type { Appointment } from "@/lib/api/getAPI"

interface InvoiceReceiptDialogProps {
  appointment: Appointment | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function InvoiceReceiptDialog({
  appointment,
  open,
  onOpenChange,
}: InvoiceReceiptDialogProps) {
  if (!appointment) return null

  const isPaid = appointment.paymentStatus === "paid"
  const invoiceNo = `INV-${appointment._id.slice(-6).toUpperCase()}`

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white text-slate-900 sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Payment Receipt</DialogTitle>
          <DialogDescription>
            {appointment.location || "MediCare Chamber"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Invoice No.</p>
              <p className="font-bold text-slate-900">{invoiceNo}</p>
            </div>
            <Badge
              className={
                isPaid
                  ? "rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                  : "rounded-full bg-amber-100 px-3 py-0.5 text-xs font-semibold text-amber-800 hover:bg-amber-100"
              }
            >
              {isPaid ? "PAID" : "UNPAID"}
            </Badge>
          </div>

          <Separator className="bg-slate-200" />

          <div className="space-y-2 text-xs">
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Patient</span>
              <span className="font-semibold text-slate-900">
                {appointment.patientName}
              </span>
            </div>
            {appointment.patientPhone && (
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Phone</span>
                <span className="font-medium text-slate-800">
                  {appointment.patientPhone}
                </span>
              </div>
            )}
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Doctor</span>
              <span className="font-semibold text-slate-900">
                {appointment.doctorName}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Date &amp; Time</span>
              <span className="font-medium text-slate-800">
                {appointment.date} &middot; {appointment.time}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Token</span>
              <span className="font-semibold text-[#005c8a]">
                {appointment.token}
              </span>
            </div>
          </div>

          <Separator className="bg-slate-200" />

          <div className="flex items-center justify-between">
            <span className="font-medium text-slate-700">Consultation Fee</span>
            <span className="text-lg font-bold text-emerald-700">
              ৳{appointment.consultationFee}
            </span>
          </div>
        </div>

        <div className="flex justify-end gap-2 print:hidden">
          <Button
            type="button"
            onClick={() => onOpenChange(false)}
            className="h-9 cursor-pointer rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900"
          >
            Close
          </Button>
          <Button
            type="button"
            onClick={() => window.print()}
            className="h-9 cursor-pointer gap-1.5 rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            <Printer className="size-3.5" aria-hidden="true" />
            <span>Print Receipt</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
