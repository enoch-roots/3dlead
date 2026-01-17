"use client";

import { useEffect } from "react";
import posthog from "posthog-js";
import { captureAttribution, getAttribution } from "@/lib/utm-tracking";

/**
 * Check if we're running on localhost (disable analytics)
 */
function isLocalhost(): boolean {
  if (typeof window === "undefined") return false;
  const hostname = window.location.hostname;
  return hostname === "localhost" || hostname === "127.0.0.1";
}

/**
 * Captures UTM parameters and click IDs from URL on mount.
 * Sends attribution to PostHog immediately (before email submission).
 * Add this to layout.tsx to capture attribution on every page load.
 */
export default function AttributionCapture() {
  useEffect(() => {
    // 1. Capture to localStorage (persists 90 days) - always do this even on localhost
    captureAttribution();

    // 2. Skip PostHog on localhost
    if (isLocalhost()) return;

    // 3. Send to PostHog immediately (even before email submission)
    // Small delay to ensure PostHog is initialized
    const timer = setTimeout(() => {
      try {
        if (!posthog.__loaded) return;

        const attribution = getAttribution();
        
        // Set attribution as user properties on the anonymous user
        // These will be preserved when we later identify them by email
        if (Object.keys(attribution).length > 0) {
          // set_once: only set if not already set (first touch attribution)
          posthog.people.set_once({
            initial_utm_source: attribution.utm_source,
            initial_utm_medium: attribution.utm_medium,
            initial_utm_campaign: attribution.utm_campaign,
            initial_landing_page: attribution.landing_page,
            initial_referrer: attribution.referrer,
            first_seen_at: attribution.first_touch,
          });
          
          // set: always update (last touch)
          posthog.people.set({
            last_seen_at: attribution.last_touch,
            last_landing_page: window.location.pathname,
          });
        }

        // Track page view with full attribution data
        posthog.capture("$pageview", {
          // UTM Parameters
          utm_source: attribution.utm_source || null,
          utm_medium: attribution.utm_medium || null,
          utm_campaign: attribution.utm_campaign || null,
          utm_content: attribution.utm_content || null,
          utm_term: attribution.utm_term || null,
          // Click IDs (all platforms)
          fbclid: attribution.fbclid || null,
          gclid: attribution.gclid || null,
          ttclid: attribution.ttclid || null,
          msclkid: attribution.msclkid || null,
          // Context
          landing_page: attribution.landing_page || window.location.pathname,
          referrer: attribution.referrer || document.referrer || null,
          first_seen_at: attribution.first_touch || null,
          last_seen_at: attribution.last_touch || null,
          // Page metadata
          page_title: document.title || null,
          page_url: window.location.href,
          // Derived source for easy filtering
          acquisition_source: deriveAcquisitionSource(attribution),
        });
      } catch (error) {
        console.error("[Attribution] Failed to send to PostHog:", error);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return null;
}

/**
 * Derive a clean acquisition source label from attribution data
 */
function deriveAcquisitionSource(attribution: {
  utm_source?: string;
  fbclid?: string;
  gclid?: string;
  ttclid?: string;
  msclkid?: string;
  referrer?: string;
}): string {
  // Direct UTM source
  if (attribution.utm_source) {
    return attribution.utm_source;
  }

  // Click ID based (paid traffic)
  if (attribution.fbclid) return "facebook_ads";
  if (attribution.gclid) return "google_ads";
  if (attribution.ttclid) return "tiktok_ads";
  if (attribution.msclkid) return "bing_ads";

  // Referrer based
  if (attribution.referrer) {
    try {
      const referrerHost = new URL(attribution.referrer).hostname;
      if (referrerHost.includes("instagram")) return "instagram";
      if (referrerHost.includes("facebook")) return "facebook";
      if (referrerHost.includes("tiktok")) return "tiktok";
      if (referrerHost.includes("youtube")) return "youtube";
      if (referrerHost.includes("google")) return "google_organic";
      if (referrerHost.includes("l.instagram.com")) return "instagram";
      return referrerHost;
    } catch {
      return "referral";
    }
  }

  return "direct";
}

