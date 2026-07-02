import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { parseFormSections } from "@/lib/types";
import type { SubmissionAnswers } from "@/lib/api-types";
import { ApplicationDetailActions } from "@/components/admin/ApplicationDetailActions";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ApplicationDetailPage({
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

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">{submission.form.title}</h1>
          <p className="text-muted">
            Submitted {submission.submittedAt.toLocaleString()}
            {submission.questionnaireNo &&
              ` · Questionnaire #${submission.questionnaireNo}`}
          </p>
        </div>
        <ApplicationDetailActions
          id={submission.id}
          formTitle={submission.form.title}
        />
      </div>

      <div className="space-y-6">
        {sections.map((section) => (
          <div key={section.id} className="card">
            <h2 className="mb-4 font-bold">{section.title}</h2>
            <div className="space-y-4">
              {section.questions.map((q) => {
                const answer = answers[q.id];
                return (
                  <div
                    key={q.id}
                    className="border-b border-border/50 pb-4 last:border-0"
                  >
                    <p className="mb-1 text-sm font-medium text-muted">
                      {q.label}
                    </p>
                    <AnswerDisplay answer={answer} />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnswerDisplay({ answer }: { answer: unknown }) {
  if (answer === undefined || answer === null || answer === "") {
    return <p className="text-sm italic text-muted">No response</p>;
  }

  if (Array.isArray(answer)) {
    return (
      <ul className="list-inside list-disc text-sm">
        {answer.map((a) => (
          <li key={String(a)}>{String(a)}</li>
        ))}
      </ul>
    );
  }

  if (typeof answer === "object") {
    const record = answer as Record<string, string>;
    return (
      <div className="space-y-2 text-sm">
        {Object.entries(record).map(([stmt, val]) => (
          <div key={stmt} className="flex justify-between gap-4 rounded-lg bg-slate-50 px-3 py-2">
            <span>{stmt}</span>
            <span className="shrink-0 font-medium text-primary">{val}</span>
          </div>
        ))}
      </div>
    );
  }

  return <p className="text-sm">{String(answer)}</p>;
}
