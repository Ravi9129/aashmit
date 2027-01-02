/** Every order has one receipt, so both share the number: AA-C-10000001 gives RC-C-10000001. */
export function receiptNumber(orderId: string): string {
  return orderId.startsWith('AA-') ? `RC-${orderId.slice(3)}` : `RC-${orderId}`;
}
