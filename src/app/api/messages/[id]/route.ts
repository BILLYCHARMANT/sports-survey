import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { handleApiError } from "@/lib/api-utils";
import { ValidationError } from "@/lib/validators";

function parseUpdateMessage(body: unknown) {
  if (!body || typeof body !== "object") {
    throw new ValidationError("Invalid request body");
  }
  const data = body as Record<string, unknown>;
  return {
    read: typeof data.read === "boolean" ? data.read : undefined,
  };
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    const message = await prisma.contactMessage.findUnique({ where: { id } });
    if (!message) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(message);
  } catch (error) {
    return handleApiError(error, "Failed to fetch message");
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    const body = await request.json();
    const { read } = parseUpdateMessage(body);

    const message = await prisma.contactMessage.update({
      where: { id },
      data: { ...(read !== undefined ? { read } : {}) },
    });

    return NextResponse.json(message);
  } catch (error) {
    return handleApiError(error, "Failed to update message");
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    await prisma.contactMessage.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return handleApiError(error, "Failed to delete message");
  }
}
