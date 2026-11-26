"use client"

import { useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"

import { toast } from "@/components/ui/toast"

export default function AuthSuccessToast() {
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (searchParams.get("auth") !== "google-success") return

    toast.add({
      title: "Success",
      description: "Signed in with Google successfully!",
      type: "success",
    })

    router.replace("/", { scroll: false })
  }, [searchParams, router])

  return null
}
