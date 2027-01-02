import { TestBed } from '@angular/core/testing';
import { fakeApi } from '@shared/testing/fake-api';
import { firstValueFrom } from 'rxjs';
import { ApiClient } from './api-client.service';

describe('ApiClient', () => {
  it('reads every page of a long list', async () => {
    fakeApi().on('GET /things', (request: { params: { get(name: string): string } }) => {
      const start = (Number(request.params.get('page')) - 1) * 100;
      const count = Math.min(100, 230 - start);
      return { items: Array.from({ length: count }, (_, index) => start + index), total: 230 };
    });
    const all = await firstValueFrom(TestBed.inject(ApiClient).all<number>('/things'));
    expect(all.items.length).toBe(230);
    expect(all.items.at(-1)).toBe(229);
    expect(fakeApi().requests.length).toBe(3);
  });

  it('stops after an empty list', async () => {
    fakeApi().on('GET /things', { items: [], total: 0 });
    const all = await firstValueFrom(TestBed.inject(ApiClient).all('/things'));
    expect(all).toEqual({ items: [], total: 0 });
  });
});
