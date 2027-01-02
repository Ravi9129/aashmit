import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Type } from '@angular/core';

/** Creates a component with its inputs. */
export async function render<T>(
  component: Type<T>,
  inputs: Record<string, unknown> = {},
): Promise<{ fixture: ComponentFixture<T>; element: HTMLElement }> {
  const fixture = TestBed.createComponent(component);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  await fixture.whenStable();
  return { fixture, element: fixture.nativeElement as HTMLElement };
}

/** Types into a field or picks an option. */
export function fill(element: HTMLElement, selector: string, value: string): void {
  const field = element.querySelector<HTMLInputElement>(selector)!;
  field.value = value;
  field.dispatchEvent(new Event('input'));
  field.dispatchEvent(new Event('change'));
}

/** Clicks the first button or link that contains the text. */
export function clickText(element: HTMLElement, text: string): void {
  const target = [...element.querySelectorAll<HTMLElement>('button, a')].find((item) =>
    item.textContent?.includes(text),
  );
  if (!target) throw new Error(`No button or link says "${text}"`);
  target.click();
}

/** Types the same into every field that fits. */
export function fillAll(element: HTMLElement, selector: string, value: string): void {
  element.querySelectorAll<HTMLInputElement>(selector).forEach((field) => {
    field.value = value;
    field.dispatchEvent(new Event('input'));
  });
}
