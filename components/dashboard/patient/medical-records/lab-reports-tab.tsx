import { FlaskConical } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"

export function LabReportsTab() {
  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardContent className="flex flex-col items-center justify-center py-16 text-center">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-sky-50 text-[#005c8a]">
          <FlaskConical className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-base font-semibold text-slate-900">
          Lab Reports Coming Soon
        </h2>
        <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500">
          Your diagnostic and lab test reports will appear here once uploaded
          or issued by the chamber.
        </p>
      </CardContent>
    </Card>
  )
}
