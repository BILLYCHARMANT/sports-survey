import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { MessageRowActions } from "@/components/admin/MessageRowActions";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function MessageViewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let message;
  try {
    message = await prisma.contactMessage.findUnique({ where: { id } });
    if (message && !message.read) {
      await prisma.contactMessage.update({
        where: { id },
        data: { read: true },
      });
      message = { ...message, read: true };
    }
  } catch {
    message = null;
  }

  if (!message) notFound();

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
          <h1 className="text-2xl font-bold">{message.subject}</h1>
          <p className="text-muted">
            {message.name} · {message.email}
          </p>
        </div>
        <MessageRowActions id={message.id} subject={message.subject} />
      </div>

      <div className="card space-y-4">
        <div className="flex items-center justify-between text-sm text-muted">
          <span>{message.createdAt.toLocaleString()}</span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
              message.read
                ? "bg-slate-100 text-slate-600"
                : "bg-primary/10 text-primary"
            }`}
          >
            {message.read ? "Read" : "Unread"}
          </span>
        </div>
        <p className="whitespace-pre-wrap leading-relaxed">{message.message}</p>
      </div>
    </div>
  );
}
