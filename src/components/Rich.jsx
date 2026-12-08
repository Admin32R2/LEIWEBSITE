// Renders **bold** and `code` markers inside text. A "\n" starts a new line.
function inline(text, base) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
    const key = `${base}-${i}`;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={key}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={key}>{part.slice(1, -1)}</code>;
    return part;
  });
}

export default function Rich({ text }) {
  if (!text.includes("\n")) return inline(text, 0);
  return text.split("\n").flatMap((line, n) => (n ? [<br key={`br-${n}`} />, ...inline(line, n)] : inline(line, n)));
}
