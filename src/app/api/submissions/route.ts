import { NextResponse } from "next/server";
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { handleApiError } from "@/lib/api-utils";
import { parseCreateSubmissionRequest } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { formId, questionnaireNo, interviewer, answers } =
      parseCreateSubmissionRequest(body);

    const form = await prisma.surveyForm.findUnique({ where: { id: formId } });
    if (!form || form.status !== "ACTIVE") {
      return NextResponse.json(
        { error: "Form not found or inactive" },
        { status: 404 }
      );
    }

    const session = await getSession();

    const submission = await prisma.surveySubmission.create({
      data: {
        formId,
        questionnaireNo: questionnaireNo || null,
        interviewer: interviewer || null,
        respondentType: form.targetAudience,
        answers: answers as unknown as Prisma.InputJsonValue,
        submittedBy: session?.id || null,
        status: "SUBMITTED",
      },
    });

    return NextResponse.json({ id: submission.id });
  } catch (error) {
    return handleApiError(error, "Submission failed");
  }
}

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const submissions = await prisma.surveySubmission.findMany({
      orderBy: { submittedAt: "desc" },
      include: { form: { select: { title: true } } },
    });
    return NextResponse.json(submissions);
  } catch (error) {
    return handleApiError(error, "Failed to fetch submissions");
  }
}
