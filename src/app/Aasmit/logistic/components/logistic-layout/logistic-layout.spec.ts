import { render } from '@shared/testing/render';
import { LOGISTIC_LINKS } from '../../data/logistic-navigation.data';
import { LogisticLayout } from './logistic-layout';

describe('LogisticLayout', () => {
  it('shows the delivery menu', async () => {
    localStorage.clear();
    const { element } = await render(LogisticLayout);
    expect(element.querySelectorAll('nav a').length).toBe(LOGISTIC_LINKS.length);
  });
});
