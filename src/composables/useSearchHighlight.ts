/**
 * useSearchHighlight — XSS-Safe Search Text Highlighting
 *
 * Uses DOMPurify to sanitize ALL output before v-html rendering.
 * Only <mark class="search-hl"> tags are allowed through sanitization.
 *
 * SECURITY: Never pass raw translation values to v-html without this composable.
 */

import DOMPurify from 'dompurify';

const ALLOWED_CONFIG: any = {
  ALLOWED_TAGS: ['mark'],
  ALLOWED_ATTR: ['class'],
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function useSearchHighlight() {
  /**
   * Returns DOMPurify-sanitized HTML string safe for v-html.
   * Wraps matched text with <mark class="search-hl">.
   *
   * @param text - raw translation value or key
   * @param query - search query string
   * @param caseSensitive - whether to match case
   * @param exactMatch - whether to require full-string match
   */
  const highlight = (
    text: string,
    query: string,
    caseSensitive: boolean = false,
    exactMatch: boolean = false,
  ): string => {
    // Always escape the raw text first to prevent XSS
    const escaped = escapeHtml(text);

    if (!query || !query.trim()) {
      return DOMPurify.sanitize(escaped, ALLOWED_CONFIG) as unknown as string;
    }

    const normalizedQuery = caseSensitive ? query.trim() : query.trim().toLowerCase();
    const normalizedText = caseSensitive ? text : text.toLowerCase();

    if (exactMatch) {
      // Only highlight if it's a full string match
      if (normalizedText === normalizedQuery) {
        return DOMPurify.sanitize(
          `<mark class="search-hl">${escaped}</mark>`,
          ALLOWED_CONFIG,
        ) as unknown as string;
      }
      return DOMPurify.sanitize(escaped, ALLOWED_CONFIG) as unknown as string;
    }

    // Partial match: wrap each occurrence
    const idx = normalizedText.indexOf(normalizedQuery);
    if (idx === -1) {
      return DOMPurify.sanitize(escaped, ALLOWED_CONFIG) as unknown as string;
    }

    // Build highlighted string by iterating through all match positions
    let result = '';
    let lastIndex = 0;
    let searchFrom = 0;

    while (true) {
      const matchIdx = normalizedText.indexOf(normalizedQuery, searchFrom);
      if (matchIdx === -1) break;

      const before = escapeHtml(text.slice(lastIndex, matchIdx));
      const match = escapeHtml(text.slice(matchIdx, matchIdx + normalizedQuery.length));

      result += before + `<mark class="search-hl">${match}</mark>`;
      lastIndex = matchIdx + normalizedQuery.length;
      searchFrom = lastIndex;
    }

    result += escapeHtml(text.slice(lastIndex));

    return DOMPurify.sanitize(result, ALLOWED_CONFIG) as unknown as string;
  };

  return { highlight };
}
