import { betterAuth } from "better-auth"
import { APIError, createAuthMiddleware } from "better-auth/api"
import { MongoClient, ObjectId } from "mongodb"
import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { jwt } from "better-auth/plugins"

import {
  getPasswordError,
  isHttpsUrl,
  PASSWORD_MIN_LENGTH,
} from "@/lib/validation"

const client = new MongoClient(process.env.MONGODB_URI as string)
const db = client.db("PixelMart_DB")

// Runs before every auth request; does nothing when the database is already connected.
// Netlify can pause the site while the first connection is still opening. That connection is then
// lost, and the driver answers every later request with "Topology is closed". The second try opens
// a new one.
const connectDatabase = () => client.connect().catch(() => client.connect())

// The JWT issuer and audience. The Express API checks the same value (its BETTER_AUTH_URL).
const authOrigin = new URL(
  process.env.BETTER_AUTH_URL || "http://localhost:3000"
).origin

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: PASSWORD_MIN_LENGTH,
  },

  plugins: [
    jwt({
      jwt: {
        issuer: authOrigin,
        audience: authOrigin,
        expirationTime: "15m",
        definePayload: ({ user }) => ({
          email: user.email,
          role: user.role,
        }),
      },
    }),
  ],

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
      // Set to true by an admin (next phase) to block the account. `input: false` means a user
      // can never set or change it through sign-up or profile updates.
      banned: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
    },
  },

  // A blocked user cannot start a new session (email or Google sign-in).
  databaseHooks: {
    session: {
      create: {
        before: async (session) => {
          const user = await db
            .collection("user")
            .findOne({ _id: new ObjectId(session.userId) })
          if (user?.banned === true) {
            throw new APIError("FORBIDDEN", {
              message: "Your account has been blocked.",
            })
          }
        },
      },
    },
  },

  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      await connectDatabase()

      // Server-side checks for email sign-up (the form checks the same rules for instant feedback).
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
