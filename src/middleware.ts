import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// ============================================================================
// SITE DISABLE CONFIGURATION
// Set to true to show the "unavailable" page to public visitors
// Set to false to restore normal site operation
// ============================================================================
const SITE_DISABLED = true;

// Secret key to bypass the block (add ?showcase=YOUR_KEY to any URL)
const SHOWCASE_KEY = "2026demo";

// Routes that are ALWAYS allowed (admin, api, etc.)
const ALLOWED_ROUTES = [
  "/admin",
  "/api",
  "/analytics",
  "/ads",
  "/content",
  "/custom-fields",
  "/_next",
  "/favicon.ico",
  "/images",
];

export function middleware(request: NextRequest) {
  // If site is not disabled, allow everything
  if (!SITE_DISABLED) {
    return NextResponse.next();
  }

  const { pathname, searchParams } = request.nextUrl;

  // Check for showcase bypass key
  if (searchParams.get("showcase") === SHOWCASE_KEY) {
    // Set a cookie to remember the bypass for this session
    const response = NextResponse.next();
    response.cookies.set("sb_showcase", "true", { 
      maxAge: 60 * 60 * 24, // 24 hours
      httpOnly: true,
    });
    return response;
  }

  // Check if user has showcase cookie
  if (request.cookies.get("sb_showcase")?.value === "true") {
    return NextResponse.next();
  }

  // Check if route is in allowed list
  for (const route of ALLOWED_ROUTES) {
    if (pathname.startsWith(route)) {
      return NextResponse.next();
    }
  }

  // Block and show unavailable page (503 + noindex so SEO stays intact)
  return new NextResponse(
    `<!DOCTYPE html>
<html>
<head>
  <title>Unavailable</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      background: #f0f0f0;
      font-family: "Times New Roman", Times, serif;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .container {
      background: #ffffff;
      border: 3px solid #333333;
      padding: 40px 30px;
      max-width: 500px;
      text-align: center;
      box-shadow: 5px 5px 0px #999999;
    }
    h1 {
      font-size: 24px;
      color: #990000;
      margin-bottom: 20px;
      text-transform: uppercase;
      letter-spacing: 2px;
      border-bottom: 2px dashed #990000;
      padding-bottom: 15px;
    }
    p {
      font-size: 16px;
      color: #333333;
      line-height: 1.8;
      margin-bottom: 15px;
    }
    .notice {
      background: #ffffcc;
      border: 1px solid #cccc00;
      padding: 15px;
      margin-top: 20px;
      font-size: 12px;
      color: #666600;
    }
    hr {
      border: none;
      border-top: 1px solid #cccccc;
      margin: 20px 0;
    }
    .footer {
      font-size: 11px;
      color: #999999;
      margin-top: 30px;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Product Currently Unavailable</h1>
    <p>This product is not currently available.</p>
    <hr>
    <p>No data is being collected or processed at this time.</p>
    <div class="notice">
      ⚠️ This site has been temporarily disabled.
    </div>
    <p class="footer">If you believe this is an error, please contact the site administrator.</p>
  </div>
</body>
</html>`,
    {
      status: 503,
      headers: {
        "Content-Type": "text/html",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    }
  );
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     */
    "/((?!_next/static|_next/image).*)",
  ],
};
