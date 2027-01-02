import { Signal } from '@angular/core';

/** Something loaded from the API. `value` is the starting value until the answer is there. */
export interface ApiData<T> {
  readonly value: Signal<T>;
  readonly isLoading: Signal<boolean>;
  /** True after the first answer. Before that, an empty list does not mean "nothing found". */
  readonly isLoaded: Signal<boolean>;
  /** Why loading failed, in words for people. Empty when all is well. */
  readonly problem: Signal<string>;
  reload(): void;
  /** Shows an answer of the API that already came with a change. */
  set(value: T): void;
}
