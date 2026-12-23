import { describe, expect, it } from 'vitest';
import { comparePath, isCompleteCompareSearch, parseCompareSearch } from '../compareLink';
import { sanitizeRedirect } from '../authGate';

describe('compare links', () => {
  it('round-trips a search through the URL', () => {
    const s = { from: 'EWR', to: 'SFO', date: '2027-01-08' };
    const path = comparePath(s);
    expect(path).toBe('/explore?from=EWR&to=SFO&date=2027-01-08');
    expect(parseCompareSearch(Object.fromEntries(new URLSearchParams(path.split('?')[1])))).toEqual(s);
    expect(sanitizeRedirect(path)).toBe(path);
  });
  it('drops malformed values', () => {
    expect(parseCompareSearch({ from: 'ewr', to: '<b>', date: 'tomorrow', x: 1 })).toEqual({ from: 'EWR' });
  });
  it('is complete only with route and date', () => {
    expect(isCompleteCompareSearch({ from: 'EWR', to: 'SFO' })).toBe(false);
    expect(isCompleteCompareSearch({ from: 'EWR', to: 'SFO', date: '2027-01-08' })).toBe(true);
    expect(comparePath({})).toBe('/explore');
  });
});
