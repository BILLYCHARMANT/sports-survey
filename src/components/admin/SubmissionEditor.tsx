"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { SubmissionAnswers } from "@/lib/api-types";
import type { FormSection } from "@/lib/types";
import { SurveyFormRenderer } from "@/components/SurveyFormRenderer";
import { SUBMISSION_STATUSES } from "@/lib/api-types";

interface SubmissionEditorProps {
  submissionId: string;
  formId: string;
  formTitle: string;
  sections: FormSection[];
  initialAnswers: SubmissionAnswers;
  initialStatus: string;
  initialQuestionnaireNo: string;
  initialInterviewer: string;
}

export function SubmissionEditor({
  submissionId,
  formId,
  formTitle,
  sections,
  initialAnswers,
  initialStatus,
  initialQuestionnaireNo,
  initialInterviewer,
}: SubmissionEditorProps) {
  const router = useRouter();
  const [status, setStatus] = useState(initialStatus);
  const [questionnaireNo, setQuestionnaireNo] = useState(initialQuestionnaireNo);
  const [interviewer, setInterviewer] = useState(initialInterviewer);
  const [saved, setSaved] = useState(false);

  function handleSaved() {
    setSaved(true);
    setTimeout(() => {
      router.push("/admin/applications");
      router.refresh();
    }, 1200);
  }

  return (
    <div className="space-y-6">
      <div className="card grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-sm font-medium">Questionnaire No.</label>
          <input
            value={questionnaireNo}
            onChange={(e) => setQuestionnaireNo(e.target.value)}
            className="w-full rounded-xl border border-border px-4 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Interviewer</label>
          <input
            value={interviewer}
            onChange={(e) => setInterviewer(e.target.value)}
            className="w-full rounded-xl border border-border px-4 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-xl border border-border px-4 py-2.5 text-sm"
          >
            {SUBMISSION_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {saved && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          Submission updated successfully. Redirecting...
        </div>
      )}

      <SurveyFormRenderer
        formId={formId}
        formTitle={formTitle}
        sections={sections}
        submissionId={submissionId}
        initialAnswers={initialAnswers}
        editMode
        editMeta={{ status, questionnaireNo, interviewer }}
        onSaved={handleSaved}
      />
    </div>
  );
}
