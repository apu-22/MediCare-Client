"use client"

import { useEffect, useState } from "react"
import { Calendar } from "lucide-react"

import { BillingStats } from "@/components/dashboard/receptionist/billing-invoice/billing-stats"
import { BillingTable } from "@/components/dashboard/receptionist/billing-invoice/billing-table"
import { InvoiceReceiptDialog } from "@/components/dashboard/receptionist/billing-invoice/invoice-receipt-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/motion-primitives"
import { toast } from "@/components/ui/toast"
import { updateAppointment } from "@/lib/actions/actionsAPI"
import { getAllAppointments, type Appointment } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

function formatInputDate(isoDate: string) {
  if (!isoDate) return ""
  const [year, month, day] = isoDate.split("-").map(Number)
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

function getTodayIso() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, "0")
  const d = String(now.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

export default function BillingInvoicePage() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [hasLoaded, setHasLoaded] = useState(false)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [refreshTick, setRefreshTick] = useState(0)
  const [selectedIsoDate, setSelectedIsoDate] = useState<string>(() =>
    getTodayIso()
  )
  const [receiptAppt, setReceiptAppt] = useState<Appointment | null>(null)

  useEffect(() => {
    let active = true
    getAllAppointments().then((data) => {
      if (active) {
        setAppointments(data)
        setHasLoaded(true)
      }
    })
    return () => {
      active = false
    }
  }, [refreshTick])

  const formattedFilterDate = formatInputDate(selectedIsoDate)
  const visibleAppointments = formattedFilterDate
    ? appointments.filter((item) => item.date === formattedFilterDate)
    : appointments

  const handleCollectFee = async (id: string) => {
    setUpdatingId(id)
    try {
      await updateAppointment(id, { paymentStatus: "paid" })
      setAppointments((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, paymentStatus: "paid" } : item
        )
      )
      toast.add({
        title: "Fee Collected",
        description: "Invoice marked as Paid.",
        type: "success",
      })
    } catch {
      toast.add({
        title: "Payment Failed",
        description: "Could not update payment status.",
        type: "error",
      })
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <FadeIn>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Billing &amp; Invoice
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track paid and unpaid invoices, collect consultation fees, and print
            patient receipts.
          </p>
        </FadeIn>

        <StaggerContainer className="space-y-6">
          {/* Date Filter Bar */}
          <StaggerItem>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <Calendar className="size-4 text-emerald-700" aria-hidden="true" />
            <span>
              {formattedFilterDate
                ? `Showing billing for ${formattedFilterDate}`
                : "Showing billing for all dates"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              onClick={() => setSelectedIsoDate("")}
              className={cn(
                "h-8 cursor-pointer rounded-lg px-3 text-xs font-semibold",
                !selectedIsoDate
                  ? "bg-emerald-700 text-white hover:bg-emerald-800"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              All Dates
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => setSelectedIsoDate(getTodayIso())}
              className={cn(
                "h-8 cursor-pointer rounded-lg px-3 text-xs font-semibold",
                selectedIsoDate === getTodayIso()
                  ? "bg-emerald-700 text-white hover:bg-emerald-800"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              Today
            </Button>
            <Input
              type="date"
              value={selectedIsoDate}
              onChange={(e) => setSelectedIsoDate(e.target.value)}
              aria-label="Filter billing by date"
              className="h-8 w-auto border-slate-200 bg-white text-xs text-slate-900 focus-visible:border-emerald-700 focus-visible:ring-emerald-700/20"
            />
          </div>
        </div>
          </StaggerItem>

        <StaggerItem>
          <BillingStats
            key={hasLoaded ? "bstats-loaded" : "bstats-loading"}
            appointments={visibleAppointments}
            loading={!hasLoaded}
          />
        </StaggerItem>

        <StaggerItem>
          <BillingTable
            appointments={visibleAppointments}
            loading={!hasLoaded}
            updatingId={updatingId}
            onRefresh={() => setRefreshTick((n) => n + 1)}
            onCollectFee={handleCollectFee}
            onViewReceipt={setReceiptAppt}
          />
        </StaggerItem>
        </StaggerContainer>

        <InvoiceReceiptDialog
          appointment={receiptAppt}
          open={Boolean(receiptAppt)}
          onOpenChange={(open) => !open && setReceiptAppt(null)}
        />
      </div>
    </div>
  )
}
