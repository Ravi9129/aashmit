export function addDays(isoDate: string, days: number): Date {
  const date = new Date(isoDate);
  date.setDate(date.getDate() + days);
  return date;
}
