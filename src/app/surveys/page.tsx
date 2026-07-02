import Link from "next/link";
import { PublicLayout } from "@/components/PublicLayout";
import { prisma } from "@/lib/prisma";
import { ArrowRight, ClipboardList } from "lucide-react";
import { parseFormSections } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function SurveysPage() {
  let forms: Awaited<ReturnType<typeof prisma.surveyForm.findMany>> = [];
  try {
    forms = await prisma.surveyForm.findMany({
      where: { status: "ACTIVE" },
      orderBy: { createdAt: "asc" },
    });
  } catch {
    forms = [];
  }

  return (
    <PublicLayout>
      <section className="gradient-hero px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="mb-4 text-4xl font-bold">Available Surveys</h1>
          <p className="mx-auto max-w-2xl text-teal-100">
            Select the questionnaire that matches your role. All responses are
            confidential and used only for the impact assessment.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        {forms.length === 0 ? (
          <div className="card text-center">
            <ClipboardList className="mx-auto mb-4 h-12 w-12 text-muted" />
            <h2 className="mb-2 text-xl font-bold">No Surveys Available Yet</h2>
            <p className="text-muted">
              Surveys will appear here once the database is connected and seeded.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {forms.map((form) => {
              const sections = parseFormSections(form.sections);
              const questionCount = sections.reduce(
                (acc, s) => acc + s.questions.length,
                0
              );
              return (
                <div key={form.id} className="card group flex flex-col">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <ClipboardList className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold">{form.title}</h3>
                  <p className="mb-1 text-sm font-medium text-primary">
                    {form.targetAudience}
                  </p>
                  <p className="mb-4 flex-1 text-sm text-muted">
                    {form.description}
                  </p>
                  <div className="mb-4 flex gap-4 text-xs text-muted">
                    <span>{sections.length} sections</span>
                    <span>{questionCount} questions</span>
                  </div>
                  <Link
                    href={`/surveys/${form.slug}`}
                    className="btn-primary w-full text-center group-hover:shadow-lg"
                  >
                    Start Survey
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </PublicLayout>
  );
}
