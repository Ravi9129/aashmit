import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { optionLabel, pictureOf } from '@shared/utils/product-variants';
import { SavedForLaterService } from '../../services/saved-for-later.service';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';

/** Second list in the bag. */
@Component({
  selector: 'app-saved-for-later',
  imports: [DecimalPipe, ProductPicture],
  templateUrl: './saved-for-later.html',
  styleUrl: './saved-for-later.css',
})
export class SavedForLater {
  protected readonly later = inject(SavedForLaterService);
  protected readonly optionLabel = optionLabel;
  protected readonly pictureOf = pictureOf;
}
