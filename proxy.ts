import { headers } from "next/headers"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

import { auth } from "./lib/auth"

export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) {
    return NextResponse.redirect(new URL("/sign-in", request.url))
  }

  const role = session.user.role || "patient"
  const { pathname } = request.nextUrl
  const ownDashboard = `/dashboard/${role}`

  if (pathname === "/dashboard") {
    return NextResponse.redirect(new URL(ownDashboard, request.url))
  }

  if (pathname.startsWith("/dashboard/doctor") && role !== "doctor") {
    return NextResponse.redirect(new URL(ownDashboard, request.url))
  }

  if (
    pathname.startsWith("/dashboard/receptionist") &&
    role !== "receptionist" &&
    role !== "doctor"
  ) {
    return NextResponse.redirect(new URL(ownDashboard, request.url))
  }

  if (pathname.startsWith("/dashboard/patient") && role !== "patient") {
    return NextResponse.redirect(new URL(ownDashboard, request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard", "/dashboard/:path*"],
}
