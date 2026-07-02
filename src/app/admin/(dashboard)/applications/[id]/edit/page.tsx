import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { parseFormSections } from "@/lib/types";
import type { SubmissionAnswers } from "@/lib/api-types";
import { SubmissionEditor } from "@/components/admin/SubmissionEditor";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function EditApplicationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let submission;
  try {
    submission = await prisma.surveySubmission.findUnique({
      where: { id },
      include: { form: true },
    });
  } catch {
    submission = null;
  }

  if (!submission) notFound();

  const sections = parseFormSections(submission.form.sections);
  const answers = submission.answers as SubmissionAnswers;

  return (
    <div>
      <Link
        href="/admin/applications"
        className="mb-6 inline-flex items-center gap-1 text-sm text-primary hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Applications
      </Link>

      <div className="mb-6">
        <h1 className="text-2xl font-bold">Edit Submission</h1>
        <p className="text-muted">{submission.form.title}</p>
      </div>

      <SubmissionEditor
        submissionId={submission.id}
        formId={submission.formId}
        formTitle={submission.form.title}
        sections={sections}
        initialAnswers={answers}
        initialStatus={submission.status}
        initialQuestionnaireNo={submission.questionnaireNo || ""}
        initialInterviewer={submission.interviewer || ""}
      />
    </div>
  );
}
