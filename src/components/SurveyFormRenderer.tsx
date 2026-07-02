"use client";

import { useState, type ReactNode } from "react";
import type { SubmissionAnswers } from "@/lib/api-types";
import type { FormSection, Question } from "@/lib/types";
import {
  validateAllSections,
  validateSection,
  type ValidationIssue,
} from "@/lib/survey-validation";
import { CheckCircle2, ChevronLeft, ChevronRight, Send } from "lucide-react";

interface EditMeta {
  status?: string;
  questionnaireNo?: string;
  interviewer?: string;
}

interface SurveyFormRendererProps {
  formId: string;
  formTitle: string;
  intro?: string | null;
  sections: FormSection[];
  submissionId?: string;
  initialAnswers?: SubmissionAnswers;
  editMode?: boolean;
  editMeta?: EditMeta;
  onSaved?: () => void;
}

type Answers = SubmissionAnswers;

export function SurveyFormRenderer({
  formId,
  formTitle,
  intro,
  sections,
  submissionId,
  initialAnswers,
  editMode = false,
  editMeta,
  onSaved,
}: SurveyFormRendererProps) {
  const [currentSection, setCurrentSection] = useState(0);
  const [answers, setAnswers] = useState<Answers>(initialAnswers || {});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Set<string>>(new Set());

  const section = sections[currentSection];
  const progress = ((currentSection + 1) / sections.length) * 100;

  function applyValidationIssues(issues: ValidationIssue[]) {
    setFieldErrors(new Set(issues.map((issue) => issue.questionId)));
    if (issues.length > 0) {
      setError(
        `Please answer all required questions before continuing (${issues.length} remaining).`
      );
      return false;
    }
    setFieldErrors(new Set());
    setError("");
    return true;
  }

  function handleNext() {
    const issues = validateSection(section, answers);
    if (!applyValidationIssues(issues)) return;
    setCurrentSection((s) => s + 1);
  }

  async function handleSubmit() {
    const issues = validateAllSections(sections, answers);
    if (!applyValidationIssues(issues)) {
      const firstIssueSection = sections.findIndex(
        (s) => validateSection(s, answers).length > 0
      );
      if (firstIssueSection >= 0) {
        setCurrentSection(firstIssueSection);
      }
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const meta = answers as Record<string, string>;
      const payload = {
        questionnaireNo:
          editMeta?.questionnaireNo ??
          meta.questionnaire_no ??
          meta.interview_no ??
          "",
        interviewer: editMeta?.interviewer ?? meta.interviewer ?? "",
        ...(editMeta?.status ? { status: editMeta.status } : {}),
        answers,
      };

      const res = await fetch(
        editMode && submissionId
          ? `/api/submissions/${submissionId}`
          : "/api/submissions",
        {
          method: editMode && submissionId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            editMode && submissionId
              ? payload
              : { formId, ...payload }
          ),
        }
      );
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || (editMode ? "Update failed" : "Submission failed"));
      }
      if (editMode && onSaved) {
        onSaved();
        return;
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  function setAnswer(id: string, value: Answers[string]) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    setFieldErrors((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    if (fieldErrors.size <= 1) setError("");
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
    setFieldErrors((prev) => {
      if (!prev.has(questionId)) return prev;
      const next = new Set(prev);
      next.delete(questionId);
      return next;
    });
    if (fieldErrors.size <= 1) setError("");
  }

  const sectionIssues = validateSection(section, answers);
  const canProceed = sectionIssues.length === 0;

  if (submitted) {
    return (
      <div className="animate-fade-in mx-auto max-w-lg rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
        <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-green-600" />
        <h2 className="mb-2 text-2xl font-bold text-green-900">
          {editMode ? "Changes Saved!" : "Thank You!"}
        </h2>
        <p className="text-green-700">
          {editMode ? (
            <>The submission for <strong>{formTitle}</strong> has been updated successfully.</>
          ) : (
            <>
              Your responses for <strong>{formTitle}</strong> have been submitted
              successfully. Your participation is greatly appreciated.
            </>
          )}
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
              hasError={fieldErrors.has(q.id)}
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

      {!canProceed && (
        <p className="mt-4 text-sm text-amber-700">
          {sectionIssues.length === 1
            ? "1 required question still needs an answer in this section."
            : `${sectionIssues.length} required questions still need answers in this section.`}
        </p>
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
            onClick={handleNext}
            disabled={!canProceed}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting || !canProceed}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? "Saving..." : editMode ? "Save Changes" : "Submit Survey"}
            <Send className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

function FieldWrapper({
  hasError,
  children,
}: {
  hasError?: boolean;
  children: ReactNode;
}) {
  if (!hasError) return <>{children}</>;
  return (
    <div className="rounded-xl border border-red-300 bg-red-50/40 p-4">
      {children}
    </div>
  );
}

function QuestionField({
  question,
  value,
  hasError,
  onChange,
  onLikertChange,
}: {
  question: Question;
  value: Answers[string] | undefined;
  hasError?: boolean;
  onChange: (val: Answers[string]) => void;
  onLikertChange: (statement: string, val: string) => void;
}) {
  const inputClass =
    "w-full rounded-xl border bg-white px-4 py-3 text-sm transition-colors focus:border-primary";
  const borderClass = hasError
    ? "border-red-400 ring-2 ring-red-100"
    : "border-border";

  if (question.type === "text" || question.type === "number") {
    return (
      <FieldWrapper hasError={hasError}>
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
            className={`${inputClass} ${borderClass}`}
          />
          {hasError && (
            <p className="mt-1.5 text-xs text-red-600">This question is required.</p>
          )}
        </div>
      </FieldWrapper>
    );
  }

  if (question.type === "textarea") {
    return (
      <FieldWrapper hasError={hasError}>
        <div>
          <label className="mb-2 block text-sm font-medium">
            {question.label}
            {question.required && <span className="text-red-500"> *</span>}
          </label>
          <textarea
            value={(value as string) || ""}
            onChange={(e) => onChange(e.target.value)}
            rows={4}
            className={`${inputClass} ${borderClass}`}
          />
          {hasError && (
            <p className="mt-1.5 text-xs text-red-600">This question is required.</p>
          )}
        </div>
      </FieldWrapper>
    );
  }

  if (question.type === "radio" || question.type === "rating") {
    return (
      <FieldWrapper hasError={hasError}>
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
                    : hasError
                      ? "border-red-300 bg-white hover:border-red-400"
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
          {hasError && (
            <p className="mt-1.5 text-xs text-red-600">Please select an option.</p>
          )}
        </div>
      </FieldWrapper>
    );
  }

  if (question.type === "yesno") {
    return (
      <FieldWrapper hasError={hasError}>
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
                    : hasError
                      ? "border-red-300 bg-white hover:border-red-400"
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
          {hasError && (
            <p className="mt-1.5 text-xs text-red-600">Please select Yes or No.</p>
          )}
        </div>
      </FieldWrapper>
    );
  }

  if (question.type === "checkbox") {
    const selected = (value as string[]) || [];
    return (
      <FieldWrapper hasError={hasError}>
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
                    : hasError
                      ? "border-red-300 bg-white hover:border-red-400"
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
          {hasError && (
            <p className="mt-1.5 text-xs text-red-600">
              Please select at least one option.
            </p>
          )}
        </div>
      </FieldWrapper>
    );
  }

  if (question.type === "likert" || question.type === "satisfaction") {
    const likertValue = (value as Record<string, string>) || {};
    return (
      <FieldWrapper hasError={hasError}>
        <div>
          <p className="mb-4 text-sm font-medium">
            {question.label}
            {question.required && <span className="text-red-500"> *</span>}
          </p>
          <div
            className={`overflow-x-auto rounded-xl ${hasError ? "border border-red-300" : ""}`}
          >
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
          {hasError && (
            <p className="mt-1.5 text-xs text-red-600">
              Please answer every statement in this table.
            </p>
          )}
        </div>
      </FieldWrapper>
    );
  }

  return null;
}
