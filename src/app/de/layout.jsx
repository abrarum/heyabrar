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
    default: "KI-Beratung und Produktentwicklung | Abrar Ahmed",
    template: "%s",
  },
  description:
    "Ich bin Abrar Ahmed, unabhängiger KI-Architekt und Entwickler. Ich bringe KI-Prototypen in den produktiven Einsatz und verbessere bestehende RAG-Systeme.",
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
    <html lang="de" className={nord.variable}>
      <body><ConversionMetrics /><LanguageHint />{children}</body>
    </html>
  )
}
