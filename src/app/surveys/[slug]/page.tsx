import { notFound } from "next/navigation";
import { PublicLayout } from "@/components/PublicLayout";
import { SurveyFormRenderer } from "@/components/SurveyFormRenderer";
import { prisma } from "@/lib/prisma";
import { parseFormSections } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function SurveyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let form;
  try {
    form = await prisma.surveyForm.findUnique({ where: { slug } });
  } catch {
    form = null;
  }

  if (!form || form.status !== "ACTIVE") notFound();

  const sections = parseFormSections(form.sections);

  return (
    <PublicLayout>
      <section className="border-b border-border bg-white px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <p className="mb-1 text-sm font-medium text-primary">
            {form.targetAudience}
          </p>
          <h1 className="text-2xl font-bold sm:text-3xl">{form.title}</h1>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6">
        <SurveyFormRenderer
          formId={form.id}
          formTitle={form.title}
          intro={form.intro}
          sections={sections}
        />
      </section>
    </PublicLayout>
  );
}
