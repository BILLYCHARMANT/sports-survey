import Link from "next/link";
import { DashboardCharts } from "@/components/admin/DashboardCharts";
import { prisma } from "@/lib/prisma";
import { ClipboardList, FileText, MessageSquare, Users } from "lucide-react";

export const dynamic = "force-dynamic";

async function getStats() {
  try {
    const [forms, submissions, users, messages, unreadMessages] =
      await Promise.all([
        prisma.surveyForm.count(),
        prisma.surveySubmission.count(),
        prisma.user.count(),
        prisma.contactMessage.count(),
        prisma.contactMessage.count({ where: { read: false } }),
      ]);

    const formsWithCounts = await prisma.surveyForm.findMany({
      include: { _count: { select: { submissions: true } } },
    });

    const submissionsByForm = formsWithCounts.map((f) => ({
      name: f.title.length > 20 ? f.title.slice(0, 20) + "…" : f.title,
      count: f._count.submissions,
    }));

    const allSubmissions = await prisma.surveySubmission.findMany({
      select: { submittedAt: true, status: true },
      orderBy: { submittedAt: "asc" },
    });

    const monthMap = new Map<string, number>();
    for (const s of allSubmissions) {
      const key = s.submittedAt.toLocaleString("en", {
        month: "short",
        year: "2-digit",
      });
      monthMap.set(key, (monthMap.get(key) || 0) + 1);
    }
    const submissionsByMonth = Array.from(monthMap.entries()).map(
      ([month, count]) => ({ month, count })
    );

    const statusCounts = { SUBMITTED: 0, DRAFT: 0, REVIEWED: 0 };
    for (const s of allSubmissions) {
      statusCounts[s.status]++;
    }
    const statusBreakdown = Object.entries(statusCounts)
      .filter(([, v]) => v > 0)
      .map(([name, value]) => ({ name, value }));

    const recentSubmissions = await prisma.surveySubmission.findMany({
      take: 5,
      orderBy: { submittedAt: "desc" },
      include: { form: { select: { title: true } } },
    });

    return {
      forms,
      submissions,
      users,
      messages,
      unreadMessages,
      submissionsByForm,
      submissionsByMonth,
      statusBreakdown,
      recentSubmissions,
    };
  } catch {
    return {
      forms: 0,
      submissions: 0,
      users: 0,
      messages: 0,
      unreadMessages: 0,
      submissionsByForm: [],
      submissionsByMonth: [],
      statusBreakdown: [],
      recentSubmissions: [],
    };
  }
}

export default async function AdminDashboardPage() {
  const stats = await getStats();

  const statCards = [
    {
      label: "Total Submissions",
      value: stats.submissions,
      icon: FileText,
      color: "bg-teal-500",
      href: "/admin/applications",
    },
    {
      label: "Active Forms",
      value: stats.forms,
      icon: ClipboardList,
      color: "bg-blue-500",
      href: "/admin/forms",
    },
    {
      label: "Users",
      value: stats.users,
      icon: Users,
      color: "bg-purple-500",
      href: "/admin/users",
    },
    {
      label: "Messages",
      value: stats.messages,
      icon: MessageSquare,
      color: "bg-amber-500",
      href: "/admin/messages",
      badge: stats.unreadMessages,
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted">Overview of survey data and platform activity</p>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <Link key={card.label} href={card.href} className="card relative">
            {card.badge ? (
              <span className="absolute right-4 top-4 rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white">
                {card.badge} new
              </span>
            ) : null}
            <div className="flex items-center gap-4">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.color} text-white`}
              >
                <card.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold">{card.value}</p>
                <p className="text-sm text-muted">{card.label}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <DashboardCharts
        submissionsByForm={stats.submissionsByForm}
        submissionsByMonth={stats.submissionsByMonth}
        statusBreakdown={stats.statusBreakdown}
      />

      <div className="card mt-6">
        <h3 className="mb-4 font-bold">Recent Submissions</h3>
        {stats.recentSubmissions.length === 0 ? (
          <p className="text-sm text-muted">No submissions yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted">
                  <th className="pb-3 pr-4">Form</th>
                  <th className="pb-3 pr-4">Questionnaire #</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentSubmissions.map((sub) => (
                  <tr key={sub.id} className="border-b border-border/50">
                    <td className="py-3 pr-4">{sub.form.title}</td>
                    <td className="py-3 pr-4">
                      {sub.questionnaireNo || "—"}
                    </td>
                    <td className="py-3 pr-4">
                      <span className="rounded-full bg-teal-100 px-2 py-0.5 text-xs font-medium text-teal-800">
                        {sub.status}
                      </span>
                    </td>
                    <td className="py-3">
                      {sub.submittedAt.toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
