import Link from "next/link";
import { PublicLayout } from "@/components/PublicLayout";
import {
  ArrowRight,
  BarChart3,
  ClipboardList,
  Shield,
  Users,
} from "lucide-react";

export default function HomePage() {
  return (
    <PublicLayout>
      <section className="gradient-hero relative overflow-hidden px-4 py-20 text-white sm:px-6 sm:py-28">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl animate-fade-in">
            <span className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur">
              Impact Assessment 2023–2026
            </span>
            <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Measuring the Impact of Youth Football Development
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-teal-100">
              SportsSurvey Portal supports the impact assessment of AMBASADORS
              GROUP RWANDA Ltd&apos;s support to the Football Academy at ES
              Sumba, Nyamagabe District. Collect, manage, and analyze survey data
              with ease.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/surveys"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-primary shadow-md transition-all hover:bg-teal-50 hover:shadow-lg active:scale-[0.98]"
              >
                Take a Survey
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/admin/login"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white transition-all hover:bg-white/20 active:scale-[0.98]"
              >
                Admin Dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold">How It Works</h2>
          <p className="mx-auto max-w-2xl text-muted">
            A complete solution for sports impact assessments — from data
            collection to insightful analytics.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: ClipboardList,
              title: "Digital Surveys",
              desc: "Interactive questionnaires for students, parents, coaches, and key informants.",
            },
            {
              icon: Users,
              title: "Multi-Stakeholder",
              desc: "Targeted forms for players, parents, coaches, and community leaders.",
            },
            {
              icon: BarChart3,
              title: "Data Analytics",
              desc: "Visual dashboards with charts, trends, and exportable reports.",
            },
            {
              icon: Shield,
              title: "Secure & Confidential",
              desc: "Protected responses with role-based admin access and ethical data handling.",
            },
          ].map((item) => (
            <div key={item.title} className="card group text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <item.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-2 font-bold">{item.title}</h3>
              <p className="text-sm text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-100 px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-4 text-3xl font-bold">
                Football Academy at ES Sumba
              </h2>
              <p className="mb-4 leading-relaxed text-muted">
                From 2023 to 2026, AMBASADORS GROUP RWANDA Ltd has supported
                youth football development, improving sporting talent, enhancing
                educational opportunities through sports, and contributing to
                the social development of students in Nyamagabe District.
              </p>
              <p className="mb-6 leading-relaxed text-muted">
                This portal enables the systematic collection of data to evaluate
                relevance, effectiveness, efficiency, impact, and sustainability
                of the academy program.
              </p>
              <Link href="/surveys" className="btn-primary">
                View Available Surveys
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Target Respondents", value: "32" },
                { label: "Survey Forms", value: "4" },
                { label: "Assessment Period", value: "2023–26" },
                { label: "District", value: "Nyamagabe" },
              ].map((stat) => (
                <div key={stat.label} className="card text-center">
                  <div className="text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="mt-1 text-sm text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-r from-primary to-teal-700 p-8 text-center text-white sm:p-12">
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">
            Ready to Contribute?
          </h2>
          <p className="mx-auto mb-6 max-w-xl text-teal-100">
            Your participation helps improve youth sports development. Choose the
            survey that matches your role and share your experience.
          </p>
          <Link
            href="/surveys"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3 font-semibold text-primary transition hover:bg-teal-50"
          >
            Start Survey
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
