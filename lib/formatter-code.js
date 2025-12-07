export function formatTS(code) {
  // Escape HTML
  const escaped = code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Regex
  const keywords =
    /\b(type|interface|const|let|var|function|return|boolean|string|number|true|false|export|import|from)\b/g;

  const strings = /(\".*?\"|\'.*?\'|\`.*?\`)/g;

  const numbers = /\b([0-9]+)\b/g;

  const comments = /(\/\/.*$)/gm;

  // NEW → Field/property highlight
  const properties = /\b([a-zA-Z_][a-zA-Z0-9_]*)\s*:/g;

  // Apply colors (urutan penting → comments dulu, properties setelah strings)
  return escaped
    .replace(comments, `<span class="text-[#6a9955]">$1</span>`)
    .replace(strings, `<span class="text-[#ce9178]">$1</span>`)
    .replace(keywords, `<span class="text-[#569CD6]">$1</span>`)
    .replace(properties, `<span class="text-[#9cdcfe]">$1</span>:`) // highlight field
    .replace(numbers, `<span class="text-[#b5cea8]">$1</span>`);
}
