import { prisma } from "@/lib/prisma";
import { ApplicationRowActions } from "@/components/admin/ApplicationRowActions";
import Link from "next/link";
import { Download } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ApplicationsPage() {
  let submissions: Awaited<
    ReturnType<
      typeof prisma.surveySubmission.findMany<{
        include: { form: { select: { title: true; slug: true } } };
      }>
    >
  > = [];

  try {
    submissions = await prisma.surveySubmission.findMany({
      orderBy: { submittedAt: "desc" },
      include: { form: { select: { title: true, slug: true } } },
    });
  } catch {
    submissions = [];
  }

  return (
    <div>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Applications</h1>
          <p className="text-muted">
            All survey submissions ({submissions.length} total)
          </p>
        </div>

        <Link
          href="/admin/applications/export"
          className="btn-secondary inline-flex items-center gap-2"
        >
          <Download className="h-4 w-4" />
          Export to Excel
        </Link>
      </div>

      <div className="card overflow-hidden !p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr className="text-left text-muted">
                <th className="px-6 py-4">#</th>
                <th className="px-6 py-4">Form</th>
                <th className="px-6 py-4">Questionnaire No.</th>
                <th className="px-6 py-4">Interviewer</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Submitted</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {submissions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-muted">
                    No submissions yet.
                  </td>
                </tr>
              ) : (
                submissions.map((sub, i) => (
                  <tr key={sub.id} className="border-t border-border/50">
                    <td className="px-6 py-4">{i + 1}</td>
                    <td className="px-6 py-4 font-medium">{sub.form.title}</td>
                    <td className="px-6 py-4">{sub.questionnaireNo || "—"}</td>
                    <td className="px-6 py-4">{sub.interviewer || "—"}</td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-medium text-teal-800">
                        {sub.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {sub.submittedAt.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <ApplicationRowActions
                        id={sub.id}
                        formTitle={sub.form.title}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
