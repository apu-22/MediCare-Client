import { createAuthClient } from "better-auth/react"
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins"
import type { auth } from "@/lib/auth" // Import the auth instance as a type
export const authClient = createAuthClient({
  baseURL:
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.BETTER_AUTH_URL,
  plugins: [inferAdditionalFields<typeof auth>(),jwtClient() ],
})

export const { signIn, signUp, useSession, signOut } = authClient
