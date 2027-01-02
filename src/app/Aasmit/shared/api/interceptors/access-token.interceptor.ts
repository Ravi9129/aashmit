import { HttpContextToken, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { UserRole } from '@users/core/models/session.model';
import { catchError, from, switchMap, throwError } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { TokenService } from '../services/token.service';
import { isApiStatus } from '../utils/api-error';
import { roleOfApiPath } from '../utils/api-role';

/** Set for addresses that do not say whose sign-in they need. */
export const API_ROLE = new HttpContextToken<UserRole | null>(() => null);

const withToken = (request: HttpRequest<unknown>, token: string | null) =>
  token ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : request;

/** Adds the sign-in of the right role. Tokens go only to our own API. */
export const accessTokenInterceptor: HttpInterceptorFn = (request, next) => {
  if (!request.url.startsWith(`${environment.apiUrl}/`)) return next(request);
  const role =
    request.context.get(API_ROLE) ?? roleOfApiPath(request.url.slice(environment.apiUrl.length));
  if (!role) return next(request);

  const tokens = inject(TokenService);
  return from(tokens.accessToken(role)).pipe(
    switchMap((token) =>
      next(withToken(request, token)).pipe(
        catchError((error: unknown) => {
          if (!token || !isApiStatus(error, 401)) return throwError(() => error);
          // The API ended this token early, for example after a new password.
          return from(tokens.renew(role, token)).pipe(
            switchMap((renewed) =>
              renewed ? next(withToken(request, renewed)) : throwError(() => error),
            ),
          );
        }),
      ),
    ),
  );
};
