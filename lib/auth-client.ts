import { createAuthClient } from "better-auth/react"
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins"

// No baseURL: the browser uses the address of the page, so it works locally and when deployed.
export const authClient = createAuthClient({
  // Lets `session.user.role` be typed; the role itself is set only on the server (lib/auth.ts).
  plugins: [
    inferAdditionalFields({
      // `input: false` mirrors the server: the client can read the role but never send it.
      user: {
        role: { type: "string", required: false, input: false },
        banned: { type: "boolean", required: false, input: false },
      },
    }),
    jwtClient(),
  ],
})
