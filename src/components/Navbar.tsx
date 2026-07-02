"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ClipboardList } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/surveys", label: "Surveys" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-primary">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
            <ClipboardList className="h-5 w-5" />
          </span>
          <span className="text-lg text-foreground">
            Sports<span className="text-primary">Survey</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "bg-primary/10 text-primary"
                  : "text-muted hover:bg-slate-100 hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/admin/login" className="btn-primary ml-2 !py-2 !text-sm">
            Admin Login
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-4 py-3 font-medium ${
                  pathname === link.href ? "bg-primary/10 text-primary" : "text-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admin/login"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 text-center"
            >
              Admin Login
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
