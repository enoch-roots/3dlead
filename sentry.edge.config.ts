// This file configures the initialization of Sentry for edge features (middleware, edge routes).
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://1b31ef2b0f1830ee770b88bfe46ab9df@o4504481211482112.ingest.us.sentry.io/4510631556415488",

  // Performance Monitoring - lower in production to reduce costs
  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1.0,

  // Environment tag
  environment: process.env.NODE_ENV,
});
