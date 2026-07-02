import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { parseFormSections } from "@/lib/types";
import { FormRowActions } from "@/components/admin/FormRowActions";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function FormViewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let form;
  try {
    form = await prisma.surveyForm.findUnique({
      where: { id },
      include: { _count: { select: { submissions: true } } },
    });
  } catch {
    form = null;
  }

  if (!form) notFound();

  const sections = parseFormSections(form.sections);

  return (
    <div>
      <Link
        href="/admin/forms"
        className="mb-6 inline-flex items-center gap-1 text-sm text-primary hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Forms
      </Link>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold">{form.title}</h1>
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                form.status === "ACTIVE"
                  ? "bg-green-100 text-green-800"
                  : form.status === "DRAFT"
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-slate-100 text-slate-600"
              }`}
            >
              {form.status}
            </span>
          </div>
          <p className="text-muted">{form.targetAudience}</p>
          <p className="mt-1 text-sm text-muted">
            {form._count.submissions} submissions · /surveys/{form.slug}
          </p>
        </div>
        <FormRowActions formId={form.id} formTitle={form.title} />
      </div>

      {form.description && (
        <p className="mb-6 text-sm text-muted">{form.description}</p>
      )}

      {form.intro && (
        <div className="card mb-6 text-sm leading-relaxed">{form.intro}</div>
      )}

      <div className="space-y-6">
        {sections.map((section) => (
          <div key={section.id} className="card">
            <h2 className="mb-4 font-bold">{section.title}</h2>
            <ol className="list-inside list-decimal space-y-2 text-sm">
              {section.questions.map((q) => (
                <li key={q.id}>
                  {q.label}
                  {q.required && (
                    <span className="ml-1 text-red-500">*</span>
                  )}
                  <span className="ml-2 text-xs text-muted">({q.type})</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
