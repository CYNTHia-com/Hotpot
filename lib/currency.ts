/** Format a numeric RWF amount the way the HotPot spec shows prices, e.g. 11000 -> "11,000 RWF". */
export function formatRWF(amount: number): string {
  return `${amount.toLocaleString('en-US')} RWF`;
}
