import type { ReceptionistUser } from "@/lib/api/getAPI"
import { getServerToken } from "@/lib/jwtToken/getServerToken"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

/**
 * Server-only fetch for receptionists using the current request's Better Auth JWT.
 */
export async function getServerReceptionists(): Promise<ReceptionistUser[]> {
  try {
    const tokenData = await getServerToken()
    const headers: HeadersInit = tokenData?.token
      ? { Authorization: `Bearer ${tokenData.token}` }
      : {}

    const res = await fetch(`${API_URL}/receptionists`, {
      cache: "no-store",
      headers,
    })
    if (!res.ok) return []

    return res.json()
  } catch {
    return []
  }
}
