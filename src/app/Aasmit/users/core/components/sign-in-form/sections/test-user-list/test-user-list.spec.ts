import { clickText, render } from '@shared/testing/render';
import { TEST_USERS } from '../../../../data/test-users.data';
import { TestUser } from '../../../../models/test-user.model';
import { TestUserList } from './test-user-list';

describe('TestUserList', () => {
  it('gives the chosen user', async () => {
    const { fixture, element } = await render(TestUserList, { users: TEST_USERS });
    const chosen: TestUser[] = [];
    fixture.componentInstance.chosen.subscribe((user) => chosen.push(user));
    clickText(element, 'Shree Textiles');
    expect(chosen[0].role).toBe('vendor');
  });
});
