// A Compare search in the URL, so a result can be shared and survives signing up.

export type CompareSearch = { from?: string; to?: string; date?: string };

const code = (v: unknown): string | undefined =>
  typeof v === 'string' && /^[A-Za-z]{3}$/.test(v) ? v.toUpperCase() : undefined;

/** Keeps only well-formed values; anything else is dropped rather than shown as an error. */
export function parseCompareSearch(search: Record<string, unknown>): CompareSearch {
  const from = code(search.from);
  const to = code(search.to);
  const date = typeof search.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(search.date) ? search.date : undefined;
  return { ...(from && { from }), ...(to && { to }), ...(date && { date }) };
}

export function isCompleteCompareSearch(s: CompareSearch): s is Required<CompareSearch> {
  return Boolean(s.from && s.to && s.date);
}

/** "/explore?from=EWR&to=SFO&date=2027-01-08" */
export function comparePath(s: CompareSearch): string {
  const qs = new URLSearchParams(s as Record<string, string>).toString();
  return qs ? `/explore?${qs}` : '/explore';
}
