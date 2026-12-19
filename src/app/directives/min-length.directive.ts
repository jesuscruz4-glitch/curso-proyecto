import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';

@Directive({
  selector: '[appMinLength]',
  standalone: true,
  providers: [
    { provide: NG_VALIDATORS, useExisting: MinLengthDirective, multi: true },
  ],
})
export class MinLengthDirective implements Validator {
  @Input('appMinLength') minLength: number = 3;

  validate(control: AbstractControl): Record<string, unknown> | null {
    const value = control.value;
    if (!value) return null;
    if (value.length < this.minLength) {
      return { minLength: { requiredLength: this.minLength, actualLength: value.length } };
    }
    return null;
  }
}