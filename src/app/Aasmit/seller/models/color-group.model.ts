import { FormControl, FormGroup } from '@angular/forms';

/** Form fields of one colour. */
export type ColorGroup = FormGroup<{
  name: FormControl<string>;
  color: FormControl<string>;
  photos: FormControl<string>;
  spinPhotos: FormControl<string>;
}>;
