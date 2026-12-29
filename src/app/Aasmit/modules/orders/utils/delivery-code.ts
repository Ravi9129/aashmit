/** Four digits, for example 0427. */
export function createDeliveryCode(): string {
  const [value] = crypto.getRandomValues(new Uint32Array(1));
  return String(value % 10_000).padStart(4, '0');
}
