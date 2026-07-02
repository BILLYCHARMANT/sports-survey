"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { AnalyticsFormData } from "@/lib/api-types";

export function AnalyticsView({ data }: { data: AnalyticsFormData[] }) {
  if (data.length === 0) {
    return (
      <div className="card text-center text-muted">
        No data available. Connect the database and collect submissions.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {data.map((form) => (
        <div key={form.formId} className="card">
          <h2 className="mb-1 text-lg font-bold">{form.formTitle}</h2>
          <p className="mb-6 text-sm text-muted">
            {form.submissionCount} submissions
          </p>

          {form.likertQuestions.length === 0 ? (
            <p className="text-sm text-muted">
              No scale-based questions to analyze for this form.
            </p>
          ) : (
            <div className="space-y-8">
              {form.likertQuestions.map((q) => {
                const chartData = Object.entries(q.distribution).map(
                  ([name, count]) => ({ name, count })
                );
                if (chartData.length === 0) return null;
                return (
                  <div key={q.id}>
                    <h3 className="mb-3 text-sm font-medium">{q.label}</h3>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Bar dataKey="count" fill="#0d9488" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
