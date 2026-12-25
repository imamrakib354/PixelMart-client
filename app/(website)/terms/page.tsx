import type { Metadata } from "next"

import { LegalPage, type LegalSection } from "../_components/legal-page"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The rules for buying and selling on PixelMart.",
}

// Keep this text true: change it when the rules of the site change.
const sections: LegalSection[] = [
  {
    id: "using-pixelmart",
    title: "Using PixelMart",
    paragraphs: [
      "PixelMart is a marketplace for digital products made by independent creators. By using the site you accept these terms.",
    ],
  },
  {
    id: "your-account",
    title: "Your account",
    points: [
      "Give a correct name and an email you can use, and keep your password to yourself.",
      "Every new account is a buyer account. It becomes a seller account when an admin approves your seller application.",
      "We can block an account that breaks these terms. A blocked account cannot sign in.",
    ],
  },
  {
    id: "buying",
    title: "Buying",
    points: [
      "Prices are in Bangladeshi taka (BDT). The price you pay is the one shown at checkout.",
      "Payment happens on the page of Stripe or SSLCommerz. Your files unlock when the payment is confirmed.",
      "Products are files. Nothing is shipped.",
      "You can buy each product once and download it again later from My Purchases, also when the seller has taken it out of the shop.",
    ],
  },
  {
    id: "refunds",
    title: "Refunds",
    paragraphs: [
      "PixelMart has no refund feature at the moment. Look at the preview images, file type, file size and reviews before you buy. If a file is broken or not what was described, contact us.",
    ],
  },
  {
    id: "using-what-you-buy",
    title: "Using what you buy",
    paragraphs: [
      "The creator still owns the product. You may use it in your own work, following what the product description says. You may not share or resell the original file.",
    ],
  },
  {
    id: "selling",
    title: "Selling",
    points: [
      "Upload only work that you made or have the right to sell, and describe it honestly.",
      "An admin reviews every new or edited product before it is public. We can reject a product and tell you why, or archive it later.",
      "PixelMart keeps 10% of every sale and you earn 90%.",
      "Payouts are not automatic yet, and no payout dates are promised.",
      "A product that somebody has bought cannot be deleted, only archived, so buyers keep their files.",
    ],
  },
  {
    id: "reviews",
    title: "Reviews",
    paragraphs: [
      "Only buyers who paid for a product can review it, once per product. Be honest and polite. We can remove a review that insults people, is spam or is not about the product.",
    ],
  },
  {
    id: "ai-suggestions",
    title: "AI suggestions",
    paragraphs: [
      "Answers from the AI search and the Help Center are written by a computer and can be wrong. The product page and the checkout always show the correct details.",
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    paragraphs: [
      "We can update these terms when the site changes. The date at the top shows the latest version.",
    ],
  },
]

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="The rules for buying and selling on PixelMart, in plain words."
      updated="25 December 2026"
      sections={sections}
    />
  )
}
