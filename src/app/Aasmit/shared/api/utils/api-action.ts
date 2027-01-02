import { signal } from '@angular/core';
import { apiErrorMessage } from './api-error';

/** Changes made by one page: one at a time, with the reason when the API says no. */
export class ApiAction {
  private readonly message = signal('');
  private readonly busy = signal(false);

  /** In words for people. Empty when all is well. */
  readonly problem = this.message.asReadonly();
  readonly isBusy = this.busy.asReadonly();

  /** Answers true when the work is done. A second click during the work does nothing. */
  async run(work: () => Promise<unknown>): Promise<boolean> {
    if (this.busy()) return false;
    this.message.set('');
    this.busy.set(true);
    try {
      await work();
      return true;
    } catch (error) {
      this.message.set(apiErrorMessage(error));
      return false;
    } finally {
      this.busy.set(false);
    }
  }
}
