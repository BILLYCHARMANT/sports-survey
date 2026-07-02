import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Plus, Pencil } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function FormsPage() {
  let forms: Awaited<
    ReturnType<
      typeof prisma.surveyForm.findMany<{
        include: { _count: { select: { submissions: true } } };
      }>
    >
  > = [];

  try {
    forms = await prisma.surveyForm.findMany({
      orderBy: { createdAt: "desc" },
      include: { _count: { select: { submissions: true } } },
    });
  } catch {
    forms = [];
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Survey Forms</h1>
          <p className="text-muted">Manage questionnaires and create new forms</p>
        </div>
        <Link href="/admin/forms/new" className="btn-primary">
          <Plus className="h-4 w-4" />
          Create Form
        </Link>
      </div>

      <div className="grid gap-4">
        {forms.length === 0 ? (
          <div className="card text-center text-muted">
            No forms yet. Create your first survey form.
          </div>
        ) : (
          forms.map((form) => (
            <div
              key={form.id}
              className="card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold">{form.title}</h3>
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
                <p className="text-sm text-muted">{form.targetAudience}</p>
                <p className="mt-1 text-xs text-muted">
                  {form._count.submissions} submissions · /surveys/{form.slug}
                </p>
              </div>
              <Link
                href={`/admin/forms/${form.id}/edit`}
                className="btn-secondary !py-2 !text-sm"
              >
                <Pencil className="h-4 w-4" />
                Edit
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
