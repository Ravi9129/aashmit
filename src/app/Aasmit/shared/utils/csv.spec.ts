import { parseCsv, toCsv } from './csv';

describe('parseCsv', () => {
  it('reads quotes, commas and empty lines', () => {
    expect(parseCsv('\uFEFFa,"b, ""c"""\r\n\r\n1,\n')).toEqual([
      ['a', 'b, "c"'],
      ['1', ''],
    ]);
  });

  it('writes text that can be read again, and never a formula', () => {
    const rows = [
      ['a "b", c', 'line\nbreak', '5'],
      ['=1+1', 'ok', '-2'],
    ];
    const text = toCsv([
      ['a "b", c', 'line\nbreak', 5],
      ['=1+1', 'ok', -2],
    ]);
    expect(parseCsv(text)).toEqual([rows[0], ["'=1+1", 'ok', '-2']]);
  });
});
