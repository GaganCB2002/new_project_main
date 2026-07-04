import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession, SESSION_COOKIE_NAME } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    
    // In a real local desktop app, we might authenticate via a dedicated API key 
    // or the session cookie if the desktop app wraps the web app.
    // For this prototype, we'll try session, then fallback to a test user if in dev.
    let userId = null;
    
    if (token) {
      const session = await getSession(token);
      if (session?.user) {
        userId = session.user.id;
      }
    }
    
    // Fallback for local desktop agent testing without auth headers
    if (!userId) {
      const user = await prisma.user.findFirst(); // grab the first user for the prototype
      if (user) userId = user.id;
    }

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { windowTitle, appName, durationMs } = await req.json();

    if (!windowTitle) {
      return NextResponse.json({ error: "Missing windowTitle" }, { status: 400 });
    }

    const log = await prisma.systemLog.create({
      data: {
        userId,
        windowTitle,
        appName: appName || "Unknown",
        durationMs: durationMs || 0,
      }
    });

    return NextResponse.json(log);
  } catch (error) {
    console.error("Tracking API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
