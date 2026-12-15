"use client"

import { FileUp, Headphones, Phone, Plus, RefreshCw } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

import HealthProfile from "@/components/dashboard/patient/dashboard/health-profile"
import NextAppointment from "@/components/dashboard/patient/dashboard/next-appointment"
import Prescriptions from "@/components/dashboard/patient/dashboard/prescriptions"
import RecentVisits from "@/components/dashboard/patient/dashboard/recent-visits"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/motion-primitives"
import { toast } from "@/components/ui/toast"
import { updateAppointmentStatus } from "@/lib/actions/actionsAPI"
import {
  getDoctor,
  getOnlinePatientProfile,
  getPatientAppointments,
  type Appointment,
  type OnlinePatientProfile,
} from "@/lib/api/getAPI"
import { useSession } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

const HELP_ACTIONS = [
  {
    label: "Request a refill",
    href: "/dashboard/patient/medical-records",
    icon: RefreshCw,
  },
  {
    label: "Upload a report",
    href: "/dashboard/patient/medical-records",
    icon: FileUp,
  },
  {
    label: "Call the chamber desk",
    href: "tel:+8801711000000",
    icon: Headphones,
  },
]

export default function PatientDashboardPage() {
  const { data: session, isPending: isSessionPending } = useSession()
  const firstName = session?.user?.name?.split(" ")[0] || "Patient"
  const patientId = session?.user?.id

  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [healthProfile, setHealthProfile] =
    useState<OnlinePatientProfile | null>(null)
  const [doctorImage, setDoctorImage] = useState<string | undefined>(undefined)
  const [loadedPatientId, setLoadedPatientId] = useState<string | null>(null)
  const [isCancelling, setIsCancelling] = useState(false)

  useEffect(() => {
    let active = true
    getDoctor().then((doctor) => {
      if (active && doctor?.image) {
        setDoctorImage(doctor.image)
      }
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!patientId) return

    let active = true
    Promise.all([
      getPatientAppointments(patientId),
      getOnlinePatientProfile(patientId),
    ]).then(([apptData, profileData]) => {
      if (active) {
        setAppointments(apptData)
        setHealthProfile(profileData)
        setLoadedPatientId(patientId)
      }
    })

    return () => {
      active = false
    }
  }, [patientId])

  const loading =
    isSessionPending || (Boolean(patientId) && loadedPatientId !== patientId)

  const upcomingAppointments = appointments.filter(
    (item) => item.status !== "cancelled" && item.status !== "completed"
  )
  const nextAppointment = upcomingAppointments[0] ?? null
  const recentAppointments = appointments.filter(
    (item) => item._id !== nextAppointment?._id
  )

  const handleCancelAppointment = async (id: string) => {
    setIsCancelling(true)
    try {
      await updateAppointmentStatus(id, "cancelled")
      setAppointments((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, status: "cancelled" } : item
        )
      )
      toast.add({
        title: "Appointment Cancelled",
        description: "Your appointment has been cancelled.",
        type: "info",
      })
    } catch (error) {
      console.error("Failed to cancel appointment:", error)
      toast.add({
        title: "Cancel Failed",
        description: "Could not cancel the appointment.",
        type: "error",
      })
    } finally {
      setIsCancelling(false)
    }
  }

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Greeting & Primary Action */}
        <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Good morning, {firstName}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {upcomingAppointments.length > 0
                ? `You have ${upcomingAppointments.length} upcoming chamber appointment${upcomingAppointments.length > 1 ? "s" : ""}.`
                : "You have no upcoming chamber appointments."}
            </p>
          </div>

          <Link
            href="/dashboard/patient/book-appointment"
            className={cn(
              buttonVariants({ variant: "default" }),
              "h-10 gap-1.5 rounded-lg bg-[#005c8a] px-4 text-sm font-semibold text-white shadow-xs hover:bg-[#004a70]"
            )}
          >
            <Plus className="size-4" aria-hidden="true" />
            <span>Book appointment</span>
          </Link>
        </FadeIn>

        {/* Main 2-Column Dashboard Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column */}
          <StaggerContainer className="space-y-6 lg:col-span-8">
            <StaggerItem>
              <NextAppointment
                key={loading ? "next-loading" : "next-loaded"}
                appointment={nextAppointment}
                doctorImage={doctorImage}
                loading={loading}
                onCancel={handleCancelAppointment}
                isCancelling={isCancelling}
              />
            </StaggerItem>
            <StaggerItem>
              <Prescriptions />
            </StaggerItem>
            <StaggerItem>
              <RecentVisits appointments={recentAppointments} />
            </StaggerItem>
          </StaggerContainer>

          {/* Right Column */}
          <StaggerContainer className="space-y-6 lg:col-span-4">
            <StaggerItem>
              <HealthProfile
                key={loading ? "hp-loading" : "hp-loaded"}
                profile={healthProfile}
                loading={loading}
              />
            </StaggerItem>

            {/* Emergency Contact Card */}
            <StaggerItem>
              <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-slate-900">
                  Emergency contact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Sarah Rahman
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Spouse &middot; +880 1711-000000
                    </p>
                  </div>

                  <a
                    href="tel:+8801711000000"
                    aria-label="Call emergency contact"
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#005c8a] transition-colors hover:bg-sky-100"
                  >
                    <Phone className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </CardContent>
            </Card>
            </StaggerItem>

            {/* Need Help Card */}
            <StaggerItem>
              <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-slate-900">
                  Need help?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                {HELP_ACTIONS.map(({ label, href, icon: Icon }) =>
                  href.startsWith("tel:") ? (
                    <a
                      key={label}
                      href={href}
                      className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#005c8a]"
                    >
                      <Icon
                        className="size-4 shrink-0 text-[#005c8a]"
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                    </a>
                  ) : (
                    <Link
                      key={label}
                      href={href}
                      className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#005c8a]"
                    >
                      <Icon
                        className="size-4 shrink-0 text-[#005c8a]"
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                    </Link>
                  )
                )}
              </CardContent>
            </Card>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </div>
    </div>
  )
}
