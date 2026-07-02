import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { MessageEditForm } from "@/components/admin/MessageEditForm";

export const dynamic = "force-dynamic";

export default async function MessageEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let message;
  try {
    message = await prisma.contactMessage.findUnique({ where: { id } });
  } catch {
    message = null;
  }

  if (!message) notFound();

  return (
    <MessageEditForm
      message={{
        id: message.id,
        name: message.name,
        email: message.email,
        subject: message.subject,
        message: message.message,
        read: message.read,
        createdAt: message.createdAt.toISOString(),
      }}
    />
  );
}
