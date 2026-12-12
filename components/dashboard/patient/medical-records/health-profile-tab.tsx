import Link from "next/link"
import { HeartPulse } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function HealthProfileTab() {
  return (
    <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
      <CardContent className="flex flex-col items-center justify-center py-16 text-center">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-sky-50 text-[#005c8a]">
          <HeartPulse className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-base font-semibold text-slate-900">
          Health Profile Summary Coming Soon
        </h2>
        <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500">
          A complete view of your vitals, allergies, and medical history will
          be available here soon.
        </p>
        <Link
          href="/dashboard/patient/profile&setting"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "mt-4 h-8 rounded-lg border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#005c8a]"
          )}
        >
          Manage in Profile &amp; Settings
        </Link>
      </CardContent>
    </Card>
  )
}
