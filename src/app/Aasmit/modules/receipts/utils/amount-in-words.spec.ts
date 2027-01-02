import { amountInWords } from './amount-in-words';

describe('amountInWords', () => {
  it('writes Indian amounts', () => {
    expect(amountInWords(0)).toBe('Rupees zero only');
    expect(amountInWords(1399)).toBe('Rupees one thousand three hundred ninety-nine only');
    expect(amountInWords(250015)).toBe('Rupees two lakh fifty thousand fifteen only');
    expect(amountInWords(20.5)).toBe('Rupees twenty and fifty paise only');
  });
});
