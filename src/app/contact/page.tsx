"use client";

import { useState } from "react";
import { PublicLayout } from "@/components/PublicLayout";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to send message");
      }
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <PublicLayout>
      <section className="gradient-hero px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="mb-4 text-4xl font-bold">Contact Us</h1>
          <p className="mx-auto max-w-2xl text-teal-100">
            Have questions about the impact assessment or need support with
            surveys? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <div className="card">
              <MapPin className="mb-3 h-6 w-6 text-primary" />
              <h3 className="mb-1 font-bold">Location</h3>
              <p className="text-sm text-muted">
                ES Sumba Football Academy
                <br />
                Nyamagabe District
                <br />
                Southern Province, Rwanda
              </p>
            </div>
            <div className="card">
              <Mail className="mb-3 h-6 w-6 text-primary" />
              <h3 className="mb-1 font-bold">Email</h3>
              <p className="text-sm text-muted">info@sportsurvey.rw</p>
            </div>
            <div className="card">
              <Phone className="mb-3 h-6 w-6 text-primary" />
              <h3 className="mb-1 font-bold">Phone</h3>
              <p className="text-sm text-muted">+250 788 000 000</p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="card space-y-5">
              <h2 className="text-xl font-bold">Send a Message</h2>

              {status === "success" && (
                <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                  Thank you! Your message has been sent successfully.
                </div>
              )}
              {status === "error" && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {errorMsg}
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-border px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-border px-4 py-3 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Subject</label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-xl border border-border px-4 py-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl border border-border px-4 py-3 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary"
              >
                {status === "loading" ? "Sending..." : "Send Message"}
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
