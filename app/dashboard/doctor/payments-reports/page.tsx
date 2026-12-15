"use client"

import { Calendar, Download, Printer } from "lucide-react"
import { useEffect, useState } from "react"

import MonthlyRevenueChart from "@/components/dashboard/doctor/payments-reports/monthly-revenue-chart"
import PaymentLedgerTable from "@/components/dashboard/doctor/payments-reports/payment-ledger-table"
import PaymentStatsCards from "@/components/dashboard/doctor/payments-reports/payment-stats-cards"
import RevenueBreakdown from "@/components/dashboard/doctor/payments-reports/revenue-breakdown"
import { InvoiceReceiptDialog } from "@/components/dashboard/receptionist/billing-invoice/invoice-receipt-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  FadeIn,
  ScrollReveal,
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

function getCurrentYearMonth() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
}

function formatMonthLabel(yearMonth: string) {
  if (!/^\d{4}-\d{2}$/.test(yearMonth)) return yearMonth
  const [y, m] = yearMonth.split("-").map(Number)
  return new Date(y, m - 1, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  })
}

function getMonthOptions(appointments: Appointment[]) {
  const keys = new Set<string>()
  const now = new Date()

  // Include 12 months back through 2 months ahead
  for (let offset = -12; offset <= 2; offset++) {
    const d = new Date(now.getFullYear(), now.getMonth() + offset, 1)
    keys.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`)
  }

  // Also include any months present in appointments
  for (const appt of appointments) {
    const d = new Date(appt.date)
    if (!Number.isNaN(d.getTime())) {
      keys.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`)
    }
  }

  return Array.from(keys)
    .sort((a, b) => b.localeCompare(a))
    .map((key) => ({ value: key, label: formatMonthLabel(key) }))
}

function escapeCsvCell(value: string | number | undefined) {
  const str = String(value ?? "")
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export default function DoctorPaymentsReportsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [hasLoaded, setHasLoaded] = useState(false)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [refreshTick, setRefreshTick] = useState(0)
  const [selectedIsoDate, setSelectedIsoDate] = useState<string>("")
  const [selectedMonth, setSelectedMonth] = useState<string>(() =>
    getCurrentYearMonth()
  )
  const [filterMode, setFilterMode] = useState<"all" | "month" | "date">("month")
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

  const monthOptions = getMonthOptions(appointments)
  const formattedFilterDate = formatInputDate(selectedIsoDate)
  const visibleAppointments =
    filterMode === "month"
      ? appointments.filter((item) => {
          const d = new Date(item.date)
          const [targetYear, targetMonth] = selectedMonth.split("-").map(Number)
          return (
            !Number.isNaN(d.getTime()) &&
            d.getFullYear() === targetYear &&
            d.getMonth() + 1 === targetMonth
          )
        })
      : filterMode === "date" && formattedFilterDate
        ? appointments.filter((item) => item.date === formattedFilterDate)
        : appointments

  const handleMarkPaid = async (id: string) => {
    setUpdatingId(id)
    try {
      await updateAppointment(id, { paymentStatus: "paid" })
      setAppointments((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, paymentStatus: "paid" } : item
        )
      )
      toast.add({
        title: "Payment Recorded",
        description: "Consultation fee marked as Paid.",
        type: "success",
      })
    } catch {
      toast.add({
        title: "Update Failed",
        description: "Could not update payment status.",
        type: "error",
      })
    } finally {
      setUpdatingId(null)
    }
  }

  const handleExportCsv = () => {
    const active = visibleAppointments.filter((a) => a.status !== "cancelled")
    if (active.length === 0) {
      toast.add({
        title: "Nothing to Export",
        description: "No payment records available for the selected date.",
        type: "error",
      })
      return
    }

    const headers = [
      "Invoice",
      "Token",
      "Patient Name",
      "Phone",
      "Visit Type",
      "Channel",
      "Date",
      "Time",
      "Fee (BDT)",
      "Payment Status",
    ]
    const rows = active.map((a) => [
      `INV-${a._id.slice(-6).toUpperCase()}`,
      a.token,
      a.patientName,
      a.patientPhone || "",
      a.visitType || "Consultation",
      a.source || "online",
      a.date,
      a.time,
      a.consultationFee || 0,
      a.paymentStatus === "paid" ? "Paid" : "Unpaid",
    ])

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCsvCell).join(","))
      .join("\n")

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    const fileSuffix =
      filterMode === "month"
        ? "this-month"
        : selectedIsoDate || "all-dates"
    link.download = `chamber-payments-${fileSuffix}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header & Export Actions */}
        <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Chamber Financial Overview
            </p>
            <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Payments &amp; Reports
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 print:hidden">
            <Button
              type="button"
              variant="outline"
              onClick={handleExportCsv}
              className="h-10 cursor-pointer gap-1.5 rounded-lg border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
            >
              <Download className="size-4 text-teal-700" aria-hidden="true" />
              <span>Export CSV</span>
            </Button>

            <Button
              type="button"
              onClick={() => window.print()}
              className="h-10 cursor-pointer gap-1.5 rounded-lg bg-teal-700 px-4 text-sm font-semibold text-white shadow-xs hover:bg-teal-800"
            >
              <Printer className="size-4" aria-hidden="true" />
              <span>Print Report</span>
            </Button>
          </div>
        </FadeIn>

        <StaggerContainer className="space-y-8 sm:space-y-10">
          {/* Date Filter Bar */}
          <StaggerItem>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs print:hidden">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <Calendar className="size-4 text-teal-700" aria-hidden="true" />
            <span>
              {filterMode === "month"
                ? `Showing payments for ${formatMonthLabel(selectedMonth)}`
                : filterMode === "date" && formattedFilterDate
                  ? `Showing payments for ${formattedFilterDate}`
                  : "Showing payments for all dates"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              onClick={() => {
                setFilterMode("all")
                setSelectedIsoDate("")
              }}
              className={cn(
                "h-8 cursor-pointer rounded-lg px-3 text-xs font-semibold",
                filterMode === "all"
                  ? "bg-teal-700 text-white hover:bg-teal-800"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              All Dates
            </Button>
            <select
              value={selectedMonth}
              onChange={(e) => {
                setSelectedMonth(e.target.value)
                setSelectedIsoDate("")
                setFilterMode("month")
              }}
              aria-label="Filter payments by month"
              className={cn(
                "h-8 cursor-pointer rounded-lg border px-2.5 text-xs font-semibold outline-none focus-visible:border-teal-700 focus-visible:ring-2 focus-visible:ring-teal-700/20",
                filterMode === "month"
                  ? "border-teal-700 bg-teal-50 text-teal-800"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              {monthOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <Button
              type="button"
              size="sm"
              onClick={() => {
                setFilterMode("date")
                setSelectedIsoDate(getTodayIso())
              }}
              className={cn(
                "h-8 cursor-pointer rounded-lg px-3 text-xs font-semibold",
                filterMode === "date" && selectedIsoDate === getTodayIso()
                  ? "bg-teal-700 text-white hover:bg-teal-800"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              Today
            </Button>
            <Input
              type="date"
              value={selectedIsoDate}
              onChange={(e) => {
                const val = e.target.value
                setSelectedIsoDate(val)
                setFilterMode(val ? "date" : "all")
              }}
              aria-label="Filter payments by date"
              className="h-8 w-auto border-slate-200 bg-white text-xs text-slate-900 focus-visible:border-teal-700 focus-visible:ring-teal-700/20"
            />
          </div>
        </div>
          </StaggerItem>

        <StaggerItem>
          <PaymentStatsCards
            key={hasLoaded ? "pstats-loaded" : "pstats-loading"}
            appointments={visibleAppointments}
            loading={!hasLoaded}
          />
        </StaggerItem>

        <ScrollReveal>
          <MonthlyRevenueChart
            key={hasLoaded ? "chart-loaded" : "chart-loading"}
            appointments={appointments}
            loading={!hasLoaded}
            anchorMonth={filterMode === "month" ? selectedMonth : undefined}
          />
        </ScrollReveal>

        <ScrollReveal>
          <RevenueBreakdown
            appointments={visibleAppointments}
            loading={!hasLoaded}
          />
        </ScrollReveal>

        <ScrollReveal>
          <PaymentLedgerTable
            appointments={visibleAppointments}
            loading={!hasLoaded}
            updatingId={updatingId}
            onMarkPaid={handleMarkPaid}
            onViewReceipt={(appt) => setReceiptAppt(appt)}
            onRefresh={() => setRefreshTick((n) => n + 1)}
          />
        </ScrollReveal>
        </StaggerContainer>

        <InvoiceReceiptDialog
          appointment={receiptAppt}
          open={Boolean(receiptAppt)}
          onOpenChange={(open) => {
            if (!open) setReceiptAppt(null)
          }}
        />
      </div>
    </div>
  )
}
