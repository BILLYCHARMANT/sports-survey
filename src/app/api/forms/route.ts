import { NextResponse } from "next/server";
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { handleApiError } from "@/lib/api-utils";
import { parseCreateFormRequest, slugifyTitle } from "@/lib/validators";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { title, slug, description, intro, targetAudience, sections, status } =
      parseCreateFormRequest(body);

    const finalSlug = slug || slugifyTitle(title);

    const existing = await prisma.surveyForm.findUnique({
      where: { slug: finalSlug },
    });
    if (existing) {
      return NextResponse.json(
        { error: "A form with this slug already exists" },
        { status: 409 }
      );
    }

    const form = await prisma.surveyForm.create({
      data: {
        title,
        slug: finalSlug,
        description,
        intro,
        targetAudience,
        sections: sections as unknown as Prisma.InputJsonValue,
        status: status || "DRAFT",
      },
    });

    return NextResponse.json(form);
  } catch (error) {
    return handleApiError(error, "Failed to create form");
  }
}

export async function GET() {
  try {
    const forms = await prisma.surveyForm.findMany({
      where: { status: "ACTIVE" },
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        targetAudience: true,
      },
    });
    return NextResponse.json(forms);
  } catch (error) {
    return handleApiError(error, "Failed to fetch forms");
  }
}
