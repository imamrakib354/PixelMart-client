import { pixelIcon } from "./pixel-icon"

/** Drawn lines (signs and handles) instead of filled shapes. */
const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const

/* ---------- Pages ---------- */

export const PixelOverview = pixelIcon(
  <>
    <rect x="3" y="3" width="8" height="8" rx="2.2" />
    <rect x="3" y="13" width="8" height="8" rx="2.2" />
    <rect x="13" y="13" width="8" height="8" rx="2.2" />
  </>,
  <rect x="14" y="3" width="7" height="7" rx="1.6" />
)

export const PixelCart = pixelIcon(
  <path d="M2.6 2.6h2a2 2 0 0 1 2 1.6l.5 2.4h13.2a1.6 1.6 0 0 1 1.6 2l-1.3 5.9a2.7 2.7 0 0 1-2.7 2.1h-9a2.7 2.7 0 0 1-2.6-2.1L4.4 4.9H2.6a1.2 1.2 0 0 1 0-2.3Z" />,
  <>
    <rect x="7.4" y="18.2" width="4" height="4" rx="1.1" />
    <rect x="15.3" y="18.2" width="4" height="4" rx="1.1" />
  </>
)

export const PixelBag = pixelIcon(
  <>
    <path d="M5.2 8.2h13.6a1 1 0 0 1 1 .9l.9 10.6a2.1 2.1 0 0 1-2.1 2.3H5.4a2.1 2.1 0 0 1-2.1-2.3l.9-10.6a1 1 0 0 1 1-.9Z" />
    <path {...line} strokeWidth={2.1} d="M8.4 9V6.4a3.6 3.6 0 0 1 7.2 0V9" />
  </>,
  <rect x="9.4" y="12.4" width="5.2" height="5.2" rx="1.3" />
)

export const PixelReview = pixelIcon(
  <path d="M5 2.8h14a2.7 2.7 0 0 1 2.7 2.7v9a2.7 2.7 0 0 1-2.7 2.7h-6l-4.8 4a.85.85 0 0 1-1.4-.65V17.2H5a2.7 2.7 0 0 1-2.7-2.7v-9A2.7 2.7 0 0 1 5 2.8Z" />,
  <path d="m12 5 1.5 3 3.4.5-2.5 2.4.6 3.4-3-1.6-3 1.6.6-3.4-2.5-2.4 3.4-.5Z" />
)

export const PixelUser = pixelIcon(
  <path d="M3.6 19.9c0-3.9 3.6-6.1 8.4-6.1s8.4 2.2 8.4 6.1c0 1-.8 1.8-1.8 1.8H5.4c-1 0-1.8-.8-1.8-1.8Z" />,
  <rect x="7.6" y="2.4" width="8.8" height="8.8" rx="2.8" />
)

export const PixelUsers = pixelIcon(
  <>
    <rect x="4.9" y="4" width="7.6" height="7.6" rx="2.4" />
    <path d="M1.7 19.4c0-3.6 3-5.6 7-5.6s7 2 7 5.6c0 .9-.7 1.6-1.6 1.6H3.3c-.9 0-1.6-.7-1.6-1.6Z" />
  </>,
  <>
    <rect x="15" y="5.4" width="5.8" height="5.8" rx="1.8" />
    <path d="M17.9 13.7c2.6.3 4.5 2.2 4.5 5.2 0 1.2-.8 2.1-1.9 2.1h-2.8c.3-.5.4-1 .4-1.6 0-2.2-.6-4-1.7-5.3.5-.3 1-.4 1.5-.4Z" />
  </>
)

export const PixelApplication = pixelIcon(
  <path d="M6.6 2.2h7.2L20 8.4v10.8a2.6 2.6 0 0 1-2.6 2.6H6.6A2.6 2.6 0 0 1 4 19.2V4.8a2.6 2.6 0 0 1 2.6-2.6Z" />,
  <>
    <rect x="9.5" y="8.8" width="5" height="5" rx="1.5" />
    <path d="M7.4 18.9c0-2.3 2-3.7 4.6-3.7s4.6 1.4 4.6 3.7Z" />
  </>
)

export const PixelProduct = pixelIcon(
  <>
    <path d="M2.8 8.5 11 12.9v9.2l-7.1-3.8a2.1 2.1 0 0 1-1.1-1.9Z" />
    <path d="M21.2 8.5 13 12.9v9.2l7.1-3.8a2.1 2.1 0 0 0 1.1-1.9Z" />
  </>,
  <path d="M11 2.1a2.1 2.1 0 0 1 2 0l7 3.8a.6.6 0 0 1 0 1L12 11.2 4 6.9a.6.6 0 0 1 0-1Z" />
)

export const PixelAddProduct = pixelIcon(
  <rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5" />,
  <path {...line} strokeWidth={3} d="M12 7.8v8.4M7.8 12h8.4" />
)

export const PixelSales = pixelIcon(
  <>
    <rect x="2.8" y="13" width="5" height="8.4" rx="1.5" />
    <rect x="9.5" y="8.4" width="5" height="13" rx="1.5" />
    <rect x="16.2" y="9.9" width="5" height="11.5" rx="1.5" />
  </>,
  <rect x="16.2" y="2.8" width="5" height="5" rx="1.4" />
)

export const PixelEarnings = pixelIcon(
  <>
    <rect x="2.8" y="16.6" width="14.6" height="4.8" rx="2" />
    <rect x="2.8" y="10.4" width="14.6" height="4.8" rx="2" />
  </>,
  <rect x="6.6" y="4.2" width="14.6" height="4.8" rx="2" />
)

export const PixelCard = pixelIcon(
  <rect x="2" y="4.4" width="20" height="15.2" rx="3.2" />,
  <>
    <rect x="2" y="7.8" width="20" height="3.4" />
    <rect x="5.4" y="14.2" width="4.8" height="2.5" rx=".8" />
  </>
)

export const PixelStore = pixelIcon(
  <path d="M4.4 12.6h15.2v6.5a2.6 2.6 0 0 1-2.6 2.6H7a2.6 2.6 0 0 1-2.6-2.6Z" />,
  <path d="M5.2 2.6h13.6l2.8 5.7a2.9 2.9 0 0 1-4.9 2 3.3 3.3 0 0 1-4.7 0 3.3 3.3 0 0 1-4.7 0 2.9 2.9 0 0 1-4.9-2Z" />
)

export const PixelSignOut = pixelIcon(
  <path d="M6 2.8h5.6A2.4 2.4 0 0 1 14 5.2v13.6a2.4 2.4 0 0 1-2.4 2.4H6a3 3 0 0 1-3-3V5.8a3 3 0 0 1 3-3Z" />,
  <path {...line} strokeWidth={2.4} d="M10.5 12H21m-3.7-3.8L21 12l-3.7 3.8" />
)

/* ---------- Figures ---------- */

export const PixelReceipt = pixelIcon(
  <path d="M4.8 4a1.8 1.8 0 0 1 1.8-1.8h10.8A1.8 1.8 0 0 1 19.2 4v18l-2.4-1.7-2.4 1.7-2.4-1.7L9.6 22l-2.4-1.7L4.8 22Z" />,
  <>
    <rect x="8" y="6.6" width="8" height="2.3" rx=".8" />
    <rect x="8" y="11.2" width="5" height="2.3" rx=".8" />
  </>
)

export const PixelWallet = pixelIcon(
  <>
    <rect x="2.4" y="6.8" width="18" height="14" rx="3" />
    <path d="M5.4 5.4 15.6 2.5a1.7 1.7 0 0 1 2.2 1.6v1.3Z" />
  </>,
  <rect x="14" y="11.2" width="7.8" height="5.4" rx="1.8" />
)

export const PixelStar = pixelIcon(
  <path d="M11.1 3.2a1 1 0 0 1 1.8 0l2.2 4.5 5.8 1.2a1 1 0 0 1 .5 1.7l-3.9 4 .9 5.4a1 1 0 0 1-1.4 1.1l-5-2.6-5 2.6A1 1 0 0 1 5.6 20l.9-5.4-3.9-4a1 1 0 0 1 .5-1.7l5.8-1.2Z" />,
  <rect x="17.6" y="1.8" width="4.6" height="4.6" rx="1.3" />
)

export const PixelPercent = pixelIcon(
  <rect x="2" y="2" width="20" height="20" rx="6.5" />,
  <>
    <rect x="6.5" y="6.5" width="4" height="4" rx="1.2" />
    <rect x="13.5" y="13.5" width="4" height="4" rx="1.2" />
    <path {...line} strokeWidth={2.2} d="m16.2 7.8-8.4 8.4" />
  </>
)

export const PixelLayers = pixelIcon(
  <path d="M5.7 8.2H8v4.6a3.2 3.2 0 0 0 3.2 3.2h4.6v2.3a3.2 3.2 0 0 1-3.2 3.2H5.7a3.2 3.2 0 0 1-3.2-3.2v-6.9a3.2 3.2 0 0 1 3.2-3.2Z" />,
  <rect x="9.9" y="2.5" width="11.6" height="11.6" rx="3" />
)

export const PixelDownload = pixelIcon(
  <path d="M2.8 13.8h4.7l1.4 2.5h6.2l1.4-2.5h4.7v5a2.8 2.8 0 0 1-2.8 2.8H5.6a2.8 2.8 0 0 1-2.8-2.8Z" />,
  <path d="M10 2.4h4v5.2h3.6L12 13.4 6.4 7.6H10Z" />
)

/* ---------- Statuses: a rounded tile with a sign ---------- */

const tile = <rect x="2" y="2" width="20" height="20" rx="6.5" />

export const PixelCheck = pixelIcon(
  tile,
  <path {...line} d="m7.5 12.5 3.2 3.2 6-6.9" />
)

export const PixelCross = pixelIcon(
  tile,
  <path {...line} d="m8.5 8.5 7 7m0-7-7 7" />
)

export const PixelClock = pixelIcon(
  tile,
  <path {...line} d="M12 7.2v5.2l3.4 2" />
)

export const PixelWaiting = pixelIcon(
  tile,
  <>
    <rect x="5.3" y="10.5" width="3.2" height="3.2" rx=".9" />
    <rect x="10.4" y="10.5" width="3.2" height="3.2" rx=".9" />
    <rect x="15.5" y="10.5" width="3.2" height="3.2" rx=".9" />
  </>
)

export const PixelBan = pixelIcon(
  tile,
  <rect x="6.5" y="10.3" width="11" height="3.4" rx="1.1" />
)

export const PixelAlert = pixelIcon(
  tile,
  <>
    <rect x="10.4" y="6" width="3.2" height="7.4" rx="1.2" />
    <rect x="10.4" y="15.2" width="3.2" height="3.2" rx="1" />
  </>
)

/* ---------- Actions: the pixel moves when the button is hovered ---------- */

export const PixelView = pixelIcon(
  <path d="M12 4.6c5 0 8.7 3.4 10.3 6.5a2 2 0 0 1 0 1.8c-1.6 3.1-5.3 6.5-10.3 6.5S3.3 16 1.7 12.9a2 2 0 0 1 0-1.8C3.3 8 7 4.6 12 4.6Z" />,
  <rect x="8.7" y="8.7" width="6.6" height="6.6" rx="1.9" />,
  "group-hover/icon:translate-x-[2.5px]"
)

export const PixelEdit = pixelIcon(
  <>
    <path d="M13.9 5.3 18.4 9.8 8.7 19.5l-5 1.5a.8.8 0 0 1-1-1l1.5-5Z" />
    <path d="m15.3 3.9 1-1a2.7 2.7 0 0 1 3.8 0l.7.7a2.7 2.7 0 0 1 0 3.8l-1 1Z" />
  </>,
  <rect x="15.2" y="16" width="5.4" height="5.4" rx="1.5" />,
  "group-hover/icon:scale-125"
)

export const PixelArchive = pixelIcon(
  <path d="M3.8 10.4h16.4v8.6a2.6 2.6 0 0 1-2.6 2.6H6.4A2.6 2.6 0 0 1 3.8 19Z" />,
  <rect x="2.2" y="3.4" width="19.6" height="5.4" rx="1.6" />,
  "group-hover/icon:-translate-y-[1.5px]"
)

export const PixelUnarchive = pixelIcon(
  <>
    <path d="M3.8 13.4h16.4V19a2.6 2.6 0 0 1-2.6 2.6H6.4A2.6 2.6 0 0 1 3.8 19Z" />
    <path {...line} d="M4.6 11.2 2.7 7.7m16.7 3.5 1.9-3.5" />
  </>,
  <rect x="8.7" y="4.8" width="6.6" height="6.6" rx="1.8" />,
  "group-hover/icon:-translate-y-[3px]"
)

export const PixelDelete = pixelIcon(
  <path d="M4.8 9.2h14.4L18.3 19.6A2.6 2.6 0 0 1 15.7 22H8.3a2.6 2.6 0 0 1-2.6-2.4Z" />,
  <path d="M9.6 2h4.8a1.2 1.2 0 0 1 1.2 1.2v.9h4a1.2 1.2 0 0 1 1.2 1.2v1.1a1.2 1.2 0 0 1-1.2 1.2H4.4a1.2 1.2 0 0 1-1.2-1.2V5.3a1.2 1.2 0 0 1 1.2-1.2h4v-.9A1.2 1.2 0 0 1 9.6 2Z" />,
  "origin-bottom-left group-hover/icon:-rotate-12"
)
