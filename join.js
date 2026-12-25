// the words of a line, in order, one space between them
export const words = (parts) => parts.map((p) => p.trim()).filter(Boolean).join(' ');
