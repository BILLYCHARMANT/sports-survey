import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { handleApiError } from "@/lib/api-utils";
import { parseFormSections } from "@/lib/types";
import type { SubmissionAnswers } from "@/lib/api-types";

export const dynamic = "force-dynamic";

function csvEscape(value: unknown): string {
  if (value === null || value === undefined) return "";
  const str = typeof value === "string" ? value : String(value);
  const escaped = str.replace(/"/g, '""');
  // CSV fields containing commas, quotes, or newlines must be quoted.
  if (/[",\r\n]/.test(escaped)) return `"${escaped}"`;
  return escaped;
}

function formatAnswer(value: unknown): string {
  if (value === null || value === undefined) return "";

  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);

  if (Array.isArray(value)) {
    return value.map((v) => formatAnswer(v)).filter(Boolean).join("; ");
  }

  if (typeof value === "object") {
    const record = value as Record<string, unknown>;
    const entries = Object.entries(record)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}: ${formatAnswer(v)}`)
      .filter((s) => !s.endsWith(": "));
    return entries.join(" | ");
  }

  return String(value);
}

export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const submissions = await prisma.surveySubmission.findMany({
      orderBy: { submittedAt: "desc" },
      include: { form: true },
    });

    // Build a unified column set across all forms:
    // columnKey = `${formSlug}__${questionId}`
    const staticHeaders = [
      "Submission ID",
      "Form",
      "Questionnaire No.",
      "Interviewer",
      "Status",
      "Submitted At",
    ];
    const columnKeys: string[] = [];
    const headerByKey = new Map<string, string>();

    for (const sub of submissions) {
      const sections = parseFormSections(sub.form.sections);
      for (const section of sections) {
        for (const q of section.questions) {
          const key = `${sub.form.slug}__${q.id}`;
          if (!headerByKey.has(key)) {
            headerByKey.set(
              key,
              `${sub.form.title} - ${q.label}`
            );
            columnKeys.push(key);
          }
        }
      }
    }

    const headers = [...staticHeaders, ...columnKeys];

    const lines: string[] = [];
    lines.push(headers.map(csvEscape).join(","));

    for (const sub of submissions) {
      const answers = sub.answers as unknown as SubmissionAnswers;
      const valuesByKey = new Map<string, string>();

      for (const key of columnKeys) {
        const [formSlug, questionId] = key.split("__");
        if (formSlug !== sub.form.slug) continue;
        valuesByKey.set(key, formatAnswer((answers as Record<string, unknown>)[questionId]));
      }

      const row = [
        sub.id,
        sub.form.title,
        sub.questionnaireNo ?? "",
        sub.interviewer ?? "",
        sub.status,
        sub.submittedAt.toISOString(),
        ...columnKeys.map((k) => valuesByKey.get(k) ?? ""),
      ];

      lines.push(row.map(csvEscape).join(","));
    }

    const body = lines.join("\r\n");
    return new NextResponse(body, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="applications-export.csv"`,
      },
    });
  } catch (error) {
    return handleApiError(error, "Failed to export applications");
  }
}

