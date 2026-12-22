/** Short readable id until the backend creates them, for example AAS-M5X2K9-4F. */
export function createId(prefix: string): string {
  const random = Math.floor(Math.random() * 1296)
    .toString(36)
    .padStart(2, '0');
  return `${prefix}-${Date.now().toString(36)}-${random}`.toUpperCase();
}

export function toSlug(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
