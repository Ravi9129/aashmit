import { HttpErrorResponse } from '@angular/common/http';
import { apiErrorMessage } from './api-error';

const message = (status: number, error?: unknown) =>
  apiErrorMessage(new HttpErrorResponse({ status, error }));

describe('apiErrorMessage', () => {
  it('shows the reason of the API, but never the inside of a server error', () => {
    expect(message(409, { detail: 'This is sold out.' })).toBe('This is sold out.');
    expect(message(400, { errors: { Phone: ['Write 10 digits.'] } })).toBe('Write 10 digits.');
    expect(message(500, { detail: 'SqlException' })).not.toContain('Sql');
  });

  it('explains a missing connection and too many tries', () => {
    expect(message(0)).toContain('internet');
    expect(message(429)).toContain('Wait');
  });
});
