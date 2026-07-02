import { NextResponse } from "next/server";
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { handleApiError } from "@/lib/api-utils";
import { parseUpdateFormRequest } from "@/lib/validators";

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
    const { title, description, intro, targetAudience, sections, status } =
      parseUpdateFormRequest(body);

    const form = await prisma.surveyForm.update({
      where: { id },
      data: {
        title,
        description,
        intro,
        targetAudience,
        sections: sections as unknown as Prisma.InputJsonValue,
        status,
      },
    });

    return NextResponse.json(form);
  } catch (error) {
    return handleApiError(error, "Failed to update form");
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
    await prisma.surveyForm.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return handleApiError(error, "Failed to delete form");
  }
}
