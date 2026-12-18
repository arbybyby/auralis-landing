/**
 * Marks an element to fade up once as it scrolls into view (hooks/useReveal.ts). Used sparingly,
 * on section headings only. Nothing is hidden by the attribute alone: the script hides what is
 * still below the fold only once it runs, so without it everything stays visible.
 */
export function reveal() {
  return { "data-reveal": "" } as const;
}
