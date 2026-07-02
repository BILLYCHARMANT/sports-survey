import { NextResponse } from "next/server";
import type { Prisma, SubmissionStatus } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { handleApiError } from "@/lib/api-utils";
import { isSubmissionAnswers } from "@/lib/validators";
import { ValidationError } from "@/lib/validators";

const STATUSES: SubmissionStatus[] = ["DRAFT", "SUBMITTED", "REVIEWED"];

function parseUpdateSubmission(body: unknown) {
  if (!body || typeof body !== "object") {
    throw new ValidationError("Invalid request body");
  }
  const data = body as Record<string, unknown>;
  if (!isSubmissionAnswers(data.answers)) {
    throw new ValidationError("Valid answers object is required");
  }
  if (data.status !== undefined && !STATUSES.includes(data.status as SubmissionStatus)) {
    throw new ValidationError("Invalid status");
  }
  return {
    questionnaireNo:
      typeof data.questionnaireNo === "string" ? data.questionnaireNo.trim() : null,
    interviewer: typeof data.interviewer === "string" ? data.interviewer.trim() : null,
    answers: data.answers,
    status: data.status as SubmissionStatus | undefined,
  };
}

async function requireAuth() {
  const session = await getSession();
  if (!session) return null;
  return session;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAuth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    const submission = await prisma.surveySubmission.findUnique({
      where: { id },
      include: { form: true },
    });
    if (!submission) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(submission);
  } catch (error) {
    return handleApiError(error, "Failed to fetch submission");
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAuth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    const body = await request.json();
    const { questionnaireNo, interviewer, answers, status } =
      parseUpdateSubmission(body);

    const submission = await prisma.surveySubmission.update({
      where: { id },
      data: {
        questionnaireNo,
        interviewer,
        answers: answers as unknown as Prisma.InputJsonValue,
        ...(status ? { status } : {}),
      },
      include: { form: { select: { title: true } } },
    });

    return NextResponse.json(submission);
  } catch (error) {
    return handleApiError(error, "Failed to update submission");
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAuth();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    await prisma.surveySubmission.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return handleApiError(error, "Failed to delete submission");
  }
}
