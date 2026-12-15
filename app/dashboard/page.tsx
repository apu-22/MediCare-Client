import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth } from "@/lib/auth"

export default async function DashboardIndexPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  const role = session?.user?.role
  if (role === "doctor" || role === "receptionist" || role === "patient") {
    redirect(`/dashboard/${role}`)
  }

  redirect("/sign-in")
}
