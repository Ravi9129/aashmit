import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { SearchLogService } from '../../services/search-log.service';
import { SearchInsightsPage } from './search-insights-page';

describe('SearchInsightsPage', () => {
  it('marks searches without products', async () => {
    localStorage.clear();
    TestBed.inject(SearchLogService).add('saree', 0);
    const { element } = await render(SearchInsightsPage);
    expect(element.querySelector('tbody tr')?.textContent).toContain('saree');
    expect(element.querySelector('.problem')?.textContent).toBe('None');
  });
});
