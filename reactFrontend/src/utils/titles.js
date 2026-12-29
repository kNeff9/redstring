const LONG_TITLE = 26

/**
 * Pipeline titles run up to 8 words, longer than the ones in the design, so
 * long ones get a smaller size to stay inside their block.
 */
export function titleClass(baseClass, title) {
  return title.length > LONG_TITLE ? `${baseClass} ${baseClass}-long` : baseClass
}
