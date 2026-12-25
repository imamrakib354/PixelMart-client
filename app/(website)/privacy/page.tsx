import type { Metadata } from "next"

import { LegalPage, type LegalSection } from "../_components/legal-page"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What PixelMart stores about you, why, and who else sees it.",
}

// Keep this text true: change it when the site stores or shares something new.
const sections: LegalSection[] = [
  {
    id: "what-we-store",
    title: "What we store",
    points: [
      "Your account: name, email, photo if you add one, and your role. Your password is stored only as a hash, which nobody can read back.",
      "Your profile: the phone number and short bio, if you fill them in.",
      "Your seller application: store name, description, contact email, contact phone and portfolio link.",
      "Your shopping: cart, orders, payment status and transaction numbers.",
      "Your reviews: stars, comment and date.",
      "Your sign-ins: when you signed in, the IP address and the browser you used.",
    ],
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    points: [
      "To sign you in and keep your account safe.",
      "To confirm payments and give you the files you bought.",
      "To review seller applications and products.",
      "To suggest products that fit what you bought and searched for.",
      "We do not sell your data, and there is no advertising.",
    ],
  },
  {
    id: "payments",
    title: "Payments",
    paragraphs: [
      "You pay on a page of Stripe or SSLCommerz. Your card details go to them and never reach PixelMart.",
      "Stripe receives your email and what you are buying. SSLCommerz also receives your name and the phone number and address you type at checkout. We pass that phone number and address on and do not keep them.",
    ],
  },
  {
    id: "ai",
    title: "AI search and Help Center",
    paragraphs: [
      "When you use Find with AI or ask a question in the Help Center, your text is sent to Google Gemini to write the answer. We do not send your name, email, orders or payments, so please do not type them into the box.",
      "When a signed-in buyer searches with AI, we save the topic and category of the search for 90 days to improve suggestions. We do not save the sentence.",
    ],
  },
  {
    id: "who-sees-it",
    title: "Who can see your information",
    points: [
      "Everyone: the name and photo on your reviews and, for sellers, the store name, description, portfolio link and products.",
      "Sellers: what they sold and when, without your name or email.",
      "Admins: accounts, seller applications, orders, payments and reviews.",
      "Our service providers: MongoDB (database), Supabase (product files), ImgBB (images), Netlify (hosting) and Google (sign-in with Google).",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and browser storage",
    paragraphs: [
      "We use a cookie to keep you signed in. Your browser also remembers whether you chose the light or dark theme and, until you close the tab, your last AI suggestions. We use no advertising or tracking cookies.",
    ],
  },
  {
    id: "your-choices",
    title: "Your choices",
    points: [
      "Change your name, photo and contact details in your profile.",
      "Edit or delete your reviews in My Reviews.",
      "Remove products from your cart at any time.",
      "There is no delete-account button yet. Write to us if you want your account removed.",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="What we store about you, why we need it, and who else sees it."
      updated="25 December 2026"
      sections={sections}
    />
  )
}
