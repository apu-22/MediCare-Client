"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ClipboardList,
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
  Stethoscope,
  User,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { toast } from "@/components/ui/toast"
import {signIn, signUp } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

type UserRole = "patient" | "receptionist" | "doctor"

const ROLES: {
  value: UserRole
  label: string
  description: string
  icon: typeof User
}[] = [
  {
    value: "patient",
    label: "Patient",
    description: "Book & view records",
    icon: User,
  },
  {
    value: "receptionist",
    label: "Receptionist",
    description: "Manage queue & tokens",
    icon: ClipboardList,
  },
  {
    value: "doctor",
    label: "Doctor",
    description: "Chamber & Rx",
    icon: Stethoscope,
  },
]

export default function SignUpPage() {
  const router = useRouter()
  const [role, setRole] = useState<UserRole>("patient")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)
    const name = (formData.get("name") as string).trim()
    const email = (formData.get("email") as string).trim()
    const image = (formData.get("image") as string).trim() || undefined
    const password = formData.get("password") as string
    const confirmPassword = formData.get("confirmPassword") as string

    if (password !== confirmPassword) {
      toast.add({
        title: "Validation Error",
        description: "Passwords do not match!",
        type: "error",
      })
      return
    }

    if (password.length < 6) {
      toast.add({
        title: "Validation Error",
        description: "Password must be at least 6 characters long!",
        type: "error",
      })
      return
    }

    setIsLoading(true)

    try {
      const { data, error } = await signUp.email({
        name,
        email,
        password,
        image,
        role,
      })

      if (error) {
        toast.add({
          title: "Sign up failed",
          description: error.message || "Failed to sign up",
          type: "error",
        })
        return
      }

      if (data) {
        toast.add({
          title: "Success",
          description: "User registered successfully! Redirecting...",
          type: "success",
        })
        router.push("/")
        router.refresh()
      }
    } catch {
      toast.add({
        title: "Sign up failed",
        description: "Unable to create your account right now.",
        type: "error",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignUp = async () => {
    setIsGoogleLoading(true)

    try {
      const { error } = await signIn.social({
        provider: "google",
        callbackURL: "/?auth=google-success",
      })

      if (error) {
        toast.add({
          title: "Google sign in failed",
          description: error.message || "Unable to continue with Google.",
          type: "error",
        })
        setIsGoogleLoading(false)
      }
    } catch {
      toast.add({
        title: "Google sign In failed",
        description: "Unable to continue with Google. Please try again.",
        type: "error",
      })
      setIsGoogleLoading(false)
    }
  }

  const isBusy = isLoading || isGoogleLoading

  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#f8fafc] px-4 py-4 sm:px-6 lg:px-8">
      <div className="flex w-full max-w-2xl flex-col gap-3">
        <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-lg shadow-slate-900/5">
          <CardHeader className="flex flex-col items-center pt-5 pb-1 text-center">
            <div className="flex items-center gap-2.5">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full"
              >
                <Image
                  src="/images/logo.jpg"
                  alt="MediCare Medical Services logo"
                  width={36}
                  height={36}
                  className="size-9 rounded-full bg-white object-cover ring-1 ring-slate-200/80"
                />
              </Link>
              <span className="text-xs font-semibold tracking-wider text-[#005c8a] uppercase">
                MediCare Chamber Portal
              </span>
            </div>
            <CardTitle className="mt-1.5 text-xl font-bold tracking-tight text-slate-900">
              Create your account
            </CardTitle>
            <CardDescription className="text-xs text-slate-600 sm:text-sm">
              Choose your role and register for chamber scheduling &amp; digital
              records.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-2 pb-5">
            <form onSubmit={handleSignUp}>
              <FieldGroup className="gap-3.5">
                {/* Role Selection */}
                <Field className="gap-1.5">
                  <FieldLabel className="text-xs font-medium text-slate-700">
                    Register as
                  </FieldLabel>
                  <div
                    role="radiogroup"
                    aria-label="Account role"
                    className="grid grid-cols-1 gap-2 sm:grid-cols-3"
                  >
                    {ROLES.map(({ value, label, description, icon: Icon }) => {
                      const selected = role === value
                      return (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          disabled={isBusy}
                          onClick={() => setRole(value)}
                          className={cn(
                            "flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-all duration-150 active:scale-[0.99]",
                            selected
                              ? "border-[#005c8a] bg-[#f0f7fb] ring-2 ring-[#005c8a]/15"
                              : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70"
                          )}
                        >
                          <span
                            className={cn(
                              "flex size-8 shrink-0 items-center justify-center rounded-lg",
                              selected
                                ? "bg-[#005c8a] text-white"
                                : "bg-slate-100 text-slate-600"
                            )}
                          >
                            <Icon className="size-4" aria-hidden="true" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm leading-tight font-semibold text-slate-900">
                              {label}
                            </span>
                            <span className="block truncate text-[11px] text-slate-500">
                              {description}
                            </span>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </Field>

                {/* Google Registration */}
                <Button
                  variant="outline"
                  type="button"
                  disabled={isBusy}
                    onClick={handleGoogleSignUp}
                  className="h-9.5 w-full cursor-pointer gap-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 hover:text-slate-950 hover:shadow-sm active:scale-[0.99]"
                >
                  {isGoogleLoading ? (
                    <Loader2
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="size-4"
                      aria-hidden="true"
                    >
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                      />
                    </svg>
                  )}
                  <span>Register with Google</span>
                </Button>

                <FieldSeparator className="text-xs text-slate-400 *:data-[slot=field-separator-content]:bg-white *:data-[slot=field-separator-content]:text-slate-500">
                  Or register with email
                </FieldSeparator>

                {/* Two-Column Form Grid */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field className="gap-1">
                    <FieldLabel
                      htmlFor="full-name"
                      className="text-xs font-medium text-slate-700"
                    >
                      Full Name
                    </FieldLabel>
                    <Input
                      id="full-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      enterKeyHint="next"
                      placeholder="e.g. Ayesha Rahman"
                      disabled={isBusy}
                      required
                      className="h-9 border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-[#005c8a] focus-visible:ring-[#005c8a]/20"
                    />
                  </Field>

                  <Field className="gap-1">
                    <FieldLabel
                      htmlFor="email"
                      className="text-xs font-medium text-slate-700"
                    >
                      Email address
                    </FieldLabel>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="username"
                      spellCheck={false}
                      enterKeyHint="next"
                      placeholder="patient@example.com"
                      disabled={isBusy}
                      required
                      className="h-9 border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-[#005c8a] focus-visible:ring-[#005c8a]/20"
                    />
                  </Field>

                  <Field className="gap-1 sm:col-span-2">
                    <FieldLabel
                      htmlFor="image-url"
                      className="text-xs font-medium text-slate-700"
                    >
                      Profile Image URL{" "}
                      <span className="font-normal text-slate-400">
                        (Optional)
                      </span>
                    </FieldLabel>
                    <Input
                      id="image-url"
                      name="image"
                      type="url"
                      autoComplete="photo"
                      enterKeyHint="next"
                      placeholder="https://example.com/avatar.jpg"
                      disabled={isBusy}
                      className="h-9 border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-[#005c8a] focus-visible:ring-[#005c8a]/20"
                    />
                  </Field>

                  <Field className="gap-1">
                    <FieldLabel
                      htmlFor="password"
                      className="text-xs font-medium text-slate-700"
                    >
                      Password
                    </FieldLabel>
                    <div className="relative">
                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        enterKeyHint="next"
                        placeholder="Minimum 6 characters"
                        minLength={6}
                        disabled={isBusy}
                        required
                        className="h-9 border-slate-200 bg-white pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-[#005c8a] focus-visible:ring-[#005c8a]/20"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-2.5 text-slate-400 transition-colors hover:text-slate-700"
                      >
                        {showPassword ? (
                          <EyeOff className="size-4" aria-hidden="true" />
                        ) : (
                          <Eye className="size-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </Field>

                  <Field className="gap-1">
                    <FieldLabel
                      htmlFor="confirm-password"
                      className="text-xs font-medium text-slate-700"
                    >
                      Confirm Password
                    </FieldLabel>
                    <div className="relative">
                      <Input
                        id="confirm-password"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        autoComplete="new-password"
                        enterKeyHint="done"
                        placeholder="Re-enter password"
                        minLength={6}
                        disabled={isBusy}
                        required
                        className="h-9 border-slate-200 bg-white pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-[#005c8a] focus-visible:ring-[#005c8a]/20"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={
                          showConfirmPassword
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                        className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-2.5 text-slate-400 transition-colors hover:text-slate-700"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="size-4" aria-hidden="true" />
                        ) : (
                          <Eye className="size-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </Field>
                </div>

                <Field className="gap-2 pt-0.5">
                  <Button
                    type="submit"
                    disabled={isBusy}
                    className="h-9.5 w-full cursor-pointer gap-2 rounded-lg bg-[#005c8a] text-sm font-semibold text-white hover:bg-[#004a70]"
                  >
                    {isLoading ? (
                      <>
                        <Loader2
                          className="size-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Creating Account...</span>
                      </>
                    ) : (
                      <span>Create Account</span>
                    )}
                  </Button>

                  <p className="text-center text-xs text-slate-600 sm:text-sm">
                    Already have an account?{" "}
                    <Link
                      href="/sign-in"
                      className="font-semibold text-[#005c8a] underline-offset-4 hover:text-[#004a70] hover:underline"
                    >
                      Sign in
                    </Link>
                  </p>
                </Field>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
            <ShieldCheck
              className="size-3.5 text-emerald-600"
              aria-hidden="true"
            />
            <span>HIPAA-aligned access</span>
          </span>
          <span>&bull;</span>
          <span>
            By creating an account, you agree to our{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-4 hover:text-[#005c8a]"
            >
              Terms
            </Link>{" "}
            &amp;{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-4 hover:text-[#005c8a]"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </div>
      </div>
    </main>
  )
}
