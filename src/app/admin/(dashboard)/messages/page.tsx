import { prisma } from "@/lib/prisma";
import { MessageRowActions } from "@/components/admin/MessageRowActions";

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

      <div className="card overflow-hidden !p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr className="text-left text-muted">
                <th className="px-6 py-4">Subject</th>
                <th className="px-6 py-4">From</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Received</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {messages.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-muted">
                    No messages yet.
                  </td>
                </tr>
              ) : (
                messages.map((msg) => (
                  <tr
                    key={msg.id}
                    className={`border-t border-border/50 ${!msg.read ? "bg-primary/5" : ""}`}
                  >
                    <td className="px-6 py-4 font-medium">{msg.subject}</td>
                    <td className="px-6 py-4">
                      <div>{msg.name}</div>
                      <div className="text-xs text-muted">{msg.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          msg.read
                            ? "bg-slate-100 text-slate-600"
                            : "bg-primary/10 text-primary"
                        }`}
                      >
                        {msg.read ? "Read" : "Unread"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {msg.createdAt.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <MessageRowActions id={msg.id} subject={msg.subject} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
