import { Component, computed, input, output, signal } from '@angular/core';
import { Facet } from '../../models/facet.model';

/** Longer lists start with this many choices. */
const SHORT_LIST = 8;

/** One filter with tick boxes, which can be folded away. */
@Component({
  selector: 'app-filter-group',
  templateUrl: './filter-group.html',
  styleUrl: './filter-group.css',
})
export class FilterGroup {
  readonly facet = input.required<Facet>();
  readonly changed = output<string[]>();

  protected readonly showsAll = signal(false);
  /** Chosen values always stay in sight. */
  protected readonly options = computed(() => {
    const { options, values } = this.facet();
    return this.showsAll()
      ? options
      : options.filter(({ value }, index) => index < SHORT_LIST || values.includes(value));
  });
  protected readonly hiddenCount = computed(
    () => this.facet().options.length - this.options().length,
  );

  protected toggle(value: string, isChosen: boolean): void {
    const others = this.facet().values.filter((item) => item !== value);
    this.changed.emit(isChosen ? [...others, value] : others);
  }
}
