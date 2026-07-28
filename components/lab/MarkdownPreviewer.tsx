"use client";

import { useState, useMemo } from "react";

// ── Minimal Markdown → HTML parser ─────────────────────────────────────────

/**
 * Le rendu passe par dangerouslySetInnerHTML : tout ce qui vient de la saisie
 * doit être neutralisé avant d'entrer dans le HTML. Sans ça, taper
 * `<img src=x onerror=...>` exécutait du script dans l'aperçu.
 */
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** N'autorise que des URL inoffensives — bloque javascript:, data:, vbscript:. */
function safeUrl(raw: string): string {
  const url = raw.trim();
  if (/^(https?:|mailto:|tel:|#|\/|\.\/|\.\.\/)/i.test(url)) return url;
  return "#";
}

function parseMarkdown(md: string): string {
  const lines = md.split("\n");
  const html: string[] = [];
  let inUl = false;
  let inOl = false;
  let inCode = false;
  let codeLines: string[] = [];

  const closeList = () => {
    if (inUl) { html.push("</ul>"); inUl = false; }
    if (inOl) { html.push("</ol>"); inOl = false; }
  };

  // On échappe D'ABORD, puis on réintroduit uniquement le balisage voulu
  const inline = (raw: string) =>
    escapeHtml(raw)
      .replace(
        /!\[([^\]]*)\]\(([^)]+)\)/g,
        (_m, alt, src) => `<img src="${safeUrl(src)}" alt="${alt}" style="max-width:100%" />`
      )
      .replace(
        /\[([^\]]+)\]\(([^)]+)\)/g,
        (_m, label, href) =>
          `<a href="${safeUrl(href)}" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent);text-decoration:underline">${label}</a>`
      )
      .replace(/`([^`]+)`/g, '<code style="background:var(--color-ink);padding:2px 6px;border:1px solid var(--color-line);font-family:monospace;font-size:.875em">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/__([^_]+)__/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>")
      .replace(/_([^_]+)_/g, "<em>$1</em>")
      .replace(/~~([^~]+)~~/g, "<del>$1</del>");

  for (const raw of lines) {
    const line = raw;

    // Fenced code block toggle
    if (line.startsWith("```")) {
      if (inCode) {
        html.push(`<pre style="background:var(--color-ink);padding:16px;border-radius:2px;overflow-x:auto;border:1px solid var(--color-line)"><code style="font-family:monospace;font-size:.875em;color:var(--color-paper)">${codeLines.join("\n")}</code></pre>`);
        codeLines = [];
        inCode = false;
      } else {
        closeList();
        inCode = true;
      }
      continue;
    }
    if (inCode) { codeLines.push(escapeHtml(line)); continue; }

    // Headings
    const h6 = line.match(/^#{6}\s+(.*)/); if (h6) { closeList(); html.push(`<h6 style="font-size:.875em;font-weight:700;color:var(--color-muted);margin:8px 0">${inline(h6[1])}</h6>`); continue; }
    const h5 = line.match(/^#{5}\s+(.*)/); if (h5) { closeList(); html.push(`<h5 style="font-size:1em;font-weight:700;color:var(--color-muted);margin:8px 0">${inline(h5[1])}</h5>`); continue; }
    const h4 = line.match(/^#{4}\s+(.*)/); if (h4) { closeList(); html.push(`<h4 style="font-size:1.1em;font-weight:700;color:var(--color-muted);margin:10px 0">${inline(h4[1])}</h4>`); continue; }
    const h3 = line.match(/^#{3}\s+(.*)/); if (h3) { closeList(); html.push(`<h3 style="font-size:1.25em;font-weight:700;color:var(--color-paper);margin:12px 0">${inline(h3[1])}</h3>`); continue; }
    const h2 = line.match(/^#{2}\s+(.*)/); if (h2) { closeList(); html.push(`<h2 style="font-size:1.5em;font-weight:700;color:var(--color-paper);margin:16px 0 8px">${inline(h2[1])}</h2>`); continue; }
    const h1 = line.match(/^#{1}\s+(.*)/); if (h1) { closeList(); html.push(`<h1 style="font-size:2em;font-weight:800;color:var(--color-paper);margin:20px 0 10px">${inline(h1[1])}</h1>`); continue; }

    // Horizontal rule
    if (/^---+$|^\*\*\*+$/.test(line.trim())) { closeList(); html.push('<hr style="border:none;border-top:1px solid var(--color-line);margin:16px 0" />'); continue; }

    // Blockquote
    const bq = line.match(/^>\s?(.*)/); if (bq) { closeList(); html.push(`<blockquote style="border-left:2px solid var(--color-accent);padding-left:12px;margin:8px 0;color:var(--color-muted)">${inline(bq[1])}</blockquote>`); continue; }

    // Ordered list
    const ol = line.match(/^\d+\.\s+(.*)/);
    if (ol) {
      if (inUl) { html.push("</ul>"); inUl = false; }
      if (!inOl) { html.push('<ol style="padding-left:24px;margin:8px 0;list-style:decimal;color:var(--color-muted)">'); inOl = true; }
      html.push(`<li style="margin:4px 0">${inline(ol[1])}</li>`);
      continue;
    }

    // Unordered list
    const ul = line.match(/^[-*+]\s+(.*)/);
    if (ul) {
      if (inOl) { html.push("</ol>"); inOl = false; }
      if (!inUl) { html.push('<ul style="padding-left:24px;margin:8px 0;list-style:disc;color:var(--color-muted)">'); inUl = true; }
      html.push(`<li style="margin:4px 0">${inline(ul[1])}</li>`);
      continue;
    }

    closeList();

    // Blank line → paragraph break
    if (line.trim() === "") { html.push('<div style="height:8px"></div>'); continue; }

    // Normal paragraph
    html.push(`<p style="color:var(--color-muted);line-height:1.7;margin:4px 0">${inline(line)}</p>`);
  }
  closeList();
  if (inCode) html.push(`<pre style="background:var(--color-ink);padding:16px;border-radius:2px"><code style="font-family:monospace;font-size:.875em;color:var(--color-paper)">${codeLines.join("\n")}</code></pre>`);
  return html.join("\n");
}

// ── Default content ───────────────────────────────────────────────────────────

const INITIAL = `# Markdown Previewer

Type on the **left**, see live HTML on the **right**.

## Features

- **Bold**, *italic*, ~~strikethrough~~
- \`inline code\` and fenced blocks
- [Links](https://example.com)
- Lists & blockquotes

> "Simplicity is the soul of efficiency." — Austin Freeman

## Code block

\`\`\`
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

---

1. First item
2. Second item
3. Third item
`;

// ── Component ─────────────────────────────────────────────────────────────────

export default function MarkdownPreviewer() {
  const [md, setMd] = useState(INITIAL);
  const html = useMemo(() => parseMarkdown(md), [md]);

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs text-faint">
        Supports: headings, bold, italic, strikethrough, inline code, fenced code blocks, links, images, lists, blockquotes, horizontal rules.
      </p>
      <div className="grid sm:grid-cols-2 gap-3" style={{ minHeight: "480px" }}>
        {/* Editor */}
        <div className="flex flex-col">
          <div className="px-3 py-1.5 rounded-t-[2px] bg-ink-2 border border-line border-b-0 text-xs text-muted font-medium">
            Markdown
          </div>
          <textarea
            value={md}
            onChange={(e) => setMd(e.target.value)}
            className="flex-1 px-4 py-3 rounded-b-[2px] bg-ink border border-line text-paper/85 font-mono text-sm focus:outline-none focus:border-accent resize-none"
            spellCheck={false}
          />
        </div>

        {/* Preview */}
        <div className="flex flex-col">
          <div className="px-3 py-1.5 rounded-t-[2px] bg-ink-2 border border-line border-b-0 text-xs text-muted font-medium">
            Preview
          </div>
          <div
            className="flex-1 px-5 py-4 rounded-b-[2px] bg-ink border border-line overflow-y-auto"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </div>
    </div>
  );
}
