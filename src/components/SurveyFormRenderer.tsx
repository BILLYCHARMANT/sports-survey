"use client";

import { useState } from "react";
import type { SubmissionAnswers } from "@/lib/api-types";
import type { FormSection, Question } from "@/lib/types";
import { CheckCircle2, ChevronLeft, ChevronRight, Send } from "lucide-react";

interface SurveyFormRendererProps {
  formId: string;
  formTitle: string;
  intro?: string | null;
  sections: FormSection[];
}

type Answers = SubmissionAnswers;

export function SurveyFormRenderer({
  formId,
  formTitle,
  intro,
  sections,
}: SurveyFormRendererProps) {
  const [currentSection, setCurrentSection] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const section = sections[currentSection];
  const progress = ((currentSection + 1) / sections.length) * 100;

  function setAnswer(id: string, value: Answers[string]) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  }

  function setLikertAnswer(
    questionId: string,
    statement: string,
    value: string
  ) {
    setAnswers((prev) => {
      const existing = (prev[questionId] as Record<string, string>) || {};
      return {
        ...prev,
        [questionId]: { ...existing, [statement]: value },
      };
    });
  }

  async function handleSubmit() {
    setSubmitting(true);
    setError("");
    try {
      const meta = answers as Record<string, string>;
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formId,
          questionnaireNo: meta.questionnaire_no || meta.interview_no || "",
          interviewer: meta.interviewer || "",
          answers,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Submission failed");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="animate-fade-in mx-auto max-w-lg rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
        <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-green-600" />
        <h2 className="mb-2 text-2xl font-bold text-green-900">Thank You!</h2>
        <p className="text-green-700">
          Your responses for <strong>{formTitle}</strong> have been submitted
          successfully. Your participation is greatly appreciated.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      {intro && (
        <div className="mb-8 rounded-2xl border border-primary/20 bg-primary/5 p-6 text-sm leading-relaxed text-slate-700">
          {intro}
        </div>
      )}

      <div className="mb-6">
        <div className="mb-2 flex justify-between text-sm text-muted">
          <span>
            Section {currentSection + 1} of {sections.length}
          </span>
          <span>{Math.round(progress)}% complete</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="survey-section card animate-fade-in">
        <h2 className="mb-1 text-xl font-bold text-foreground">{section.title}</h2>
        {section.description && (
          <p className="mb-6 text-sm text-muted">{section.description}</p>
        )}

        <div className="space-y-8">
          {section.questions.map((q) => (
            <QuestionField
              key={q.id}
              question={q}
              value={answers[q.id]}
              onChange={(val) => setAnswer(q.id, val)}
              onLikertChange={(stmt, val) => setLikertAnswer(q.id, stmt, val)}
            />
          ))}
        </div>
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setCurrentSection((s) => s - 1)}
          disabled={currentSection === 0}
          className="btn-secondary disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </button>

        {currentSection < sections.length - 1 ? (
          <button
            type="button"
            onClick={() => setCurrentSection((s) => s + 1)}
            className="btn-primary"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="btn-primary"
          >
            {submitting ? "Submitting..." : "Submit Survey"}
            <Send className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

function QuestionField({
  question,
  value,
  onChange,
  onLikertChange,
}: {
  question: Question;
  value: Answers[string] | undefined;
  onChange: (val: Answers[string]) => void;
  onLikertChange: (statement: string, val: string) => void;
}) {
  const inputClass =
    "w-full rounded-xl border border-border bg-white px-4 py-3 text-sm transition-colors focus:border-primary";

  if (question.type === "text" || question.type === "number") {
    return (
      <div>
        <label className="mb-2 block text-sm font-medium">
          {question.label}
          {question.required && <span className="text-red-500"> *</span>}
        </label>
        <input
          type={question.type}
          value={(value as string) || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={question.placeholder}
          className={inputClass}
          required={question.required}
        />
      </div>
    );
  }

  if (question.type === "textarea") {
    return (
      <div>
        <label className="mb-2 block text-sm font-medium">
          {question.label}
          {question.required && <span className="text-red-500"> *</span>}
        </label>
        <textarea
          value={(value as string) || ""}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          className={inputClass}
          required={question.required}
        />
      </div>
    );
  }

  if (question.type === "radio" || question.type === "rating") {
    return (
      <div>
        <p className="mb-3 text-sm font-medium">
          {question.label}
          {question.required && <span className="text-red-500"> *</span>}
        </p>
        <div className="flex flex-wrap gap-2">
          {question.options?.map((opt) => (
            <label
              key={opt}
              className={`cursor-pointer rounded-xl border px-4 py-2.5 text-sm transition-all ${
                value === opt
                  ? "border-primary bg-primary text-white shadow-md"
                  : "border-border bg-white hover:border-primary/50"
              }`}
            >
              <input
                type="radio"
                name={question.id}
                value={opt}
                checked={value === opt}
                onChange={() => onChange(opt)}
                className="sr-only"
              />
              {opt}
            </label>
          ))}
        </div>
      </div>
    );
  }

  if (question.type === "yesno") {
    return (
      <div>
        <p className="mb-3 text-sm font-medium">
          {question.label}
          {question.required && <span className="text-red-500"> *</span>}
        </p>
        <div className="flex gap-3">
          {["Yes", "No"].map((opt) => (
            <label
              key={opt}
              className={`flex-1 cursor-pointer rounded-xl border py-3 text-center text-sm font-medium transition-all ${
                value === opt
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-white hover:border-primary/50"
              }`}
            >
              <input
                type="radio"
                name={question.id}
                checked={value === opt}
                onChange={() => onChange(opt)}
                className="sr-only"
              />
              {opt}
            </label>
          ))}
        </div>
      </div>
    );
  }

  if (question.type === "checkbox") {
    const selected = (value as string[]) || [];
    return (
      <div>
        <p className="mb-3 text-sm font-medium">
          {question.label}
          {question.required && <span className="text-red-500"> *</span>}
        </p>
        <div className="space-y-2">
          {question.options?.map((opt) => (
            <label
              key={opt}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-all ${
                selected.includes(opt)
                  ? "border-primary bg-primary/5"
                  : "border-border bg-white hover:border-primary/30"
              }`}
            >
              <input
                type="checkbox"
                checked={selected.includes(opt)}
                onChange={(e) => {
                  if (e.target.checked) onChange([...selected, opt]);
                  else onChange(selected.filter((s) => s !== opt));
                }}
                className="h-4 w-4 rounded accent-primary"
              />
              {opt}
            </label>
          ))}
        </div>
      </div>
    );
  }

  if (
    question.type === "likert" ||
    question.type === "satisfaction"
  ) {
    const likertValue = (value as Record<string, string>) || {};
    return (
      <div>
        <p className="mb-4 text-sm font-medium">
          {question.label}
          {question.required && <span className="text-red-500"> *</span>}
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="py-2 pr-4 text-left font-medium text-muted">
                  Statement
                </th>
                {question.options?.map((opt) => (
                  <th
                    key={opt}
                    className="px-1 py-2 text-center text-xs font-medium text-muted"
                  >
                    {opt}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {question.statements?.map((stmt) => (
                <tr key={stmt} className="border-b border-border/50">
                  <td className="py-3 pr-4">{stmt}</td>
                  {question.options?.map((opt) => (
                    <td key={opt} className="px-1 py-3 text-center">
                      <input
                        type="radio"
                        name={`${question.id}-${stmt}`}
                        checked={likertValue[stmt] === opt}
                        onChange={() => onLikertChange(stmt, opt)}
                        className="h-4 w-4 accent-primary"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return null;
}
