import { NextResponse } from "next/server";
import type { Role } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { getSession, hashPassword } from "@/lib/auth";
import { handleApiError } from "@/lib/api-utils";
import { ValidationError } from "@/lib/validators";
import { ROLES } from "@/lib/api-types";

function parseUpdateUser(body: unknown) {
  if (!body || typeof body !== "object") {
    throw new ValidationError("Invalid request body");
  }
  const data = body as Record<string, unknown>;
  if (typeof data.name !== "string" || !data.name.trim()) {
    throw new ValidationError("Name is required");
  }
  if (typeof data.email !== "string" || !data.email.trim()) {
    throw new ValidationError("Email is required");
  }
  if (data.role !== undefined && !ROLES.includes(data.role as Role)) {
    throw new ValidationError("Invalid role");
  }
  return {
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    role: data.role as Role | undefined,
    password: typeof data.password === "string" ? data.password : undefined,
  };
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    const body = await request.json();
    const { name, email, role, password } = parseUpdateUser(body);

    const existing = await prisma.user.findFirst({
      where: { email, NOT: { id } },
    });
    if (existing) {
      return NextResponse.json(
        { error: "Another user with this email already exists" },
        { status: 409 }
      );
    }

    const user = await prisma.user.update({
      where: { id },
      data: {
        name,
        email,
        ...(role ? { role } : {}),
        ...(password && password.length >= 6
          ? { password: await hashPassword(password) }
          : {}),
      },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    });

    return NextResponse.json(user);
  } catch (error) {
    return handleApiError(error, "Failed to update user");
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

  if (session.id === id) {
    return NextResponse.json(
      { error: "You cannot delete your own account" },
      { status: 400 }
    );
  }

  try {
    await prisma.user.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return handleApiError(error, "Failed to delete user");
  }
}
