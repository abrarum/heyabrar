"use client"

import { englishPath as route } from "@/lib/german-routes.mjs"
import { useEffect } from "react"

export default function ConversionMetrics() {
  useEffect(() => {
    if (
      location.hostname !== "heyabrar.com" ||
      navigator.globalPrivacyControl ||
      navigator.doNotTrack === "1"
    )
      return
    if (!document.getElementById("heyabrar-google-tag")) {
      window.dataLayer ??= []
      window.gtag = function () {
        window.dataLayer.push(arguments)
      }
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
      if (
        route(location.pathname).startsWith("/blog") &&
        link.matches(".journal-action")
      )
        record("blog_cta_click", url.pathname + url.hash)
      if (url.hostname === "cal.com") {
        const section = link.closest("section")
        const placement = link.dataset.calNamespace === "rag"
          ? "rag"
          : route(location.pathname) === "/shopify-custom-app-development"
            ? "shopify"
            : section?.id || (section ? "hero" : "other")
        record(
          "booking_click",
          ["hero", "about", "contact", "shopify", "rag"].includes(placement)
            ? placement
            : "other",
        )
      } else if (url.protocol === "mailto:") record("email_click")
      else if (
        url.origin === location.origin &&
        route(url.pathname).startsWith("/work/")
      ) {
        record(
          route(location.pathname).startsWith("/blog/")
            ? "blog_case_study_click"
            : "case_study_click",
          url.pathname,
        )
      }
    }
    function read(e) {
      if (route(location.pathname) === "/blog/" + e.detail)
        record("article_read_90", location.pathname)
    }
    function inquiry(e) {
      record("generate_lead", e.detail)
    }
    function booking(e) {
      if (e.detail?.event === "homepage_cal_bookingSuccessfulV2")
        record("booking_confirmed", "homepage")
      else if (e.detail?.event === "shopify_cal_bookingSuccessfulV2")
        record("booking_confirmed", "shopify")
      else if (e.detail?.event === "rag_cal_bookingSuccessfulV2")
        record("booking_confirmed", "rag")
    }
    window.addEventListener("article-read", read)
    document.addEventListener("click", click, true)
    window.addEventListener("inquiry-sent", inquiry)
    window.addEventListener("cal-booking-event", booking)
    return () => {
      window.removeEventListener("article-read", read)
      document.removeEventListener("click", click, true)
      window.removeEventListener("inquiry-sent", inquiry)
      window.removeEventListener("cal-booking-event", booking)
    }
  }, [])
  return null
}
