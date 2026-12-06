"use client"

import { useEffect } from "react"

export default function ConversionMetrics() {
  useEffect(() => {
    if (location.hostname !== "heyabrar.com" || navigator.globalPrivacyControl || navigator.doNotTrack === "1") return
    if (!document.getElementById("heyabrar-google-tag")) {
      window.dataLayer ??= []
      window.gtag = function () { window.dataLayer.push(arguments) }
      window.gtag("js", new Date())
      const script = document.createElement("script")
      script.id = "heyabrar-google-tag"
      script.async = true
      script.src = "https://www.googletagmanager.com/gtm.js?id=GTM-P6MLTTGD"
      document.head.appendChild(script)
    }

    function record(event, target = "") {
      window.gtag("event", event, { interaction_target: target })
    }

    function click(e) {
      const link = e.target.closest?.("a[href]")
      if (!link) return
      const url = new URL(link.href)
      if (url.hostname === "cal.com") {
        const section = link.closest("section")
        const placement = location.pathname === "/shopify-custom-app-development" ? "shopify"
          : section?.id || (section ? "hero" : "other")
        record("booking_click", ["hero","about","contact","shopify"].includes(placement) ? placement : "other")
      } else if (url.protocol === "mailto:") record("email_click")
      else if (url.origin === location.origin && url.pathname.startsWith("/work/")) {
        record("case_study_click", url.pathname)
      }
    }
    function inquiry(e) { record("generate_lead", e.detail) }
    function booking(e) {
      if (e.detail?.event === "shopify_cal_bookingSuccessfulV2") record("booking_confirmed")
    }
    document.addEventListener("click", click, true)
    window.addEventListener("inquiry-sent", inquiry)
    window.addEventListener("shopify-booking-event", booking)
    return () => {
      document.removeEventListener("click", click, true)
      window.removeEventListener("inquiry-sent", inquiry)
      window.removeEventListener("shopify-booking-event", booking)
    }
  }, [])
  return null
}
