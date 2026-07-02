"use client";

import { useRouter } from "next/navigation";
import { CrudActions } from "./CrudActions";

interface MessageRowActionsProps {
  id: string;
  subject: string;
}

export function MessageRowActions({ id, subject }: MessageRowActionsProps) {
  const router = useRouter();

  return (
    <CrudActions
      viewHref={`/admin/messages/${id}`}
      editHref={`/admin/messages/${id}/edit`}
      deleteUrl={`/api/messages/${id}`}
      deleteLabel={`message "${subject}"`}
      onDeleted={() => {
        router.push("/admin/messages");
        router.refresh();
      }}
    />
  );
}
