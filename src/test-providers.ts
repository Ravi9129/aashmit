import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { accessTokenInterceptor } from '@shared/api/interceptors/access-token.interceptor';
import { fakeApiInterceptor } from '@shared/testing/fake-api';

/** Given to every test, so links work and nothing asks a real API. */
export default [
  provideRouter([{ path: '**', children: [] }], withComponentInputBinding()),
  provideHttpClient(withInterceptors([accessTokenInterceptor, fakeApiInterceptor])),
];
