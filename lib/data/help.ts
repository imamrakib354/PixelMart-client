// Help Center questions and answers. They describe how PixelMart works today, so update them
// when a feature changes.
import {
  DownloadIcon,
  ShoppingBagIcon,
  StoreIcon,
  UserRoundIcon,
  type LucideIcon,
} from "lucide-react"

export type HelpTopic = {
  /** Value of `?topic=` in the URL. */
  id: string
  label: string
  Icon: LucideIcon
  questions: { question: string; answer: string }[]
}

export const helpTopics: HelpTopic[] = [
  {
    id: "buying",
    label: "Buying",
    Icon: ShoppingBagIcon,
    questions: [
      {
        question: "How do I pay?",
        answer:
          "Pay by card with Stripe, or with SSLCommerz. We check every payment with the gateway before your files unlock.",
      },
      {
        question: "When do I get my files?",
        answer:
          "As soon as the payment is confirmed. They appear in My Purchases, ready to download.",
      },
      {
        question: "What if my payment fails?",
        answer:
          "The order stays unpaid and nothing unlocks. You can try again or choose the other payment method.",
      },
      {
        question: "Can I see a product before buying?",
        answer:
          "Yes. Preview images, file format, file size and buyer reviews are on every product page.",
      },
    ],
  },
  {
    id: "downloads",
    label: "Downloads",
    Icon: DownloadIcon,
    questions: [
      {
        question: "Where are my downloads?",
        answer:
          "Open My Purchases in your dashboard. Every product you paid for has a download button.",
      },
      {
        question: "Can I download a file again?",
        answer:
          "Yes, any time. The file stays in My Purchases after your first download.",
      },
      {
        question: "Which file types will I get?",
        answer:
          "ZIP, PDF, FIG, PSD or PPTX. The type is shown on the product page before you pay.",
      },
    ],
  },
  {
    id: "selling",
    label: "Selling",
    Icon: StoreIcon,
    questions: [
      {
        question: "How do I become a seller?",
        answer:
          "Send the Become a Seller form with your store name and contact details. An admin reviews it.",
      },
      {
        question: "How much do I keep?",
        answer:
          "You keep 90% of every sale. PixelMart takes a 10% platform fee.",
      },
      {
        question: "What can I upload?",
        answer:
          "One ZIP, PDF, FIG, PSD or PPTX file up to 50 MB, with preview images. An admin checks it before it goes live.",
      },
    ],
  },
  {
    id: "account",
    label: "Your account",
    Icon: UserRoundIcon,
    questions: [
      {
        question: "How do I change my name or photo?",
        answer: "Open your profile in the dashboard and choose Update profile.",
      },
      {
        question: "Can I change my email?",
        answer:
          "No. Your sign-in email stays the same. You can change your name, photo and contact details.",
      },
      {
        question: "Who can write a review?",
        answer:
          "Only buyers who paid for the product, so every review comes from a real purchase.",
      },
    ],
  },
]
