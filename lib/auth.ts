import { betterAuth } from "better-auth"
import { APIError, createAuthMiddleware } from "better-auth/api"
import { MongoClient } from "mongodb"
import { mongodbAdapter } from "@better-auth/mongo-adapter"

import {
  getPasswordError,
  isHttpsUrl,
  PASSWORD_MIN_LENGTH,
} from "@/lib/validation"

const client = new MongoClient(process.env.MONGODB_URI as string)
const db = client.db("PixelMart_DB")

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: PASSWORD_MIN_LENGTH,
  },

  // Every new user (email or Google) gets the buyer role. `input: false` means clients can never
  // send or change it; the default is applied only when the user is created, so later logins
  // never reset an existing role.
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "buyer",
        input: false,
      },
    },
  },

  // Server-side checks for email sign-up (the form checks the same rules for instant feedback).
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return

      const { password, image } = (ctx.body ?? {}) as {
        password?: string
        image?: string
      }

      const passwordError = getPasswordError(String(password ?? ""))
      if (passwordError) {
        throw new APIError("BAD_REQUEST", { message: passwordError })
      }

      if (image && !isHttpsUrl(image)) {
        throw new APIError("BAD_REQUEST", {
          message: "Profile photo must be a valid https image link.",
        })
      }
    }),
  },

  baseURL: process.env.BETTER_AUTH_URL,
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
})
