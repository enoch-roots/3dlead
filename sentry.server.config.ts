// This file configures the initialization of Sentry on the server.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://1b31ef2b0f1830ee770b88bfe46ab9df@o4504481211482112.ingest.us.sentry.io/4510631556415488",

  // Disable Sentry in development
  enabled: process.env.NODE_ENV === "production",

  // Performance Monitoring
  tracesSampleRate: 0.1,

  // Environment tag
  environment: process.env.NODE_ENV,

  // Before sending, redact sensitive data
  beforeSend(event) {
    // Redact email addresses from error messages
    if (event.message) {
      event.message = event.message.replace(
        /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
        "[REDACTED_EMAIL]"
      );
    }
    return event;
  },
});
