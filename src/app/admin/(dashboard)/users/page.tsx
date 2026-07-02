import { prisma } from "@/lib/prisma";
import { UserForm } from "@/components/admin/UserForm";
import { UserRowActions } from "@/components/admin/UserRowActions";

export const dynamic = "force-dynamic";

export default async function UsersPage() {
  let users: Awaited<ReturnType<typeof prisma.user.findMany>> = [];
  try {
    users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
  } catch {
    users = [];
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Users</h1>
        <p className="text-muted">Manage admin, enumerator, and viewer accounts</p>
      </div>

      <div className="mb-8">
        <UserForm />
      </div>

      <div className="card overflow-hidden !p-0">
        <table className="w-full text-sm">
          <thead className="bg-slate-50">
            <tr className="text-left text-muted">
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Created</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t border-border/50">
                <td className="px-6 py-4 font-medium">{user.name}</td>
                <td className="px-6 py-4">{user.email}</td>
                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      user.role === "ADMIN"
                        ? "bg-purple-100 text-purple-800"
                        : user.role === "ENUMERATOR"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {user.createdAt.toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <UserRowActions
                    user={{
                      id: user.id,
                      name: user.name,
                      email: user.email,
                      role: user.role,
                      createdAt: user.createdAt.toISOString(),
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
