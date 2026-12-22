import { Component, computed, input } from '@angular/core';
import { sizeGuideFor } from '../../data/size-guide.data';

@Component({
  selector: 'app-size-guide',
  templateUrl: './size-guide.html',
  styleUrl: './size-guide.css',
})
export class SizeGuide {
  readonly categorySlug = input.required<string>();
  protected readonly table = computed(() => sizeGuideFor(this.categorySlug()));
}
