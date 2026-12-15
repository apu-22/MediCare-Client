import {
  BadgeCheck,
  FolderOpen,
  HeartHandshake,
  Lock,
  QrCode,
  Stethoscope,
  Timer,
} from "lucide-react"

import { ScrollStagger, StaggerItem } from "@/components/ui/motion-primitives"
import { cn } from "@/lib/utils"

const ADVANTAGES = [
  {
    title: "Real-Time Token Tracking",
    description:
      "Know which token is currently in consultation and view your live estimated turn time directly from your phone.",
    icon: Timer,
    iconWrap: "bg-sky-50 text-[#005c8a]",
  },
  {
    title: "Dedicated Personal Care",
    description:
      "Receive unhurried, one-on-one attention from your dedicated physician with full continuity across every follow-up visit.",
    icon: Stethoscope,
    iconWrap: "bg-teal-50 text-teal-700",
  },
  {
    title: "Digital Health Dossier",
    description:
      "Secure 24/7 access to your past chamber visits, lab reports, vital history, and diagnostic referrals in one place.",
    icon: FolderOpen,
    iconWrap: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Instant E-Prescriptions",
    description:
      "Clear, QR-verified digital prescriptions generated right after your consultation to eliminate pharmacy confusion.",
    icon: QrCode,
    iconWrap: "bg-indigo-50 text-indigo-700",
  },
  {
    title: "Accessible Chamber Support",
    description:
      "Attentive chamber assistance ensuring comfort, senior-friendly seating, and smooth wheelchair accessibility.",
    icon: HeartHandshake,
    iconWrap: "bg-cyan-50 text-cyan-700",
  },
  {
    title: "Strict Patient Privacy",
    description:
      "Encrypted medical records and appointment history with zero third-party commercial data sharing or tracking.",
    icon: Lock,
    iconWrap: "bg-emerald-50 text-emerald-700",
  },
]

export default function WhyChoose() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#005c8a] uppercase">
              The MediCare Advantage
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Why Patients Choose MediCare
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-[#edf1ff] px-4 py-2 text-xs font-semibold text-slate-700">
            <BadgeCheck
              className="size-4 text-emerald-600"
              aria-hidden="true"
            />
            <span>100% HIPAA &amp; Health Authority Compliant</span>
          </div>
        </div>

        <ScrollStagger className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map(({ title, description, icon: Icon, iconWrap }) => (
            <StaggerItem key={title}>
              <article
                className="flex h-full items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <span
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-xl",
                    iconWrap
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>

                <div>
                  <h3 className="text-base font-bold text-slate-900">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {description}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </ScrollStagger>
      </div>
    </section>
  )
}
