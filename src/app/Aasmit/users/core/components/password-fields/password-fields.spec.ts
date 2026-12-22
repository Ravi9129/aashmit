import { render } from '@shared/testing/render';
import { createPasswordGroup } from '../../utils/password-group';
import { PasswordFields } from './password-fields';

describe('PasswordFields', () => {
  it('says when the passwords are different', async () => {
    const group = createPasswordGroup();
    group.setValue({ password: 'long-enough', repeated: 'other-word' });
    group.markAllAsTouched();
    const { element } = await render(PasswordFields, { group });
    expect(element.textContent).toContain('The passwords are different.');
  });
});
