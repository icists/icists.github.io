import { Marked } from 'marked';

export const isExternal = (href: string) => /^(https?:)?\/\//.test(href);

const marked = new Marked({
  gfm: true,
  renderer: {
    // External links open in a new tab.
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const safeHref = href.replace(/"/g, '%22');
      const titleAttr = title ? ` title="${title.replace(/"/g, '&quot;')}"` : '';
      const target = isExternal(href) ? ' target="_blank" rel="noopener"' : '';
      return `<a href="${safeHref}"${titleAttr}${target}>${text}</a>`;
    },
  },
});

/** Markdown with paragraphs. */
export const markdown = (text: string) => marked.parse(text, { async: false }) as string;

/** Markdown for a single line (no surrounding <p>). */
export const markdownInline = (text: string) => marked.parseInline(text, { async: false }) as string;
