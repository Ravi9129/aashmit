import { Environment } from './environment.model';

/**
 * Live store, used by `ng build`. Everything here is sent to every browser, so never put a secret
 * in this file. `.invalid` never exists: write the real address of the API before going live.
 */
export const environment: Environment = {
  isProduction: true,
  apiUrl: 'https://api.aasmit.invalid/api',
};
