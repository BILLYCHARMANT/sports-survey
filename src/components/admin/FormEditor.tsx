"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import type { FormSection, Question, QuestionType } from "@/lib/types";

const QUESTION_TYPES: { value: QuestionType; label: string }[] = [
  { value: "text", label: "Short Text" },
  { value: "number", label: "Number" },
  { value: "textarea", label: "Long Text" },
  { value: "radio", label: "Single Choice" },
  { value: "checkbox", label: "Multiple Choice" },
  { value: "yesno", label: "Yes/No" },
  { value: "likert", label: "Likert Scale" },
  { value: "satisfaction", label: "Satisfaction Scale" },
  { value: "rating", label: "Rating Scale" },
];

interface FormEditorProps {
  formId?: string;
  initial: {
    title: string;
    slug: string;
    description: string;
    intro: string;
    targetAudience: string;
    status: string;
    sections: FormSection[];
  };
}

export function FormEditor({ formId, initial }: FormEditorProps) {
  const router = useRouter();
  const isEdit = Boolean(formId);
  const [title, setTitle] = useState(initial.title);
  const [slug, setSlug] = useState(initial.slug);
  const [description, setDescription] = useState(initial.description);
  const [intro, setIntro] = useState(initial.intro);
  const [targetAudience, setTargetAudience] = useState(initial.targetAudience);
  const [status, setStatus] = useState(initial.status);
  const [sections, setSections] = useState<FormSection[]>(initial.sections);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function addSection() {
    setSections([
      ...sections,
      {
        id: `section-${sections.length + 1}`,
        title: `Section ${sections.length + 1}`,
        questions: [],
      },
    ]);
  }

  function addQuestion(sectionIndex: number) {
    const updated = [...sections];
    updated[sectionIndex].questions.push({
      id: `q-${Date.now()}`,
      type: "text",
      label: "New question",
      required: false,
    });
    setSections(updated);
  }

  function updateQuestion(
    sectionIndex: number,
    questionIndex: number,
    field: keyof Question,
    value: string | boolean | string[]
  ) {
    const updated = [...sections];
    const q = { ...updated[sectionIndex].questions[questionIndex] };
    (q as Record<string, unknown>)[field] = value;
    updated[sectionIndex].questions[questionIndex] = q;
    setSections(updated);
  }

  function removeQuestion(sectionIndex: number, questionIndex: number) {
    const updated = [...sections];
    updated[sectionIndex].questions.splice(questionIndex, 1);
    setSections(updated);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const url = isEdit ? `/api/forms/${formId}` : "/api/forms";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug: slug || title.toLowerCase().replace(/\s+/g, "-"),
          description,
          intro,
          targetAudience,
          sections,
          status: isEdit ? status : "ACTIVE",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save");
      router.push("/admin/forms");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <Link
        href="/admin/forms"
        className="mb-6 inline-flex items-center gap-1 text-sm text-primary hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Forms
      </Link>

      <h1 className="mb-6 text-2xl font-bold">
        {isEdit ? "Edit Survey Form" : "Create New Survey Form"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="card grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">Form Title</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-border px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">URL Slug</label>
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              disabled={isEdit}
              className="w-full rounded-xl border border-border px-4 py-2.5 text-sm disabled:bg-slate-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">
              Target Audience
            </label>
            <input
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              className="w-full rounded-xl border border-border px-4 py-2.5 text-sm"
            />
          </div>
          {isEdit && (
            <div>
              <label className="mb-1 block text-sm font-medium">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-border px-4 py-2.5 text-sm"
              >
                <option value="DRAFT">Draft</option>
                <option value="ACTIVE">Active</option>
                <option value="CLOSED">Closed</option>
              </select>
            </div>
          )}
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium">Description</label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-border px-4 py-2.5 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium">Introduction</label>
            <textarea
              value={intro}
              onChange={(e) => setIntro(e.target.value)}
              rows={3}
              className="w-full rounded-xl border border-border px-4 py-2.5 text-sm"
            />
          </div>
        </div>

        {sections.map((section, si) => (
          <div key={section.id} className="card">
            <input
              value={section.title}
              onChange={(e) => {
                const updated = [...sections];
                updated[si].title = e.target.value;
                setSections(updated);
              }}
              className="mb-4 w-full border-b border-border pb-2 text-lg font-bold"
            />

            {section.questions.map((q, qi) => (
              <div
                key={q.id}
                className="mb-4 rounded-xl border border-border bg-slate-50 p-4"
              >
                <div className="mb-3 grid gap-3 sm:grid-cols-2">
                  <input
                    value={q.label}
                    onChange={(e) =>
                      updateQuestion(si, qi, "label", e.target.value)
                    }
                    className="rounded-lg border border-border px-3 py-2 text-sm"
                  />
                  <select
                    value={q.type}
                    onChange={(e) =>
                      updateQuestion(si, qi, "type", e.target.value)
                    }
                    className="rounded-lg border border-border px-3 py-2 text-sm"
                  >
                    {QUESTION_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                {(q.type === "radio" ||
                  q.type === "checkbox" ||
                  q.type === "rating") && (
                  <input
                    value={(q.options || []).join(", ")}
                    onChange={(e) =>
                      updateQuestion(
                        si,
                        qi,
                        "options",
                        e.target.value.split(",").map((s) => s.trim())
                      )
                    }
                    placeholder="Options (comma-separated)"
                    className="mb-2 w-full rounded-lg border border-border px-3 py-2 text-sm"
                  />
                )}

                {(q.type === "likert" || q.type === "satisfaction") && (
                  <>
                    <input
                      value={(q.statements || []).join(" | ")}
                      onChange={(e) =>
                        updateQuestion(
                          si,
                          qi,
                          "statements",
                          e.target.value.split("|").map((s) => s.trim())
                        )
                      }
                      placeholder="Statements (separated by |)"
                      className="mb-2 w-full rounded-lg border border-border px-3 py-2 text-sm"
                    />
                    <input
                      value={(q.options || []).join(", ")}
                      onChange={(e) =>
                        updateQuestion(
                          si,
                          qi,
                          "options",
                          e.target.value.split(",").map((s) => s.trim())
                        )
                      }
                      placeholder="Scale options (comma-separated)"
                      className="w-full rounded-lg border border-border px-3 py-2 text-sm"
                    />
                  </>
                )}

                <div className="mt-2 flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={q.required || false}
                      onChange={(e) =>
                        updateQuestion(si, qi, "required", e.target.checked)
                      }
                    />
                    Required
                  </label>
                  <button
                    type="button"
                    onClick={() => removeQuestion(si, qi)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() => addQuestion(si)}
              className="text-sm text-primary hover:underline"
            >
              + Add Question
            </button>
          </div>
        ))}

        <button type="button" onClick={addSection} className="btn-secondary">
          <Plus className="h-4 w-4" />
          Add Section
        </button>

        <div className="flex gap-3">
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? "Saving..." : isEdit ? "Update Form" : "Create Form"}
          </button>
          <Link href="/admin/forms" className="btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
