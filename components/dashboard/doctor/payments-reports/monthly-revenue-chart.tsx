"use client"

import { useMemo, useState } from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { Appointment } from "@/lib/api/getAPI"
import { cn } from "@/lib/utils"

interface MonthlyRevenueChartProps {
  appointments: Appointment[]
  loading: boolean
  anchorMonth?: string
}

interface MonthPoint {
  key: string
  label: string
  fullLabel: string
  collected: number
  pending: number
  changePct: number | null
}

function getSixMonthsEndingAt(anchorMonth?: string): Array<{
  key: string
  label: string
  fullLabel: string
}> {
  let endYear: number
  let endMonthIndex: number

  if (anchorMonth && /^\d{4}-\d{2}$/.test(anchorMonth)) {
    const [y, m] = anchorMonth.split("-").map(Number)
    endYear = y
    endMonthIndex = m - 1
  } else {
    const now = new Date()
    endYear = now.getFullYear()
    endMonthIndex = now.getMonth()
  }

  const months: Array<{ key: string; label: string; fullLabel: string }> = []
  for (let i = 5; i >= 0; i--) {
    const d = new Date(endYear, endMonthIndex - i, 1)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`
    const label = d.toLocaleDateString("en-US", { month: "short" })
    const fullLabel = d.toLocaleDateString("en-US", { month: "long" })
    months.push({ key, label, fullLabel })
  }
  return months
}

function buildSmoothPath(points: Array<{ x: number; y: number }>) {
  if (points.length === 0) return ""
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`

  let path = `M ${points[0].x} ${points[0].y}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i]
    const p1 = points[i + 1]
    const cpX = (p0.x + p1.x) / 2
    path += ` C ${cpX} ${p0.y}, ${cpX} ${p1.y}, ${p1.x} ${p1.y}`
  }
  return path
}

export default function MonthlyRevenueChart({
  appointments,
  loading,
  anchorMonth,
}: MonthlyRevenueChartProps) {
  const monthSeries = useMemo<MonthPoint[]>(() => {
    const buckets = getSixMonthsEndingAt(anchorMonth)
    const map = new Map<string, { collected: number; pending: number }>(
      buckets.map((b) => [b.key, { collected: 0, pending: 0 }])
    )

    for (const appt of appointments) {
      if (appt.status === "cancelled") continue
      const parsed = new Date(appt.date)
      if (Number.isNaN(parsed.getTime())) continue
      const key = `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(2, "0")}`
      const bucket = map.get(key)
      if (!bucket) continue

      const fee = appt.consultationFee || 0
      if (appt.paymentStatus === "paid") {
        bucket.collected += fee
      } else {
        bucket.pending += fee
      }
    }

    return buckets.map((b, idx) => {
      const current = map.get(b.key) ?? { collected: 0, pending: 0 }
      const prev = idx > 0 ? map.get(buckets[idx - 1].key) : undefined
      let changePct: number | null = null
      if (prev && prev.collected > 0) {
        changePct =
          Math.round(
            ((current.collected - prev.collected) / prev.collected) * 1000
          ) / 10
      }
      return {
        key: b.key,
        label: b.label,
        fullLabel: b.fullLabel,
        collected: current.collected,
        pending: current.pending,
        changePct,
      }
    })
  }, [appointments, anchorMonth])

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const activeIdx = hoveredIdx ?? monthSeries.length - 1
  const activeMonth = monthSeries[activeIdx]
  const currentMonthName = monthSeries[monthSeries.length - 1]?.fullLabel ?? "Current month"

  // Chart geometry
  const width = 820
  const height = 220
  const padLeft = 64
  const padRight = 28
  const padTop = 36
  const padBottom = 30
  const plotW = width - padLeft - padRight
  const plotH = height - padTop - padBottom

  const rawMax = Math.max(...monthSeries.map((m) => m.collected), 1000)
  const stepUnit = rawMax <= 2000 ? 500 : rawMax <= 6000 ? 1500 : 2500
  const yMax = Math.ceil(rawMax / stepUnit) * stepUnit
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((r) => Math.round(yMax * r))

  const coords = monthSeries.map((m, i) => {
    const x =
      monthSeries.length > 1
        ? padLeft + (i / (monthSeries.length - 1)) * plotW
        : padLeft + plotW / 2
    const y = padTop + plotH - (yMax > 0 ? (m.collected / yMax) * plotH : 0)
    return { x, y }
  })

  const linePath = buildSmoothPath(coords)
  const areaPath =
    coords.length > 0
      ? `${linePath} L ${coords[coords.length - 1].x} ${padTop + plotH} L ${coords[0].x} ${padTop + plotH} Z`
      : ""

  const activeCoord = coords[activeIdx]

  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-bold text-slate-900">
          Monthly revenue
        </CardTitle>
        <p className="text-xs text-slate-500">
          Collected fees per month. Hover a month for details; {currentMonthName}{" "}
          updates live.
        </p>
      </CardHeader>

      <CardContent className="space-y-4 pt-2">
        {loading ? (
          <Skeleton className="h-56 w-full rounded-xl" />
        ) : (
          <div className="relative w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="h-56 w-full min-w-[540px] select-none"
              role="img"
              aria-label="Monthly collected revenue chart"
            >
              <defs>
                <linearGradient id="monthlyRevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0f766e" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#0f766e" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {/* Horizontal Gridlines & Y-Axis Labels */}
              {yTicks.map((tick) => {
                const y =
                  padTop + plotH - (yMax > 0 ? (tick / yMax) * plotH : 0)
                return (
                  <g key={tick}>
                    <line
                      x1={padLeft}
                      y1={y}
                      x2={width - padRight}
                      y2={y}
                      stroke={tick === 0 ? "#cbd5e1" : "#e2e8f0"}
                      strokeDasharray={tick === 0 ? undefined : "4 4"}
                      strokeWidth="1"
                    />
                    <text
                      x={padLeft - 12}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-slate-400 text-[11px]"
                    >
                      ৳{tick.toLocaleString()}
                    </text>
                  </g>
                )
              })}

              {/* Area Fill & Smooth Line */}
              {areaPath && <path d={areaPath} fill="url(#monthlyRevGrad)" />}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke="#0f766e"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              )}

              {/* Active Vertical Guide Line */}
              {activeCoord && (
                <line
                  x1={activeCoord.x}
                  y1={activeCoord.y}
                  x2={activeCoord.x}
                  y2={padTop + plotH}
                  stroke="#0f766e"
                  strokeOpacity="0.45"
                  strokeDasharray="3 3"
                  strokeWidth="1.25"
                />
              )}

              {/* Data Points & X-Axis Labels */}
              {monthSeries.map((m, i) => {
                const pt = coords[i]
                const isActive = i === activeIdx
                return (
                  <g
                    key={m.key}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(i)}
                    onClick={() => setHoveredIdx(i)}
                  >
                    {/* Invisible larger hit target */}
                    <circle cx={pt.x} cy={pt.y} r="18" fill="transparent" />

                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 6 : 4.5}
                      fill="#ffffff"
                      stroke="#0f766e"
                      strokeWidth={isActive ? 3 : 2.25}
                    />

                    <text
                      x={pt.x}
                      y={height - 6}
                      textAnchor="middle"
                      className={cn(
                        "text-[12px] transition-colors",
                        isActive
                          ? "fill-slate-900 font-bold"
                          : "fill-slate-500 font-normal"
                      )}
                    >
                      {m.label}
                    </text>
                  </g>
                )
              })}

              {/* Floating Dark Tooltip Pill */}
              {activeCoord && activeMonth && (
                <g
                  transform={`translate(${Math.min(
                    Math.max(activeCoord.x, padLeft + 56),
                    width - padRight - 56
                  )}, ${Math.max(activeCoord.y - 38, 4)})`}
                >
                  <rect
                    x="-54"
                    y="0"
                    width="108"
                    height="26"
                    rx="7"
                    fill="#0f172a"
                  />
                  <text
                    x="0"
                    y="17"
                    textAnchor="middle"
                    className="fill-white text-[11px] font-semibold"
                  >
                    ৳{activeMonth.collected.toLocaleString()}
                    {activeMonth.changePct !== null
                      ? ` ${activeMonth.changePct >= 0 ? "+" : ""}${activeMonth.changePct}%`
                      : ""}
                  </text>
                </g>
              )}
            </svg>
          </div>
        )}

        {/* Bottom 2 Summary Mini-Cards */}
        {activeMonth && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 px-4 py-3">
              <p className="text-xs font-medium text-slate-500">
                {activeMonth.label} collected
              </p>
              <p className="mt-1 text-base font-bold text-slate-900">
                ৳{activeMonth.collected.toLocaleString()}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 px-4 py-3">
              <p className="text-xs font-medium text-slate-500">Pending</p>
              <p className="mt-1 text-base font-bold text-slate-900">
                ৳{activeMonth.pending.toLocaleString()}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
