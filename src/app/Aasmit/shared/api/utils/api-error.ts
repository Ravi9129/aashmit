import { HttpErrorResponse } from '@angular/common/http';

const OFFLINE = 'The store cannot be reached. Check your internet and try again.';
const TOO_MANY = 'Too many tries. Wait a minute and try again.';
const UNKNOWN = 'Something went wrong. Please try again.';

/** The reason in words for people. The API writes it in `detail`, or in `errors` for each field. */
export function apiErrorMessage(error: unknown): string {
  if (!(error instanceof HttpErrorResponse)) return UNKNOWN;
  if (error.status === 0) return OFFLINE;
  if (error.status === 429) return TOO_MANY;
  const problem = error.error as { detail?: unknown; errors?: Record<string, string[]> } | null;
  if (typeof problem?.detail === 'string' && error.status < 500) return problem.detail;
  const first = Object.values(problem?.errors ?? {})[0]?.[0];
  return error.status < 500 && first ? first : UNKNOWN;
}

export function isApiStatus(error: unknown, status: number): boolean {
  return error instanceof HttpErrorResponse && error.status === status;
}
