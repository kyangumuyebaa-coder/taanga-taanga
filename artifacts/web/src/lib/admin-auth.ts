import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase-admin";

/** Verify the signed session cookie for API routes. */
export async function requireAdmin(): Promise<NextResponse | null> {
  const session = (await cookies()).get("tt_session")?.value;

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await adminAuth.verifySessionCookie(session, true);
    return null;
  } catch (error) {
    console.warn("Admin session verification failed:", error);
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
