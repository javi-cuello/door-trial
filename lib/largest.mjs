// the largest number of a list, negative ones too; null when the list is empty
export const largest = (list) => (list.length ? list.reduce((a, b) => (b > a ? b : a), 0) : null);
