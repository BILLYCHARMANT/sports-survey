import type { FormStatus, Role } from "@/generated/prisma/client";
import type {
  ContactRequest,
  CreateFormRequest,
  CreateSubmissionRequest,
  CreateUserRequest,
  LoginRequest,
  SubmissionAnswers,
  UpdateFormRequest,
} from "./api-types";
import { FORM_STATUSES, QUESTION_TYPES, ROLES } from "./api-types";
import type { FormSection, Question } from "./types";

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isEmail(value: unknown): value is string {
  return (
    isNonEmptyString(value) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  );
}

function isQuestion(value: unknown): value is Question {
  if (!value || typeof value !== "object") return false;
  const q = value as Record<string, unknown>;
  return (
    isNonEmptyString(q.id) &&
    isNonEmptyString(q.label) &&
    typeof q.type === "string" &&
    QUESTION_TYPES.includes(q.type as Question["type"])
  );
}

function isFormSection(value: unknown): value is FormSection {
  if (!value || typeof value !== "object") return false;
  const section = value as Record<string, unknown>;
  return (
    isNonEmptyString(section.id) &&
    isNonEmptyString(section.title) &&
    Array.isArray(section.questions) &&
    section.questions.every(isQuestion)
  );
}

function isFormSections(value: unknown): value is FormSection[] {
  return Array.isArray(value) && value.length > 0 && value.every(isFormSection);
}

function isRole(value: unknown): value is Role {
  return typeof value === "string" && ROLES.includes(value as Role);
}

function isFormStatus(value: unknown): value is FormStatus {
  return typeof value === "string" && FORM_STATUSES.includes(value as FormStatus);
}

function isAnswerValue(value: unknown): boolean {
  if (typeof value === "string" || typeof value === "number") return true;
  if (Array.isArray(value)) {
    return value.every((item) => typeof item === "string");
  }
  if (value && typeof value === "object") {
    return Object.values(value as Record<string, unknown>).every(
      (item) => typeof item === "string"
    );
  }
  return false;
}

export function isSubmissionAnswers(value: unknown): value is SubmissionAnswers {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return Object.values(value as Record<string, unknown>).every(isAnswerValue);
}

export function parseLoginRequest(body: unknown): LoginRequest {
  if (!body || typeof body !== "object") {
    throw new ValidationError("Invalid request body");
  }
  const data = body as Record<string, unknown>;
  if (!isEmail(data.email)) {
    throw new ValidationError("Valid email is required");
  }
  if (!isNonEmptyString(data.password)) {
    throw new ValidationError("Password is required");
  }
  return { email: data.email.trim().toLowerCase(), password: data.password };
}

export function parseContactRequest(body: unknown): ContactRequest {
  if (!body || typeof body !== "object") {
    throw new ValidationError("Invalid request body");
  }
  const data = body as Record<string, unknown>;
  if (!isNonEmptyString(data.name)) {
    throw new ValidationError("Name is required");
  }
  if (!isEmail(data.email)) {
    throw new ValidationError("Valid email is required");
  }
  if (!isNonEmptyString(data.subject)) {
    throw new ValidationError("Subject is required");
  }
  if (!isNonEmptyString(data.message)) {
    throw new ValidationError("Message is required");
  }
  return {
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    subject: data.subject.trim(),
    message: data.message.trim(),
  };
}

export function parseCreateUserRequest(body: unknown): CreateUserRequest {
  if (!body || typeof body !== "object") {
    throw new ValidationError("Invalid request body");
  }
  const data = body as Record<string, unknown>;
  if (!isNonEmptyString(data.name)) {
    throw new ValidationError("Name is required");
  }
  if (!isEmail(data.email)) {
    throw new ValidationError("Valid email is required");
  }
  if (!isNonEmptyString(data.password) || data.password.length < 6) {
    throw new ValidationError("Password must be at least 6 characters");
  }
  if (data.role !== undefined && !isRole(data.role)) {
    throw new ValidationError("Invalid role");
  }
  return {
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    password: data.password,
    role: data.role as Role | undefined,
  };
}

export function parseCreateFormRequest(body: unknown): CreateFormRequest {
  if (!body || typeof body !== "object") {
    throw new ValidationError("Invalid request body");
  }
  const data = body as Record<string, unknown>;
  if (!isNonEmptyString(data.title)) {
    throw new ValidationError("Title is required");
  }
  if (!isFormSections(data.sections)) {
    throw new ValidationError("At least one valid section with questions is required");
  }
  if (data.status !== undefined && !isFormStatus(data.status)) {
    throw new ValidationError("Invalid form status");
  }
  return {
    title: data.title.trim(),
    slug: isNonEmptyString(data.slug) ? data.slug.trim() : undefined,
    description: isNonEmptyString(data.description) ? data.description.trim() : "",
    intro: isNonEmptyString(data.intro) ? data.intro.trim() : "",
    targetAudience: isNonEmptyString(data.targetAudience)
      ? data.targetAudience.trim()
      : "",
    sections: data.sections,
    status: data.status as FormStatus | undefined,
  };
}

export function parseUpdateFormRequest(body: unknown): UpdateFormRequest {
  if (!body || typeof body !== "object") {
    throw new ValidationError("Invalid request body");
  }
  const data = body as Record<string, unknown>;
  if (!isNonEmptyString(data.title)) {
    throw new ValidationError("Title is required");
  }
  if (!isFormSections(data.sections)) {
    throw new ValidationError("At least one valid section with questions is required");
  }
  if (!isFormStatus(data.status)) {
    throw new ValidationError("Valid form status is required");
  }
  return {
    title: data.title.trim(),
    description: isNonEmptyString(data.description) ? data.description.trim() : "",
    intro: isNonEmptyString(data.intro) ? data.intro.trim() : "",
    targetAudience: isNonEmptyString(data.targetAudience)
      ? data.targetAudience.trim()
      : "",
    sections: data.sections,
    status: data.status,
  };
}

export function parseCreateSubmissionRequest(
  body: unknown
): CreateSubmissionRequest {
  if (!body || typeof body !== "object") {
    throw new ValidationError("Invalid request body");
  }
  const data = body as Record<string, unknown>;
  if (!isNonEmptyString(data.formId)) {
    throw new ValidationError("Form ID is required");
  }
  if (!isSubmissionAnswers(data.answers)) {
    throw new ValidationError("Valid answers object is required");
  }
  return {
    formId: data.formId.trim(),
    questionnaireNo: isNonEmptyString(data.questionnaireNo)
      ? data.questionnaireNo.trim()
      : undefined,
    interviewer: isNonEmptyString(data.interviewer)
      ? data.interviewer.trim()
      : undefined,
    answers: data.answers,
  };
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
