import LanguageHint from "@/components/LanguageHint"
import ConversionMetrics from "@/components/ConversionMetrics"
import localFont from "next/font/local"
import "../globals.css"

const nord = localFont({
  src: "../fonts/Nord-Bold.woff",
  weight: "700",
  variable: "--font-nord",
  display: "swap",
})

export const metadata = {
  metadataBase: new URL("https://heyabrar.com"),
  title: {
    default: "AI Product Architect & Development Consultant | HeyAbrar",
    template: "%s",
  },
  description:
    "Work directly with Abrar Ahmed, an independent AI engineer who builds AI products, improves RAG systems and takes prototypes into production.",
  applicationName: "HeyAbrar",
  authors: [{ name: "Abrar Ahmed", url: "https://heyabrar.com" }],
  creator: "Abrar Ahmed",
  publisher: "HeyAbrar",
  openGraph: {
    siteName: "HeyAbrar",
    url: "https://heyabrar.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={nord.variable}>
      <body><ConversionMetrics /><LanguageHint />{children}</body>
    </html>
  )
}
