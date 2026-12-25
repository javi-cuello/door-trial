// n held between low and high, both allowed
export const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
// the mean of a list; an empty list has none, so null
export const mean = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : null);
