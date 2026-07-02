import { prisma } from "@/lib/prisma";
import { AnalyticsView } from "@/components/admin/AnalyticsView";
import type { AnalyticsFormData, SubmissionAnswers } from "@/lib/api-types";
import { parseFormSections } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
  let forms: Awaited<
    ReturnType<
      typeof prisma.surveyForm.findMany<{
        include: { submissions: true };
      }>
    >
  > = [];

  try {
    forms = await prisma.surveyForm.findMany({
      include: { submissions: true },
    });
  } catch {
    forms = [];
  }

  const analyticsData: AnalyticsFormData[] = forms.map((form) => {
    const sections = parseFormSections(form.sections);
    const likertQuestions = sections.flatMap((s) =>
      s.questions.filter((q) => q.type === "likert" || q.type === "satisfaction")
    );

    const aggregated: Record<string, Record<string, number>> = {};

    for (const sub of form.submissions) {
      const answers = sub.answers as SubmissionAnswers;
      for (const q of likertQuestions) {
        const answer = answers[q.id];
        if (!answer || typeof answer !== "object" || Array.isArray(answer)) continue;
        if (!aggregated[q.id]) aggregated[q.id] = {};
        for (const [, val] of Object.entries(answer)) {
          aggregated[q.id][val] = (aggregated[q.id][val] || 0) + 1;
        }
      }
    }

    return {
      formId: form.id,
      formTitle: form.title,
      submissionCount: form.submissions.length,
      likertQuestions: likertQuestions.map((q) => ({
        id: q.id,
        label: q.label,
        distribution: aggregated[q.id] || {},
      })),
    };
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-muted">
          Detailed analysis of survey responses across all forms
        </p>
      </div>
      <AnalyticsView data={analyticsData} />
    </div>
  );
}
