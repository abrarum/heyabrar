"use client"

import { useState } from "react"
import { CONTACT_FORM_TYPES, submitContactForm } from "@/lib/contactForm.mjs"

export default function Enquiry() {
  const [status, setStatus] = useState("idle")
  async function send(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const message = data.get("message").trim()
    if (!message || status === "sending") return
    setStatus("sending")
    try {
      const result = await submitContactForm(CONTACT_FORM_TYPES.RAG, {
        email: data.get("email").trim(),
        message,
      })
      setStatus(result.success ? "sent" : "error")
    } catch {
      setStatus("error")
    }
  }

  return (
    <details>
      <summary>Send a written enquiry</summary>
      {status === "sent" ? (
        <p role="status">Thank you. I’ll reply by email.</p>
      ) : (
        <form method="post" onSubmit={send}>
          <label>
            Your email
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              maxLength={254}
            />
          </label>
          <label>
            What did the chatbot get wrong?
            <textarea
              name="message"
              rows={4}
              required
              maxLength={5000}
              aria-describedby="privacy"
              onChange={(event) =>
                event.target.setCustomValidity(
                  event.target.value.trim()
                    ? ""
                    : "Please describe the problem.",
                )
              }
            />
          </label>
          <p className="minor" id="privacy">
            Please leave out customer details, confidential documents and login
            credentials.
          </p>
          <button className="btn" disabled={status === "sending"} type="submit">
            {status === "sending" ? "Sending…" : "Send enquiry"}
          </button>
          {status === "error" && (
            <p role="alert">
              I couldn’t receive your message. Please try again or email{" "}
              <a href="mailto:info@heyabrar.com">info@heyabrar.com</a>.
            </p>
          )}
        </form>
      )}
    </details>
  )
}
