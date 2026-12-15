import { betterAuth } from "better-auth/minimal"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { db } from "./db"
import * as schema from "./db/auth-schema"
import { jwt } from "better-auth/plugins"

import { createAuthMiddleware } from "better-auth/api";
import { sendAuthEmail } from "./email";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "mysql",
    schema,
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [jwt()],
  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      maxAge: 7 * 24 * 60 * 60, //7days
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_OAUTH_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_OAUTH_CLIENT_SECRET as string,
    },
  },
  user: {
    additionalFields: {
      role: {
        type: ["patient", "receptionist", "doctor"],
        defaultValue: "patient",
        input: true,
      },
    },
  },

hooks: {
  after: createAuthMiddleware(async (ctx) => {
    const newSession = ctx.context.newSession;

    if (!newSession) return;

    // Email/Password Login
    const isEmailLogin = ctx.path === "/sign-in/email";

    // Google OAuth Callback
    const isGoogleLogin = ctx.path.startsWith("/callback/");

    if (!isEmailLogin && !isGoogleLogin) return;

    try {
      await ctx.context.runInBackgroundOrAwait(
        sendAuthEmail({
          to: newSession.user.email,
          name: newSession.user.name,
          type: "login",
        })
      );
    } catch (error) {
      console.error("Login notification failed:", error);
    }
  }),
},

databaseHooks: {
  user: {
    create: {
      after: async (user) => {
        try {
          await sendAuthEmail({
            to: user.email,
            name: user.name,
            type: "welcome",
          });
        } catch (error) {
          console.error("Welcome email failed:", error);
        }
      },
    },
  },
},

})
