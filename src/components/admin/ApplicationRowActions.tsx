"use client";

import { useRouter } from "next/navigation";
import { CrudActions } from "./CrudActions";

interface ApplicationRowActionsProps {
  id: string;
  formTitle: string;
}

export function ApplicationRowActions({ id, formTitle }: ApplicationRowActionsProps) {
  const router = useRouter();

  return (
    <CrudActions
      viewHref={`/admin/applications/${id}`}
      editHref={`/admin/applications/${id}/edit`}
      deleteUrl={`/api/submissions/${id}`}
      deleteLabel={`submission for "${formTitle}"`}
      onDeleted={() => {
        router.push("/admin/applications");
        router.refresh();
      }}
    />
  );
}
