"use client";

import { useRouter } from "next/navigation";
import { CrudActions } from "./CrudActions";

interface FormRowActionsProps {
  formId: string;
  formTitle: string;
}

export function FormRowActions({ formId, formTitle }: FormRowActionsProps) {
  const router = useRouter();

  return (
    <CrudActions
      viewHref={`/admin/forms/${formId}`}
      editHref={`/admin/forms/${formId}/edit`}
      deleteUrl={`/api/forms/${formId}`}
      deleteLabel={`form "${formTitle}"`}
      onDeleted={() => {
        router.push("/admin/forms");
        router.refresh();
      }}
    />
  );
}
