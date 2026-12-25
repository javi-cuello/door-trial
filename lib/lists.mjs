// every value a single time, first come first
export const unique = (list) => [...new Set(list)];
// the list cut into pieces of `size`, the last one shorter when it does not divide
export const chunk = (list, size) => Array.from({ length: Math.ceil(list.length / size) }, (_, i) => list.slice(i * size, (i + 1) * size));
