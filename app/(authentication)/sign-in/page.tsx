"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react"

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
import { signIn } from "@/lib/auth-client"

export default function SignInPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)

  const handleEmailSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)
    const email = (formData.get("email") as string).trim()
    const password = formData.get("password") as string

    setIsLoading(true)

    try {
      const { data, error } = await signIn.email({
        email,
        password,
        callbackURL: "/",
      })

      if (error) {
        toast.add({
          title: "Sign in failed",
          description: error.message || "Invalid email or password.",
          type: "error",
        })
        return
      }

      if (data) {
        toast.add({
          title: "Success",
          description: "Signed in successfully! Redirecting...",
          type: "success",
        })
        router.push("/dashboard")
        router.refresh()
      }
    } catch {
      toast.add({
        title: "Sign in failed",
        description: "Unable to sign in right now. Please try again.",
        type: "error",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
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
        title: "Google sign in failed",
        description: "Unable to continue with Google. Please try again.",
        type: "error",
      })
      setIsGoogleLoading(false)
    }
  }

  const isBusy = isLoading || isGoogleLoading

  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#f8fafc] px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex w-full max-w-md flex-col gap-5">
        <Card className="rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-lg shadow-slate-900/5">
          <CardHeader className="flex flex-col items-center pb-2 text-center">
            <Link
              href="/"
              className="mb-2 inline-flex items-center justify-center rounded-full"
            >
              <Image
                src="/images/logo.jpg"
                alt="MediCare Medical Services logo"
                width={48}
                height={48}
                className="size-12 rounded-full bg-white object-cover ring-1 ring-slate-200/80"
              />
            </Link>
            <p className="text-xs font-semibold tracking-wider text-[#005c8a] uppercase">
              MediCare Chamber Portal
            </p>
            <CardTitle className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              Welcome back
            </CardTitle>
            <CardDescription className="text-sm text-slate-600">
              Sign in to manage appointments, live tokens, and digital
              prescriptions.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-4">
            <form onSubmit={handleEmailSignIn}>
              <FieldGroup className="gap-4">
                <Button
                  variant="outline"
                  type="button"
                  disabled={isBusy}
                  onClick={handleGoogleSignIn}
                  className="h-10.5 w-full cursor-pointer gap-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 hover:text-slate-950 hover:shadow-sm active:scale-[0.99]"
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
                  <span>Continue with Google</span>
                </Button>

                <FieldSeparator className="text-slate-400 *:data-[slot=field-separator-content]:bg-white *:data-[slot=field-separator-content]:text-slate-500">
                  Or sign in with email
                </FieldSeparator>

                <Field>
                  <FieldLabel htmlFor="email" className="text-slate-700">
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
                    className="h-10 border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus-visible:border-[#005c8a] focus-visible:ring-[#005c8a]/20"
                  />
                </Field>

                <Field>
                  <div className="flex items-center justify-between">
                    <FieldLabel htmlFor="password" className="text-slate-700">
                      Password
                    </FieldLabel>
                    <Link
                      href="/forgot-password"
                      className="text-xs font-medium text-[#005c8a] underline-offset-4 hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      enterKeyHint="done"
                      placeholder="Enter your password"
                      disabled={isBusy}
                      required
                      className="h-10 border-slate-200 bg-white pr-10 text-slate-900 placeholder:text-slate-400 focus-visible:border-[#005c8a] focus-visible:ring-[#005c8a]/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-slate-400 transition-colors hover:text-slate-700"
                    >
                      {showPassword ? (
                        <EyeOff className="size-4" aria-hidden="true" />
                      ) : (
                        <Eye className="size-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </Field>

                <Field className="pt-1">
                  <Button
                    type="submit"
                    disabled={isBusy}
                    className="h-10 w-full cursor-pointer gap-2 rounded-lg bg-[#005c8a] text-sm font-semibold text-white hover:bg-[#004a70]"
                  >
                    {isLoading ? (
                      <>
                        <Loader2
                          className="size-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Signing In...</span>
                      </>
                    ) : (
                      <span>Sign In</span>
                    )}
                  </Button>

                  <p className="pt-1 text-center text-sm text-slate-600">
                    Don&apos;t have an account?{" "}
                    <Link
                      href="/sign-up"
                      className="font-semibold text-[#005c8a] underline-offset-4 hover:text-[#004a70] hover:underline"
                    >
                      Create an account
                    </Link>
                  </p>
                </Field>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-2 text-center text-xs text-slate-500">
          <p className="inline-flex items-center justify-center gap-1.5 font-medium text-slate-600">
            <ShieldCheck
              className="size-3.5 text-emerald-600"
              aria-hidden="true"
            />
            <span>HIPAA-aligned &amp; encrypted patient access</span>
          </p>
          <p>
            By signing in, you agree to our{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-4 hover:text-[#005c8a]"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-4 hover:text-[#005c8a]"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  )
}
