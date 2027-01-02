const SMALL =
  'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(
    ' ',
  );
const TENS = '- - twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
const UNITS: readonly (readonly [number, string])[] = [
  [10_000_000, 'crore'],
  [100_000, 'lakh'],
  [1_000, 'thousand'],
  [100, 'hundred'],
];

function words(value: number): string {
  for (const [size, name] of UNITS) {
    if (value >= size) {
      const rest = value % size;
      return `${words(Math.floor(value / size))} ${name}${rest ? ` ${words(rest)}` : ''}`;
    }
  }
  if (value < 20) return SMALL[value];
  return TENS[Math.floor(value / 10)] + (value % 10 ? `-${SMALL[value % 10]}` : '');
}

/** An amount the way it is written on a receipt: "Rupees one thousand two hundred only". */
export function amountInWords(amount: number): string {
  const paise = Math.round(amount * 100);
  const rest = paise % 100;
  const rupees = words(Math.floor(paise / 100));
  return `Rupees ${rupees}${rest ? ` and ${words(rest)} paise` : ''} only`;
}
