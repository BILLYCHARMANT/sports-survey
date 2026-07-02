"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";

interface CrudActionsProps {
  viewHref?: string;
  editHref?: string;
  deleteUrl?: string;
  deleteLabel?: string;
  onDeleted?: () => void;
}

export function CrudActions({
  viewHref,
  editHref,
  deleteUrl,
  deleteLabel = "this item",
  onDeleted,
}: CrudActionsProps) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!deleteUrl) return;
    if (!confirm(`Are you sure you want to delete ${deleteLabel}? This cannot be undone.`)) {
      return;
    }

    setDeleting(true);
    try {
      const res = await fetch(deleteUrl, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Delete failed");
      }
      if (onDeleted) onDeleted();
      else router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="flex items-center gap-3">
      {viewHref && (
        <Link
          href={viewHref}
          className="inline-flex items-center gap-1 text-primary hover:underline"
        >
          <Eye className="h-4 w-4" />
          View
        </Link>
      )}
      {editHref && (
        <Link
          href={editHref}
          className="inline-flex items-center gap-1 text-amber-600 hover:underline"
        >
          <Pencil className="h-4 w-4" />
          Edit
        </Link>
      )}
      {deleteUrl && (
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          className="inline-flex items-center gap-1 text-red-600 hover:underline disabled:opacity-50"
        >
          <Trash2 className="h-4 w-4" />
          {deleting ? "Deleting..." : "Delete"}
        </button>
      )}
    </div>
  );
}
