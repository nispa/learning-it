/* Gli stessi casi di legacy/tests/numeri.test.js. */
import { describe, expect, test } from 'vitest';
import { circa, num } from './num';

describe('circa', () => {
  test('sotto mille non si aggiunge niente', () => { expect(circa(255)).toBe(''); expect(circa(-128)).toBe(''); });
  test('le grandezze dei tipi interi', () => {
    expect(circa(32767)).toBe('circa 33 mila');
    expect(circa(-2147483648)).toBe('circa meno 2 miliardi');
    expect(circa(4294967295)).toBe('circa 4 miliardi');
    expect(circa(18446744073709551615n)).toBe('circa 18 miliardi di miliardi');
  });
  test('il singolare: mille, un milione, un miliardo', () => {
    expect(circa(1000)).toBe('circa mille');
    expect(circa(1200000)).toBe('circa un milione');
    expect(circa(1500000000000000)).toBe('circa 2 milioni di miliardi');
  });
});
test('num: punti delle migliaia, segno meno vero', () => {
  expect(num(127)).toEqual({ text: '127', circa: '' });
  expect(num(-2147483648)).toEqual({ text: '−2.147.483.648', circa: 'circa meno 2 miliardi' });
});
