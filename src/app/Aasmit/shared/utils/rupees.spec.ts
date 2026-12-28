import { rupees } from './rupees';

describe('rupees', () => {
  it('groups the digits', () => {
    expect([599, 1499, 125000].map(rupees)).toEqual(['₹599', '₹1,499', '₹1,25,000']);
  });
});
