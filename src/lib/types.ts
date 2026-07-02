export type QuestionType =
  | "text"
  | "number"
  | "textarea"
  | "radio"
  | "checkbox"
  | "likert"
  | "satisfaction"
  | "rating"
  | "yesno";

export interface Question {
  id: string;
  type: QuestionType;
  label: string;
  options?: string[];
  statements?: string[];
  required?: boolean;
  placeholder?: string;
}

export interface FormSection {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
}

export interface SurveyFormData {
  title: string;
  slug: string;
  description: string;
  intro: string;
  targetAudience: string;
  sections: FormSection[];
}

export const LIKERT_OPTIONS = [
  "Strongly Disagree",
  "Disagree",
  "Neutral",
  "Agree",
  "Strongly Agree",
];

export const SATISFACTION_OPTIONS = [
  "Very Dissatisfied",
  "Dissatisfied",
  "Neutral",
  "Satisfied",
  "Very Satisfied",
];

export const RATING_OPTIONS = [
  "Very Low",
  "Low",
  "Moderate",
  "High",
  "Very High",
];

export function parseFormSections(sections: unknown): FormSection[] {
  if (!Array.isArray(sections)) return [];
  return sections as FormSection[];
}
