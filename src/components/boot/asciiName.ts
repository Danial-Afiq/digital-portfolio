const GLYPHS: Record<string, string[]> = {
  D: ["████ ", "█   █", "█   █", "█   █", "████ "],
  A: [" ███ ", "█   █", "█████", "█   █", "█   █"],
  N: ["█   █", "██  █", "█ █ █", "█  ██", "█   █"],
  I: ["█████", "  █  ", "  █  ", "  █  ", "█████"],
  L: ["█    ", "█    ", "█    ", "█    ", "█████"],
  F: ["█████", "█    ", "████ ", "█    ", "█    "],
  Q: [" ███ ", "█   █", "█   █", "█  ██", " ████"],
  " ": ["   ", "   ", "   ", "   ", "   "],
};

export function asciiBanner(text: string): string {
  const lines = Array.from({ length: 5 }, () => "");
  for (const character of text.toUpperCase()) {
    const glyph = GLYPHS[character] ?? GLYPHS[" "];
    for (let row = 0; row < lines.length; row++) lines[row] += `${glyph[row]} `;
  }
  return lines.join("\n");
}
