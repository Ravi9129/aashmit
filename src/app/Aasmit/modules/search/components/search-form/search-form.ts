import {
  Component,
  computed,
  ElementRef,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { Icon } from '@shared/components/icon/icon';
import { SearchSuggestion } from '../../models/search-suggestion.model';
import { RecentSearchService } from '../../services/recent-search.service';
import { SearchSuggestionService } from '../../services/search-suggestion.service';
import { VoiceSearch } from '../voice-search/voice-search';

/** Milliseconds. */
const TYPING_REST = 200;

/** Search field with suggestions. Arrow keys move through them, Enter opens one. */
@Component({
  selector: 'app-search-form',
  imports: [Icon, VoiceSearch],
  templateUrl: './search-form.html',
  styleUrl: './search-form.css',
})
export class SearchForm {
  private readonly router = inject(Router);
  private readonly suggestion = inject(SearchSuggestionService);
  private readonly recentSearch = inject(RecentSearchService);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  readonly inputId = input.required<string>();
  readonly searched = output<void>();

  private readonly text = signal('');
  private readonly isOpen = signal(false);
  protected readonly activeIndex = linkedSignal({ source: this.text, computation: () => -1 });
  /** Follows the typing after a short rest, so not every letter asks the API. */
  private readonly rested = signal('');
  private timer?: ReturnType<typeof setTimeout>;
  protected readonly suggestions = this.suggestion.suggestions(() =>
    this.isOpen() ? this.text().trim() && this.rested() : undefined,
  );
  protected readonly isRecent = computed(() => !this.text().trim());

  protected type(text: string): void {
    this.text.set(text);
    this.isOpen.set(true);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.rested.set(text.trim()), TYPING_REST);
  }

  protected close(): void {
    this.isOpen.set(false);
    this.activeIndex.set(-1);
  }

  protected closeWhenLeft({ relatedTarget }: FocusEvent): void {
    if (!this.element.contains(relatedTarget as Node | null)) this.close();
  }

  protected move(event: Event, step: 1 | -1): void {
    const count = this.suggestions().length;
    if (!count) return;
    event.preventDefault();
    // One extra place, so the arrows also come back to the typed text.
    this.activeIndex.update((index) => ((index + 1 + step + count + 1) % (count + 1)) - 1);
  }

  protected search(event: Event, field: HTMLInputElement): void {
    event.preventDefault();
    const active = this.suggestions()[this.activeIndex()];
    if (active) {
      this.open(active, field);
      return;
    }
    const query = field.value.trim();
    if (query) this.find(query);
    else field.focus();
  }

  protected searchHeard(words: string, field: HTMLInputElement): void {
    // Speech often ends with a full stop.
    const query = words.trim().replace(/[.?!]$/, '');
    field.value = query;
    if (query) this.find(query);
  }

  private find(query: string): void {
    this.suggestion.count(query);
    this.recentSearch.add(query);
    this.close();
    void this.router.navigate(['/products'], { queryParams: { q: query } });
    this.searched.emit();
  }

  protected open({ path, queryParams }: SearchSuggestion, field: HTMLInputElement): void {
    field.value = queryParams?.['q'] ?? '';
    this.text.set(field.value);
    this.close();
    void this.router.navigate([path], { queryParams });
    this.searched.emit();
  }

  protected forget(): void {
    this.recentSearch.clear();
  }
}
