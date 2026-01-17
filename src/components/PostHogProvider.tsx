"use client"

import { useEffect } from "react"
import posthog from "posthog-js"
import { PostHogProvider as PHProvider } from "posthog-js/react"

/**
 * Check if we're running on localhost
 */
function isLocalhost(): boolean {
  if (typeof window === "undefined") return false
  const hostname = window.location.hostname
  return hostname === "localhost" || hostname === "127.0.0.1"
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Disable all analytics on localhost
    if (isLocalhost()) {
      console.info("[PostHog] Disabled on localhost")
      return
    }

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

      // Disable session recording by default
      // Only enabled for high-intent users (vip_survey_started)
      disable_session_recording: true,
    })
  }, [])

  return <PHProvider client={posthog}>{children}</PHProvider>
}
