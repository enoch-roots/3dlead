// This file configures the initialization of Sentry for edge features (middleware, edge routes).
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
});
