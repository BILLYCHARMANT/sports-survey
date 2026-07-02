import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleApiError } from "@/lib/api-utils";
import { parseContactRequest } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = parseContactRequest(body);

    await prisma.contactMessage.create({ data });

    return NextResponse.json({ success: true });
  } catch (error) {
    return handleApiError(error, "Failed to send message");
  }
}
