import type { FormSection, Question } from "./types";
import type { SubmissionAnswers } from "./api-types";

export interface ValidationIssue {
  questionId: string;
  label: string;
}

function isEmptyString(value: unknown): boolean {
  return typeof value !== "string" || value.trim().length === 0;
}

export function isQuestionAnswered(
  question: Question,
  answers: SubmissionAnswers
): boolean {
  const value = answers[question.id];

  if (question.type === "checkbox") {
    return Array.isArray(value) && value.length > 0;
  }

  if (question.type === "likert" || question.type === "satisfaction") {
    if (!question.statements?.length) return false;
    const record = value as Record<string, string> | undefined;
    if (!record || typeof record !== "object") return false;
    return question.statements.every(
      (stmt) => typeof record[stmt] === "string" && record[stmt].length > 0
    );
  }

  if (question.type === "number") {
    return value !== undefined && value !== null && String(value).trim() !== "";
  }

  if (
    question.type === "text" ||
    question.type === "textarea" ||
    question.type === "radio" ||
    question.type === "rating" ||
    question.type === "yesno"
  ) {
    return !isEmptyString(value);
  }

  return value !== undefined && value !== null;
}

export function validateSection(
  section: FormSection,
  answers: SubmissionAnswers
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  for (const question of section.questions) {
    if (!question.required) continue;
    if (!isQuestionAnswered(question, answers)) {
      issues.push({ questionId: question.id, label: question.label });
    }
  }

  return issues;
}

export function validateAllSections(
  sections: FormSection[],
  answers: SubmissionAnswers
): ValidationIssue[] {
  return sections.flatMap((section) => validateSection(section, answers));
}
