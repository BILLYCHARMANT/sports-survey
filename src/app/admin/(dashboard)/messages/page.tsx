import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  let messages: Awaited<ReturnType<typeof prisma.contactMessage.findMany>> = [];
  try {
    messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch {
    messages = [];
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Contact Messages</h1>
        <p className="text-muted">
          Messages received through the contact form ({messages.length} total)
        </p>
      </div>

      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="card text-center text-muted">No messages yet.</div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`card ${!msg.read ? "border-l-4 border-l-primary" : ""}`}
            >
              <div className="mb-2 flex items-start justify-between">
                <div>
                  <h3 className="font-bold">{msg.subject}</h3>
                  <p className="text-sm text-muted">
                    {msg.name} · {msg.email}
                  </p>
                </div>
                <span className="text-xs text-muted">
                  {msg.createdAt.toLocaleString()}
                </span>
              </div>
              <p className="text-sm leading-relaxed">{msg.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
