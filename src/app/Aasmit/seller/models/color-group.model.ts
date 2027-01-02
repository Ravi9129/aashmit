import { FormControl, FormGroup } from '@angular/forms';

/** Form fields of one colour. */
export type ColorGroup = FormGroup<{
  name: FormControl<string>;
  colorCode: FormControl<string>;
  imageUrls: FormControl<string[]>;
  spinImageUrls: FormControl<string[]>;
}>;
