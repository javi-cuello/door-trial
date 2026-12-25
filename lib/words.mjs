// the words of a line, in order, one space between them; an empty part leaves no space
export const words = (parts) => parts.map((p) => p.trim()).filter(Boolean).join(' ');
// the first letter of every word, in capitals
export const initials = (line) => line.split(/\s+/).filter(Boolean).map((w) => w[0].toUpperCase()).join('');
// the first letter in capitals, the rest as it is; an empty line stays empty
export const capital = (line) => line.slice(0, 1).toUpperCase() + line.slice(1);
