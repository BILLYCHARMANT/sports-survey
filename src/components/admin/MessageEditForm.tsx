"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MessageRowActions } from "@/components/admin/MessageRowActions";

interface MessageEditFormProps {
  message: {
    id: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    read: boolean;
    createdAt: string;
  };
}

export function MessageEditForm({ message }: MessageEditFormProps) {
  const router = useRouter();
  const [read, setRead] = useState(message.read);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`/api/messages/${message.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");
      setSaved(true);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <Link
        href="/admin/messages"
        className="mb-6 inline-flex items-center gap-1 text-sm text-primary hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Messages
      </Link>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Edit Message</h1>
          <p className="text-muted">{message.subject}</p>
        </div>
        <MessageRowActions id={message.id} subject={message.subject} />
      </div>

      <form onSubmit={handleSave} className="card space-y-4">
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}
        {saved && (
          <div className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
            Message updated successfully.
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-muted">From</p>
            <p className="font-medium">{message.name}</p>
          </div>
          <div>
            <p className="text-sm text-muted">Email</p>
            <p className="font-medium">{message.email}</p>
          </div>
        </div>

        <div>
          <p className="text-sm text-muted">Received</p>
          <p className="font-medium">
            {new Date(message.createdAt).toLocaleString()}
          </p>
        </div>

        <div>
          <p className="text-sm text-muted">Message</p>
          <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed">
            {message.message}
          </p>
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={read}
            onChange={(e) => setRead(e.target.checked)}
            className="h-4 w-4 rounded border-border"
          />
          Mark as read
        </label>

        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
