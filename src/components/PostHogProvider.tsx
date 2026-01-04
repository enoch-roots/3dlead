"use client"

import { useEffect } from "react"
import posthog from "posthog-js"
import { PostHogProvider as PHProvider } from "posthog-js/react"

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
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
