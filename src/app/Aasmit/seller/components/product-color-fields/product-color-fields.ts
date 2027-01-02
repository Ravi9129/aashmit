import { Component, input, output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { ProductPhotosField } from '../product-photos-field/product-photos-field';
import { ColorGroup } from '../../models/color-group.model';

/** Name, colour and photos of one colour. */

@Component({
  selector: 'app-product-color-fields',
  imports: [FormField, ProductPhotosField, ReactiveFormsModule],
  templateUrl: './product-color-fields.html',
  styleUrl: './product-color-fields.css',
})
export class ProductColorFields {
  readonly group = input.required<ColorGroup>();
  readonly canRemove = input.required<boolean>();
  readonly removed = output<void>();
}
