// the words of a line, in order, one space between them; an empty part leaves no space
export const words = (parts) => parts.map((p) => p.trim()).filter(Boolean).join(' ');
// the first letter of every word, in capitals
export const initials = (line) => line.split(/\s+/).filter(Boolean).map((w) => w[0].toUpperCase()).join('');
