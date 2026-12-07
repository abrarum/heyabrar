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
    default: "HeyAbrar | AI and Full-stack Engineer",
    template: "%s",
  },
  description:
    "Abrar entwickelt KI-Produkte und Software für Unternehmen.",
  applicationName: "HeyAbrar",
  authors: [{ name: "Abrar", url: "https://heyabrar.com" }],
  creator: "Abrar",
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
    <html lang="de" className={nord.variable}>
      <body><ConversionMetrics /><LanguageHint />{children}</body>
    </html>
  )
}
