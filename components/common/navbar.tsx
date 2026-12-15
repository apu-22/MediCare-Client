"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Menu, UserPlus } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useSession, signOut } from "@/lib/auth-client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../ui/popover"

export default function NavbarPage() {
  const router = useRouter()
  const pathname = usePathname()
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  const closeMobileMenu = () => {
    mobileMenuRef.current?.hidePopover()
  }

  const { data: session } = useSession()
  const user = session?.user
  const dashboardHref = user?.role ? `/dashboard/${user.role}` : "/sign-in"
  const bookAppointmentHref =
    user?.role === "receptionist"
      ? "/dashboard/receptionist/appointment-booking"
      : "/dashboard/patient/book-appointment"

  const handleSignOut = async () => {
    closeMobileMenu()
    await signOut()
    router.refresh()
  }
  const navLinks =
    user?.role === "doctor"
      ? [
          { href: dashboardHref, label: "Dashboard" },
          {
            href: "/dashboard/doctor/consultation-prescription",
            label: "Consultation & Rx",
          },
          { href: "/dashboard/doctor/doctor-setting", label: "Settings" },
        ]
      : user?.role === "receptionist"
        ? [
            { href: dashboardHref, label: "Dashboard" },
            {
              href: "/dashboard/receptionist/check-in-queue",
              label: "Check-in & Queue",
            },
            { href: bookAppointmentHref, label: "Book Appointment" },
          ]
        : [
            { href: "/#visit-chamber", label: "Contact" },
            { href: dashboardHref, label: "Dashboard" },
            { href: bookAppointmentHref, label: "Book Appointment" },
          ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand & 24/7 Hotline */}
        <div className="flex items-center gap-4 lg:gap-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/images/logo.jpg"
              alt="MediCare Medical Services logo"
              width={44}
              height={44}
              className="size-11 rounded-full bg-white object-cover ring-1 ring-slate-200/80"
            />
            <span className="flex flex-col leading-none">
              <span className="text-lg font-bold tracking-tight text-[#005c8a]">
                MediCare
              </span>
              <span className="mt-0.5 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                Chamber Suite
              </span>
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "text-sm font-medium whitespace-nowrap transition-colors hover:text-[#005c8a]",
                  isActive
                    ? "font-semibold text-[#005c8a] underline decoration-2 underline-offset-8"
                    : "text-slate-700"
                )}
              >
                {label}
              </Link>
            )
          })}
        </nav>

        {/* Right Actions (Auth + Mobile Menu) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <>
              <Popover>
                <PopoverTrigger className="flex cursor-pointer items-center gap-2.5 rounded-full py-1 pr-1 pl-3 transition-colors outline-none hover:bg-slate-100">
                  <span className="hidden flex-col items-end leading-tight sm:flex">
                    <span className="text-sm font-medium text-slate-800">
                      {user?.name?.trim().split(/\s+/).slice(0, 2).join(" ")}
                    </span>
                    <span className="text-[11px] font-medium text-[#005c8a] capitalize">
                      {user?.role || "patient"}
                    </span>
                  </span>
                  <Avatar className="cursor-pointer rounded-full ring-2 ring-[#005c8a]/15 transition-transform hover:scale-105">
                    <AvatarImage src={user?.image || ""} />
                    <AvatarFallback className="rounded-full bg-[#edf1ff] text-xs font-semibold text-[#005c8a]">
                      {user?.name?.[0]?.toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </PopoverTrigger>

                <PopoverContent className="w-60 rounded-xl border border-slate-200/80 bg-white p-3.5 text-slate-900 shadow-lg ring-0 shadow-slate-900/10">
                  <PopoverHeader>
                    <PopoverTitle className="text-sm font-semibold text-slate-900">
                      {user?.name}
                    </PopoverTitle>
                    <PopoverDescription className="truncate text-xs text-slate-500">
                      {user?.email}
                    </PopoverDescription>
                  </PopoverHeader>

                  <div className="mt-3 border-t border-slate-100 pt-2.5">
                    <Button
                      onClick={handleSignOut}
                      variant="destructive"
                      size="sm"
                      className="w-full cursor-pointer rounded-lg bg-red-50 font-medium text-red-600 hover:bg-red-100 hover:text-red-700"
                    >
                      Sign Out
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </>
          ) : (
            <>
              <div className="hidden items-center gap-3 md:flex">
                <Link
                  href="/sign-in"
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-[#005c8a]/30 hover:bg-sky-50 hover:text-[#005c8a]"
                >
                  Login
                </Link>
                <Link
                  href="/sign-up"
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "h-9 gap-1.5 rounded-lg bg-[#005c8a] px-4 text-sm font-medium text-white hover:bg-[#004a70]"
                  )}
                >
                  <UserPlus className="size-4" aria-hidden="true" />
                  <span>Register</span>
                </Link>
              </div>
            </>
          )}

          {/* Mobile Menu Trigger & Popover */}
          <div className="md:hidden">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              popoverTarget="mobile-nav-menu"
              popoverTargetAction="toggle"
              aria-controls="mobile-nav-menu"
              aria-label="Open navigation menu"
            >
              <Menu className="size-5 text-slate-700" aria-hidden="true" />
            </Button>

            <div
              ref={mobileMenuRef}
              id="mobile-nav-menu"
              popover="auto"
              className="fixed inset-x-4 top-18 m-0 w-auto rounded-xl border border-slate-200 bg-white p-4 shadow-lg backdrop:bg-slate-900/20"
            >
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {navLinks.map(({ href, label }) => {
                  const isActive = pathname === href
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={closeMobileMenu}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-slate-100 hover:text-[#005c8a]",
                        isActive
                          ? "bg-slate-100 font-semibold text-[#005c8a]"
                          : "text-slate-700"
                      )}
                    >
                      {label}
                    </Link>
                  )
                })}
              </nav>

              <div className="mt-3 border-t border-slate-200 pt-3">
                {user ? (
                  <Button
                    onClick={handleSignOut}
                    variant="destructive"
                    size="sm"
                    className="w-full cursor-pointer rounded-lg bg-red-50 font-medium text-red-600 hover:bg-red-100 hover:text-red-700"
                  >
                    Sign Out
                  </Button>
                ) : (
                  <div className="flex items-center gap-2">
                    <Link
                      href="/sign-in"
                      onClick={closeMobileMenu}
                      className="inline-flex h-9 flex-1 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-[#005c8a]/30 hover:bg-sky-50 hover:text-[#005c8a]"
                    >
                      Login
                    </Link>
                    <Link
                      href="/sign-up"
                      onClick={closeMobileMenu}
                      className={cn(
                        buttonVariants({ variant: "default" }),
                        "h-9 flex-1 cursor-pointer gap-1.5 rounded-lg bg-[#005c8a] text-sm font-medium text-white hover:bg-[#004a70]"
                      )}
                    >
                      <UserPlus className="size-4" aria-hidden="true" />
                      <span>Register</span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
