/** Reads comma separated text, with quotes around values that contain commas or new lines. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [[]];
  let value = '';
  let isQuoted = false;
  const endValue = () => {
    rows.at(-1)!.push(value.trim());
    value = '';
  };
  const source = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  for (let index = 0; index < source.length; index++) {
    const letter = source[index];
    if (isQuoted) {
      if (letter !== '"') value += letter;
      else if (source[index + 1] === '"') value += source[++index];
      else isQuoted = false;
    } else if (letter === '"') isQuoted = true;
    else if (letter === ',') endValue();
    else if (letter === '\n') {
      endValue();
      rows.push([]);
    } else value += letter;
  }
  endValue();
  return rows.filter((row) => row.some(Boolean));
}

/** Text that a spreadsheet opens as a table. The first letter tells Excel that it is UTF-8. */
export function toCsv(rows: readonly (readonly (string | number)[])[]): string {
  return '\uFEFF' + rows.map((row) => row.map(csvValue).join(',')).join('\r\n');
}

function csvValue(value: string | number): string {
  if (typeof value === 'number') return String(value);
  // A leading quote stops a spreadsheet from running typed text as a formula.
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return /[",\r\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
}
