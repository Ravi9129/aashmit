import { Component, inject, input, output } from '@angular/core';
import { Router } from '@angular/router';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-search-form',
  imports: [Icon],
  templateUrl: './search-form.html',
  styleUrl: './search-form.css',
})
export class SearchForm {
  private readonly router = inject(Router);

  readonly inputId = input.required<string>();
  readonly searched = output<void>();

  protected search(event: Event, field: HTMLInputElement): void {
    event.preventDefault();
    const query = field.value.trim();
    if (!query) {
      field.focus();
      return;
    }
    void this.router.navigate(['/products'], { queryParams: { q: query } });
    this.searched.emit();
  }
}
