"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/utm-tracking";

/**
 * Captures UTM parameters and click IDs from URL on mount.
 * Add this to layout.tsx to capture attribution on every page load.
 */
export default function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);

  return null;
}

