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
      <section className="gradient-hero px-4 py-10 text-white sm:px-6">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="mb-2 text-3xl font-bold sm:text-4xl">Available Surveys</h1>
          <p className="mx-auto max-w-2xl text-sm text-teal-100 sm:text-base">
            Select the questionnaire that matches your role. All responses are
            confidential and used only for the impact assessment.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {forms.length === 0 ? (
          <div className="card text-center !p-6">
            <ClipboardList className="mx-auto mb-3 h-10 w-10 text-muted" />
            <h2 className="mb-1 text-lg font-bold">No Surveys Available Yet</h2>
            <p className="text-sm text-muted">
              Surveys will appear here once the database is connected and seeded.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {forms.map((form) => {
              const sections = parseFormSections(form.sections);
              const questionCount = sections.reduce(
                (acc, s) => acc + s.questions.length,
                0
              );
              return (
                <div
                  key={form.id}
                  className="card group flex flex-col !p-4 transition-shadow hover:shadow-md"
                >
                  <div className="mb-2 flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <ClipboardList className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold leading-snug sm:text-base">
                        {form.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-primary">
                        {form.targetAudience}
                      </p>
                    </div>
                  </div>
                  <p className="mb-3 line-clamp-2 flex-1 text-xs text-muted sm:text-sm">
                    {form.description}
                  </p>
                  <div className="mb-3 flex gap-3 text-[11px] text-muted">
                    <span>{sections.length} sections</span>
                    <span>{questionCount} questions</span>
                  </div>
                  <Link
                    href={`/surveys/${form.slug}`}
                    className="btn-primary !py-2 !text-sm w-full justify-center text-center"
                  >
                    Start Survey
                    <ArrowRight className="h-3.5 w-3.5" />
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
