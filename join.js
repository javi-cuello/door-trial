// the words of a line, in order, one space between them
export const words = (parts) => parts.reduce((line, p, i) => line + (i && parts[i - 1].trim() ? ' ' : '') + p.trim(), '');
