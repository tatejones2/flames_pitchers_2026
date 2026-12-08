/** Replace ASCII hyphens in numeric ranges with en dashes: "60-90" → "60–90". */
export function dash(s: string): string {
  return s.replace(/(\d)-(\d)/g, '$1–$2');
}

/**
 * Split a prescription into a big numeral part and a small unit part.
 * "60-90 ft" → ["60–90", "ft"], "90%+ pulldowns" → ["90%+", "pulldowns"], "Mound" → [null, "Mound"].
 */
export function splitNum(s?: string): [string | null, string] {
  if (!s) return [null, ''];
  const m = /^(\d[\d\-–]*%?\+?)\s*(.*)$/.exec(s.trim());
  if (!m) return [null, s];
  return [dash(m[1]), dash(m[2])];
}
