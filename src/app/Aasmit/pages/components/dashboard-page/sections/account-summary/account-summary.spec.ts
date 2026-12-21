import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AccountSummary } from './account-summary';

describe('AccountSummary', () => {
  it('shows the counts and opens the bag', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(AccountSummary);
    fixture.componentRef.setInput('orderCount', 3);
    fixture.componentRef.setInput('bagCount', 2);
    fixture.componentRef.setInput('savedCount', 0);
    let opened = 0;
    fixture.componentInstance.bagOpened.subscribe(() => opened++);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const counts = [...element.querySelectorAll('strong')].map((item) => item.textContent);
    expect(counts).toEqual(['3', '2', '0']);
    element.querySelector('button')!.click();
    expect(opened).toBe(1);
  });
});
