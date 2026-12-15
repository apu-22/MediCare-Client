import { getClientToken } from "./getClientToken"

/**
 * Client-side fetch wrapper that attaches a Better Auth JWT Bearer token when available.
 */
export async function authFetch(
  input: string | URL | Request,
  init: RequestInit = {}
): Promise<Response> {
  const tokenData = await getClientToken()
  const token = tokenData?.token
  const headers = new Headers(init.headers)

  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`)
  }

  return fetch(input, {
    ...init,
    headers,
  })
}
