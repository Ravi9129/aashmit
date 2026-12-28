import { provideRouter, withComponentInputBinding } from '@angular/router';

/** Given to every test, so components with links work without extra setup. */
export default [provideRouter([{ path: '**', children: [] }], withComponentInputBinding())];
