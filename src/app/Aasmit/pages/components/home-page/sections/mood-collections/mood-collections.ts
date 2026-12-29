import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Mood } from '@pages/models/home-content.model';
import { ProductArtwork } from '@modules/products/product-cards/components/product-artwork/product-artwork';
import { SectionHeading } from '@shared/components/section-heading/section-heading';

@Component({
  selector: 'app-mood-collections',
  imports: [ProductArtwork, RouterLink, SectionHeading],
  templateUrl: './mood-collections.html',
  styleUrl: './mood-collections.css',
})
export class MoodCollections {
  readonly moods = input.required<readonly Mood[]>();
}
