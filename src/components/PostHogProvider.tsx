"use client"

import { useEffect } from "react"
import posthog from "posthog-js"
import { PostHogProvider as PHProvider } from "posthog-js/react"

// ============================================================================
// DEV/INTERNAL USER BLOCKLIST
// These emails will be opted out of all tracking when identified
// ============================================================================
const BLOCKED_EMAILS = [
  "jmsdevx@gmail.com",
  "enoch.roots@gmail.com",
  "soundblanket.shop@gmail.com",
  "kylel1213@gmail.com"
];

const OPT_OUT_STORAGE_KEY = "ph_opted_out";
const OPT_OUT_URL_PARAM = "__ph_opt_out";

/**
 * Check if we're running on localhost
 */
function isLocalhost(): boolean {
  if (typeof window === "undefined") return false
  const hostname = window.location.hostname
  return hostname === "localhost" || hostname === "127.0.0.1"
}

/**
 * Check if user has opted out via URL param or localStorage
 */
function checkOptOut(): boolean {
  if (typeof window === "undefined") return false
  
  // Check URL param first (e.g., ?__ph_opt_out=true)
  const urlParams = new URLSearchParams(window.location.search)
  if (urlParams.get(OPT_OUT_URL_PARAM) === "true") {
    // Persist to localStorage so it sticks
    localStorage.setItem(OPT_OUT_STORAGE_KEY, "true")
    console.info("[PostHog] Opted out via URL param - persisted to localStorage")
    return true
  }
  
  // Check localStorage for persisted opt-out
  if (localStorage.getItem(OPT_OUT_STORAGE_KEY) === "true") {
    console.info("[PostHog] Opted out via localStorage (previously set)")
    return true
  }
  
  return false
}

/**
 * Check if an email is in the blocklist
 */
export function isBlockedEmail(email: string): boolean {
  const normalizedEmail = email.toLowerCase().trim()
  return BLOCKED_EMAILS.some(blocked => blocked.toLowerCase() === normalizedEmail)
}

/**
 * Call this after identifying a user to opt them out if they're internal
 * Use in your identify flow: optOutIfInternal(email)
 */
export function optOutIfInternal(email: string): void {
  if (isBlockedEmail(email)) {
    posthog.opt_out_capturing()
    localStorage.setItem(OPT_OUT_STORAGE_KEY, "true")
    console.info(`[PostHog] Opted out internal user: ${email}`)
  }
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Disable all analytics on localhost
    if (isLocalhost()) {
      console.info("[PostHog] Disabled on localhost")
      return
    }

    // Check for opt-out before initializing
    const isOptedOut = checkOptOut()

    // Skip initialization if PostHog key is not configured
    const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY
    if (!posthogKey) {
      console.info("[PostHog] Skipped - no API key configured")
      return
    }

    posthog.init(posthogKey, {
      api_host: "/ingest",
      ui_host: "https://us.posthog.com",
      defaults: '2025-05-24',
      capture_exceptions: true,
      debug: process.env.NODE_ENV === "development",

      // === GUARDRAILS: Intentional tracking only ===
      // Disable autocapture - we only want our canonical events
      autocapture: false,

      // Disable heatmaps - not needed for conversion analysis
      enable_heatmaps: false,

      // Enable session recording globally for all visitors
      // Video playback available in PostHog dashboard
      disable_session_recording: false,

      // === SESSION RECORDING PRIVACY ===
      session_recording: {
        // Mask ALL input fields by default (emails, passwords, names, etc.)
        maskAllInputs: true,
        
        // Mask text in sensitive elements (add selectors as needed)
        maskTextSelector: "[data-ph-mask]",
        
        // Completely block recording of sensitive elements
        // These won't appear in recordings at all
        blockSelector: "[data-ph-block], .ph-no-capture",
      },
    })

    // If user previously opted out, ensure PostHog respects it
    if (isOptedOut) {
      posthog.opt_out_capturing()
      console.info("[PostHog] Capture disabled for opted-out user")
    }
  }, [])

  return <PHProvider client={posthog}>{children}</PHProvider>
}
