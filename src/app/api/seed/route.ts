import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { seedDatabase } from "@/lib/seed";
import { handleApiError } from "@/lib/api-utils";

export async function POST(request: Request) {
  const session = await getSession();
  const seedSecret = process.env.SEED_SECRET;

  if (process.env.NODE_ENV === "production") {
    const authHeader = request.headers.get("authorization");
    const hasSecret =
      seedSecret && authHeader === `Bearer ${seedSecret}`;
    const isAdmin = session?.role === "ADMIN";

    if (!hasSecret && !isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  try {
    await seedDatabase();
    return NextResponse.json({ success: true, message: "Database seeded" });
  } catch (error) {
    return handleApiError(
      error,
      error instanceof Error ? error.message : "Seed failed"
    );
  }
}
