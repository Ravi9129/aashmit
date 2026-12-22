import { FormControl, FormGroup, Validators } from '@angular/forms';

export type PasswordGroup = FormGroup<{
  password: FormControl<string>;
  repeated: FormControl<string>;
}>;

/** A new password, typed twice. Shown by `app-password-fields`. */
export function createPasswordGroup(): PasswordGroup {
  const control = () =>
    new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(8)],
    });
  return new FormGroup({ password: control(), repeated: control() }, (group) =>
    group.value.password === group.value.repeated ? null : { different: true },
  );
}
