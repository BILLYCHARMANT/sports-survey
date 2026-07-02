import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { FormEditor } from "@/components/admin/FormEditor";
import { parseFormSections } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function EditFormPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let form;
  try {
    form = await prisma.surveyForm.findUnique({ where: { id } });
  } catch {
    form = null;
  }

  if (!form) notFound();

  return (
    <FormEditor
      formId={form.id}
      initial={{
        title: form.title,
        slug: form.slug,
        description: form.description || "",
        intro: form.intro || "",
        targetAudience: form.targetAudience || "",
        status: form.status,
        sections: parseFormSections(form.sections),
      }}
    />
  );
}
