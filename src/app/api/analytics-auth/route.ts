import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { password } = await request.json();
    
    const secret = process.env.ANALYTICS_PASSWORD;
    
    if (!secret) {
      console.error("[Analytics Auth] ANALYTICS_PASSWORD not configured");
      return NextResponse.json({ error: "Not configured" }, { status: 500 });
    }
    
    if (password === secret) {
      return NextResponse.json({ success: true });
    }
    
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

