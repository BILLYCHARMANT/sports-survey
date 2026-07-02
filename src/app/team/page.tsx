import { PublicLayout } from "@/components/PublicLayout";
import { Mail, User } from "lucide-react";

const teamMembers = [
  {
    name: "Dr. Jean Baptiste Nkurunziza",
    role: "Lead Researcher",
    bio: "Expert in sports development impact assessments with over 15 years of experience in youth program evaluation across East Africa.",
    email: "j.nkurunziza@sportsurvey.rw",
  },
  {
    name: "Marie Claire Uwase",
    role: "Data Collection Coordinator",
    bio: "Coordinates field data collection, enumerator training, and quality assurance for survey responses at ES Sumba.",
    email: "m.uwase@sportsurvey.rw",
  },
  {
    name: "Patrick Habimana",
    role: "Sports Development Specialist",
    bio: "Former national team coach with deep knowledge of football academy operations and youth talent development pathways.",
    email: "p.habimana@sportsurvey.rw",
  },
  {
    name: "Grace Mukamana",
    role: "Community Engagement Officer",
    bio: "Facilitates stakeholder engagement with parents, school management, and community leaders in Nyamagabe District.",
    email: "g.mukamana@sportsurvey.rw",
  },
  {
    name: "Eric Nshimiyimana",
    role: "Data Analyst",
    bio: "Handles quantitative and qualitative data analysis, producing insights and visualizations for the impact assessment report.",
    email: "e.nshimiyimana@sportsurvey.rw",
  },
  {
    name: "Alice Uwimana",
    role: "Project Administrator",
    bio: "Manages project logistics, documentation review, and coordination with AMBASADORS GROUP RWANDA Ltd representatives.",
    email: "a.uwimana@sportsurvey.rw",
  },
];

export default function TeamPage() {
  return (
    <PublicLayout>
      <section className="gradient-hero px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="mb-4 text-4xl font-bold">Our Team</h1>
          <p className="mx-auto max-w-2xl text-teal-100">
            Meet the dedicated professionals conducting the Football Academy
            Impact Assessment at ES Sumba, Nyamagabe District.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, i) => (
            <div
              key={member.name}
              className="card animate-fade-in text-center"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-teal-700 text-white">
                <User className="h-10 w-10" />
              </div>
              <h3 className="mb-1 text-lg font-bold">{member.name}</h3>
              <p className="mb-3 text-sm font-medium text-primary">{member.role}</p>
              <p className="mb-4 text-sm leading-relaxed text-muted">{member.bio}</p>
              <a
                href={`mailto:${member.email}`}
                className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                {member.email}
              </a>
            </div>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}
