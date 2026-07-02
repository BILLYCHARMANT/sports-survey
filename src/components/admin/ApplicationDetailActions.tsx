"use client";

import { CrudActions } from "./CrudActions";

interface ApplicationDetailActionsProps {
  id: string;
  formTitle: string;
}

export function ApplicationDetailActions({
  id,
  formTitle,
}: ApplicationDetailActionsProps) {
  return (
    <CrudActions
      editHref={`/admin/applications/${id}/edit`}
      deleteUrl={`/api/submissions/${id}`}
      deleteLabel={`submission for "${formTitle}"`}
      onDeleted={() => {
        window.location.href = "/admin/applications";
      }}
    />
  );
}
