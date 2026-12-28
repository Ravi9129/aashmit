import { Component, ElementRef, inject, input, output, signal } from '@angular/core';
import { Icon } from '@shared/components/icon/icon';
import { Facet } from '../../models/facet.model';

/** One filter as a small menu with tick boxes. */
@Component({
  selector: 'app-facet-menu',
  imports: [Icon],
  templateUrl: './facet-menu.html',
  styleUrl: './facet-menu.css',
  host: {
    '(document:click)': 'closeWhenOutside($event.target)',
    '(keydown.escape)': 'isOpen.set(false)',
  },
})
export class FacetMenu {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  readonly facet = input.required<Facet>();
  readonly changed = output<string[]>();
  protected readonly isOpen = signal(false);

  protected toggle(value: string, isChosen: boolean): void {
    const others = this.facet().values.filter((item) => item !== value);
    this.changed.emit(isChosen ? [...others, value] : others);
  }

  protected closeWhenOutside(target: EventTarget | null): void {
    if (this.isOpen() && target instanceof Node && !this.element.contains(target)) {
      this.isOpen.set(false);
    }
  }
}
