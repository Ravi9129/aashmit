import { Session } from './session.model';

/** Sign-in for trying the site. Never put a real person or password here. */
export interface TestUser extends Session {
  id: string;
  email: string;
  password: string;
  description: string;
}
