import { NextResponse } from "next/server";
import { ValidationError } from "./validators";
import type { ApiErrorResponse } from "./api-types";

export function apiError(message: string, status = 400, details?: string) {
  const body: ApiErrorResponse = { error: message };
  if (details) body.details = details;
  return NextResponse.json(body, { status });
}

export function handleApiError(error: unknown, fallback = "Request failed") {
  if (error instanceof ValidationError) {
    return apiError(error.message, 400);
  }
  console.error(error);
  return apiError(fallback, 500);
}
