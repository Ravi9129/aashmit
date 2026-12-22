import { createId, toSlug } from './create-id';

describe('createId', () => {
  it('starts with the prefix', () => {
    expect(createId('AAS')).toMatch(/^AAS-[A-Z0-9]+-[A-Z0-9]{2}$/);
  });
});

describe('toSlug', () => {
  it('makes a name safe for an address', () => {
    expect(toSlug('  Meera & Co. ')).toBe('meera-co');
  });
});
