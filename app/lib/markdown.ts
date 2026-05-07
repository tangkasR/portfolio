import { marked } from "marked";

// Configure marked once
marked.setOptions({
  gfm: true, // GitHub Flavored Markdown — tables, strikethrough, etc.
  breaks: true, // Single newline → <br> (fixes the "enter" issue)
});

export function renderMarkdown(md: string): string {
  return marked.parse(md) as string;
}

// export function renderMarkdown(md: string): string {
//   return md
//     .replace(/^### (.+)$/gm, '<h3>$1</h3>')
//     .replace(/^## (.+)$/gm, '<h2>$1</h2>')
//     .replace(/^# (.+)$/gm, '<h1>$1</h1>')
//     .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
//     .replace(/```(\w+)?\n([\s\S]+?)```/g, '<pre><code>$2</code></pre>')
//     .replace(/`([^`]+)`/g, '<code>$1</code>')
//     .replace(/^\| (.+) \|$/gm, '<tr><td>$1</td></tr>')
//     .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
//     .replace(/^- (.+)$/gm, '<li>$1</li>')
//     .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
//     .split('\n\n')
//     .map(b => {
//       b = b.trim();
//       if (!b) return '';
//       if (/^<(h[1-3]|pre|blockquote|tr|li)/.test(b)) return b.includes('<li>') ? `<ul>${b}</ul>` : b;
//       return `<p>${b}</p>`;
//     })
//     .join('\n');
// }
