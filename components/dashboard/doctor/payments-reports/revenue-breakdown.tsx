import { BarChart3, PieChart } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { Appointment } from "@/lib/api/getAPI"

interface RevenueBreakdownProps {
  appointments: Appointment[]
  loading: boolean
}

interface VisitBreakdownRow {
  label: string
  count: number
  collected: number
  pending: number
  total: number
  sharePct: number
  collectedPctOfTotal: number
  pendingPctOfTotal: number
}

interface ChannelSlice {
  label: string
  count: number
  amount: number
  pct: number
  color: string
}

function formatSourceLabel(source?: string) {
  if (source === "walk_in") return "Walk-in"
  if (source === "phone_call") return "Phone Call"
  return "Online"
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  }
}

function describeDonutArc(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  startAngle: number,
  endAngle: number
) {
  // Clamp full circle slightly so SVG arc renders cleanly
  const safeEnd =
    endAngle - startAngle >= 359.9 ? startAngle + 359.9 : endAngle
  const largeArc = safeEnd - startAngle > 180 ? 1 : 0

  const p1 = polarToCartesian(cx, cy, rOuter, startAngle)
  const p2 = polarToCartesian(cx, cy, rOuter, safeEnd)
  const p3 = polarToCartesian(cx, cy, rInner, safeEnd)
  const p4 = polarToCartesian(cx, cy, rInner, startAngle)

  return [
    `M ${p1.x} ${p1.y}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${p4.x} ${p4.y}`,
    "Z",
  ].join(" ")
}

export default function RevenueBreakdown({
  appointments,
  loading,
}: RevenueBreakdownProps) {
  const active = appointments.filter((a) => a.status !== "cancelled")
  const totalBilled = active.reduce(
    (sum, a) => sum + (a.consultationFee || 0),
    0
  )

  // Group by Visit Type with Collected vs Pending
  const visitTypeMap = new Map<
    string,
    { count: number; collected: number; pending: number }
  >()
  for (const appt of active) {
    const key = appt.visitType || "Consultation"
    const fee = appt.consultationFee || 0
    const prev = visitTypeMap.get(key) ?? { count: 0, collected: 0, pending: 0 }
    visitTypeMap.set(key, {
      count: prev.count + 1,
      collected: prev.collected + (appt.paymentStatus === "paid" ? fee : 0),
      pending: prev.pending + (appt.paymentStatus !== "paid" ? fee : 0),
    })
  }

  const visitRows: VisitBreakdownRow[] = Array.from(visitTypeMap.entries())
    .sort(
      (a, b) =>
        b[1].collected + b[1].pending - (a[1].collected + a[1].pending)
    )
    .map(([label, stats]) => {
      const total = stats.collected + stats.pending
      return {
        label,
        count: stats.count,
        collected: stats.collected,
        pending: stats.pending,
        total,
        sharePct: totalBilled > 0 ? Math.round((total / totalBilled) * 100) : 0,
        collectedPctOfTotal:
          totalBilled > 0 ? Math.round((stats.collected / totalBilled) * 100) : 0,
        pendingPctOfTotal:
          totalBilled > 0 ? Math.round((stats.pending / totalBilled) * 100) : 0,
      }
    })

  // Group by Booking Channel for Donut Chart
  const sourceMap = new Map<string, { count: number; amount: number }>()
  for (const appt of active) {
    const key = formatSourceLabel(appt.source)
    const prev = sourceMap.get(key) ?? { count: 0, amount: 0 }
    sourceMap.set(key, {
      count: prev.count + 1,
      amount: prev.amount + (appt.consultationFee || 0),
    })
  }

  const channelPalette: Record<string, string> = {
    Online: "#0f766e",
    "Phone Call": "#0284c7",
    "Walk-in": "#d97706",
  }

  const channelSlices: ChannelSlice[] = Array.from(sourceMap.entries())
    .sort((a, b) => b[1].count - a[1].count)
    .map(([label, stats]) => ({
      label,
      count: stats.count,
      amount: stats.amount,
      pct:
        active.length > 0
          ? Math.round((stats.count / active.length) * 1000) / 10
          : 0,
      color: channelPalette[label] ?? "#475569",
    }))

  // Compute donut angles purely without mutating outer variables
  const cx = 210
  const cy = 105
  const rOuter = 66
  const rInner = 38
  const renderedSlices = channelSlices.reduce<
    Array<
      ChannelSlice & {
        startAngle: number
        endAngle: number
        outerPt: { x: number; y: number }
        elbowPt: { x: number; y: number }
        endPt: { x: number; y: number }
        isRight: boolean
        path: string
      }
    >
  >((acc, slice) => {
    const startAngle = acc.length > 0 ? acc[acc.length - 1].endAngle : 0
    const sweep =
      active.length > 0 ? (slice.count / active.length) * 360 : 0
    const endAngle = startAngle + sweep
    const midAngle = startAngle + sweep / 2

    const outerPt = polarToCartesian(cx, cy, rOuter + 4, midAngle)
    const elbowPt = polarToCartesian(cx, cy, rOuter + 22, midAngle)
    const isRight = elbowPt.x >= cx
    const endPt = {
      x: isRight ? elbowPt.x + 28 : elbowPt.x - 28,
      y: elbowPt.y,
    }

    acc.push({
      ...slice,
      startAngle,
      endAngle,
      outerPt,
      elbowPt,
      endPt,
      isRight,
      path: describeDonutArc(cx, cy, rOuter, rInner, startAngle, endAngle),
    })
    return acc
  }, [])

  return (
    <section
      aria-labelledby="revenue-breakdown-heading"
      className="grid grid-cols-1 gap-4 lg:grid-cols-2"
    >
      <h2 id="revenue-breakdown-heading" className="sr-only">
        Revenue &amp; Visit Reports
      </h2>

      {/* Left Card: Revenue by Visit Type (Stacked Collected / Pending) */}
      <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-base font-bold text-slate-900">
            Revenue by Visit Type
          </CardTitle>

          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-teal-700" />
              Collected
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-amber-400" />
              Pending
            </span>
            <BarChart3 className="size-4 text-teal-700" aria-hidden="true" />
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          {loading ? (
            <div className="space-y-3">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : visitRows.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              No visit data for the selected period.
            </p>
          ) : (
            visitRows.map((row) => (
              <div key={row.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-900">
                    {row.label}{" "}
                    <span className="text-xs font-normal text-slate-500">
                      ({row.count} visit{row.count === 1 ? "" : "s"})
                    </span>
                  </span>
                  <span className="font-semibold text-slate-900">
                    ৳{row.total.toLocaleString()} billed{" "}
                    <span className="text-xs font-normal text-slate-500">
                      ({row.sharePct}%)
                    </span>
                  </span>
                </div>

                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  {row.collectedPctOfTotal > 0 && (
                    <div
                      className="h-full bg-teal-700 transition-all"
                      style={{ width: `${row.collectedPctOfTotal}%` }}
                    />
                  )}
                  {row.pendingPctOfTotal > 0 && (
                    <div
                      className="h-full bg-amber-400 transition-all"
                      style={{ width: `${row.pendingPctOfTotal}%` }}
                    />
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Collected: ৳{row.collected.toLocaleString()}</span>
                  <span>Pending: ৳{row.pending.toLocaleString()}</span>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Right Card: Consultations by Channel (Donut Chart) */}
      <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-base font-bold text-slate-900">
            Consultations by Channel
          </CardTitle>
          <PieChart className="size-4 text-teal-700" aria-hidden="true" />
        </CardHeader>

        <CardContent className="space-y-3">
          {loading ? (
            <Skeleton className="h-52 w-full rounded-xl" />
          ) : renderedSlices.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              No channel data for the selected period.
            </p>
          ) : (
            <>
              <div className="w-full overflow-x-auto">
                <svg
                  viewBox="0 0 420 210"
                  className="mx-auto h-52 w-full max-w-[420px] select-none"
                  role="img"
                  aria-label="Consultations by channel donut chart"
                >
                  {renderedSlices.map((s) => (
                    <g key={s.label}>
                      <path
                        d={s.path}
                        fill={s.color}
                        stroke="#ffffff"
                        strokeWidth="2"
                      />

                      {/* Callout Leader Line */}
                      <polyline
                        points={`${s.outerPt.x},${s.outerPt.y} ${s.elbowPt.x},${s.elbowPt.y} ${s.endPt.x},${s.endPt.y}`}
                        fill="none"
                        stroke={s.color}
                        strokeWidth="1.25"
                      />

                      {/* Callout Text */}
                      <text
                        x={s.isRight ? s.endPt.x + 5 : s.endPt.x - 5}
                        y={s.endPt.y - 2}
                        textAnchor={s.isRight ? "start" : "end"}
                        className="fill-slate-900 text-[11px] font-semibold"
                      >
                        {s.label}: {s.pct}%
                      </text>
                      <text
                        x={s.isRight ? s.endPt.x + 5 : s.endPt.x - 5}
                        y={s.endPt.y + 11}
                        textAnchor={s.isRight ? "start" : "end"}
                        className="fill-slate-500 text-[10px]"
                      >
                        {s.count} patient{s.count === 1 ? "" : "s"}
                      </text>
                    </g>
                  ))}

                  {/* Center Total Label */}
                  <text
                    x={cx}
                    y={cy - 2}
                    textAnchor="middle"
                    className="fill-slate-900 text-[13px] font-bold"
                  >
                    ৳{totalBilled.toLocaleString()}
                  </text>
                  <text
                    x={cx}
                    y={cy + 13}
                    textAnchor="middle"
                    className="fill-slate-500 text-[10px]"
                  >
                    {active.length} visit{active.length === 1 ? "" : "s"}
                  </text>
                </svg>
              </div>

              {/* Bottom Channel Legend */}
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-slate-100 pt-3 text-xs">
                {channelSlices.map((s) => (
                  <span
                    key={s.label}
                    className="inline-flex items-center gap-1.5 font-medium text-slate-700"
                  >
                    <span
                      className="size-2.5 rounded-full"
                      style={{ backgroundColor: s.color }}
                    />
                    <span>{s.label}</span>
                    <span className="text-slate-400">
                      (৳{s.amount.toLocaleString()})
                    </span>
                  </span>
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </section>
  )
}
