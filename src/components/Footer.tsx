import Link from "next/link";
import { ClipboardList, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="mb-4 flex items-center gap-2 font-bold text-white">
            <ClipboardList className="h-5 w-5 text-primary" />
            SportsSurvey
          </div>
          <p className="text-sm leading-relaxed">
            Digital platform for sports impact assessments and survey management.
            Supporting the Football Academy at ES Sumba, Nyamagabe District.
          </p>
        </div>
        <div>
          <h3 className="mb-4 font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/surveys" className="hover:text-primary">
                Take a Survey
              </Link>
            </li>
            <li>
              <Link href="/team" className="hover:text-primary">
                Our Team
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-primary">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/admin/login" className="hover:text-primary">
                Admin Portal
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-semibold text-white">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              ES Sumba, Nyamagabe District, Rwanda
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              info@sportsurvey.rw
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} SportsSurvey Portal. AMBASADORS GROUP RWANDA Ltd Impact
        Assessment (2023–2026).
      </div>
    </footer>
  );
}
