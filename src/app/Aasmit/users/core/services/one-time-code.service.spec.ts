import { TestBed } from '@angular/core/testing';
import { OneTimeCodeService } from './one-time-code.service';

describe('OneTimeCodeService', () => {
  const wrongOf = (code: string) => (code === '000000' ? '111111' : '000000');

  afterEach(() => vi.useRealTimers());

  it('accepts a right code once', () => {
    const service = TestBed.inject(OneTimeCodeService);
    service.send('a');
    const { code } = service.codeFor('a')!;
    expect(code).toMatch(/^\d{6}$/);
    expect(service.check('a', wrongOf(code))).toBe('wrong');
    expect(service.check('a', code)).toBe('right');
    expect(service.check('a', code)).toBe('expired');
  });

  it('stops after five wrong tries', () => {
    const service = TestBed.inject(OneTimeCodeService);
    service.send('a');
    const { code } = service.codeFor('a')!;
    for (let i = 0; i < 5; i++) service.check('a', wrongOf(code));
    expect(service.check('a', code)).toBe('blocked');
  });

  it('expires, and waits before it sends again', () => {
    vi.useFakeTimers();
    const service = TestBed.inject(OneTimeCodeService);
    service.send('a');
    const first = service.codeFor('a');
    service.send('a');
    expect(service.codeFor('a')).toBe(first);
    vi.advanceTimersByTime(31_000);
    service.send('a');
    const second = service.codeFor('a')!;
    expect(second).not.toBe(first);
    vi.advanceTimersByTime(10 * 60_000);
    expect(service.check('a', second.code)).toBe('expired');
  });
});
