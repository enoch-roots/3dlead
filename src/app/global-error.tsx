"use client";

/**
 * Global Error Boundary
 * Catches errors in the root layout and reports them to Sentry.
 *
 * Docs: https://nextjs.org/docs/app/building-your-application/routing/error-handling
 */

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Report error to Sentry
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ backgroundColor: "#1a0938" }}>
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            fontFamily: "system-ui, sans-serif",
            color: "white",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              marginBottom: "1rem",
            }}
          >
            Something went wrong
          </h1>
          <p
            style={{
              color: "rgba(255, 255, 255, 0.7)",
              marginBottom: "2rem",
              maxWidth: "400px",
            }}
          >
            We&apos;ve been notified and are working on a fix. Please try again.
          </p>
          <button
            onClick={reset}
            style={{
              backgroundColor: "#34d399",
              color: "#1a0938",
              padding: "0.75rem 2rem",
              borderRadius: "0.75rem",
              border: "none",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}

