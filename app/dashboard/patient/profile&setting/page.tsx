"use client"

import { useEffect, useState } from "react"
import { Pencil } from "lucide-react"

import { EditProfileDialog } from "@/components/dashboard/patient/profile-setting/edit-profile-dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/motion-primitives"
import { Skeleton } from "@/components/ui/skeleton"
import {
  getOnlinePatientProfile,
  type OnlinePatientProfile,
} from "@/lib/api/getAPI"
import { useSession } from "@/lib/auth-client"

export default function ProfileSettingPage() {
  const { data: session, isPending: isSessionPending } = useSession()
  const userId = session?.user?.id

  const [profile, setProfile] = useState<OnlinePatientProfile | null>(null)
  const [loadedUserId, setLoadedUserId] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  useEffect(() => {
    if (!userId) return

    let active = true
    getOnlinePatientProfile(userId).then((data) => {
      if (active) {
        setProfile(data)
        setLoadedUserId(userId)
      }
    })

    return () => {
      active = false
    }
  }, [userId])

  const loading =
    isSessionPending || (Boolean(userId) && loadedUserId !== userId)

  const displayName = profile?.name || session?.user?.name || "Patient"
  const displayEmail = session?.user?.email || "—"
  const displayImage = session?.user?.image || ""

  const infoItems = [
    { label: "Full Name", value: displayName },
    { label: "Email Address", value: displayEmail },
    { label: "Phone Number", value: profile?.phone || "Not set" },
    { label: "Age", value: profile?.age ? `${profile.age} years` : "Not set" },
    { label: "Gender", value: profile?.gender || "Not set" },
    { label: "Blood Group", value: profile?.bloodGroup || "Not set" },
    { label: "Height", value: profile?.height || "Not set" },
    { label: "Weight", value: profile?.weight || "Not set" },
    { label: "Allergies", value: profile?.allergies || "Not set" },
  ]

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <FadeIn>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Profile
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            View your account details and keep your basic health information up
            to date.
          </p>
        </FadeIn>

        {loading || !userId ? (
          <Card className="rounded-2xl border border-slate-200/80 bg-white shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-4">
                <Skeleton className="size-14 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-3.5 w-48" />
                </div>
              </div>
              <Skeleton className="h-9 w-24 rounded-lg" />
            </CardHeader>
            <CardContent className="pt-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    className="space-y-2 rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5"
                  >
                    <Skeleton className="h-3 w-20" />
                    <Skeleton className="h-4 w-28" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : (
          <FadeIn>
            <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-xs">
              <CardHeader className="flex flex-row items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-4">
                  <Avatar className="size-14 bg-sky-100 after:border-transparent">
                    <AvatarImage src={displayImage} alt={displayName} />
                    <AvatarFallback className="bg-sky-100 text-base font-bold text-[#005c8a]">
                      {displayName[0]?.toUpperCase() || "P"}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <CardTitle className="text-lg font-bold text-slate-900">
                        {displayName}
                      </CardTitle>
                      <Badge className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-[#005c8a] hover:bg-sky-50">
                        {session?.user?.role || "patient"}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {displayEmail}
                    </p>
                  </div>
                </div>

                <Button
                  type="button"
                  size="sm"
                  onClick={() => setDialogOpen(true)}
                  aria-label="Edit profile"
                  className="h-9 cursor-pointer gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#005c8a]"
                >
                  <Pencil className="size-3.5" aria-hidden="true" />
                  <span>Edit Profile</span>
                </Button>
              </CardHeader>

              <CardContent className="pt-5">
                <StaggerContainer
                  className="grid grid-cols-1 gap-4 sm:grid-cols-3"
                  stagger={0.04}
                >
                  {infoItems.map(({ label, value }) => (
                    <StaggerItem
                      key={label}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5"
                    >
                      <p className="text-[11px] font-medium tracking-wide text-slate-500 uppercase">
                        {label}
                      </p>
                      <p
                        className={
                          value === "Not set"
                            ? "mt-1 text-sm text-slate-400"
                            : "mt-1 text-sm font-semibold text-slate-900"
                        }
                      >
                        {value}
                      </p>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </CardContent>
            </Card>

            <EditProfileDialog
              key={`${dialogOpen}-${profile?._id || "new"}`}
              open={dialogOpen}
              onOpenChange={setDialogOpen}
              userId={userId}
              defaultName={displayName}
              profile={profile}
              onSaved={setProfile}
            />
          </FadeIn>
        )}
      </div>
    </div>
  )
}
