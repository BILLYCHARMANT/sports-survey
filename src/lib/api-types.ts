import type { FormStatus, Role, SubmissionStatus } from "@/generated/prisma/client";
import type { FormSection, QuestionType } from "./types";

/** Survey answer value stored in JSON */
export type AnswerValue = string | string[] | Record<string, string>;

export type SubmissionAnswers = Record<string, AnswerValue>;

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: {
    id: string;
    email: string;
    name: string;
    role: Role;
  };
}

export interface ContactRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface CreateUserRequest {
  name: string;
  email: string;
  password: string;
  role?: Role;
}

export interface CreateFormRequest {
  title: string;
  slug?: string;
  description?: string;
  intro?: string;
  targetAudience?: string;
  sections: FormSection[];
  status?: FormStatus;
}

export interface UpdateFormRequest {
  title: string;
  description?: string;
  intro?: string;
  targetAudience?: string;
  sections: FormSection[];
  status: FormStatus;
}

export interface CreateSubmissionRequest {
  formId: string;
  questionnaireNo?: string;
  interviewer?: string;
  answers: SubmissionAnswers;
}

export interface ApiErrorResponse {
  error: string;
  details?: string;
}

export interface DashboardStatCard {
  label: string;
  value: number;
  href: string;
  badge?: number;
}

export interface AnalyticsFormData {
  formId: string;
  formTitle: string;
  submissionCount: number;
  likertQuestions: {
    id: string;
    label: string;
    distribution: Record<string, number>;
  }[];
}

export const QUESTION_TYPES: QuestionType[] = [
  "text",
  "number",
  "textarea",
  "radio",
  "checkbox",
  "likert",
  "satisfaction",
  "rating",
  "yesno",
];

export const ROLES: Role[] = ["ADMIN", "ENUMERATOR", "VIEWER"];

export const FORM_STATUSES: FormStatus[] = ["DRAFT", "ACTIVE", "CLOSED"];

export const SUBMISSION_STATUSES: SubmissionStatus[] = [
  "DRAFT",
  "SUBMITTED",
  "REVIEWED",
];
