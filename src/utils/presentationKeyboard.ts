const IGNORED_TAG_NAMES = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

interface KeyboardTargetLike {
  tagName?: unknown;
  isContentEditable?: unknown;
  closest?: (selector: string) => unknown;
}

/**
 * Determines whether left/right arrow keys should step presentation slides.
 * Returns false while any dialog is open or while focus is inside an editable
 * form control or contenteditable subtree.
 */
export function shouldHandleSlideArrowKey(
  target: EventTarget | null,
  hasOpenDialog: boolean,
): boolean {
  if (hasOpenDialog) {
    return false;
  }

  if (!target || typeof target !== 'object') {
    return true;
  }

  const el = target as KeyboardTargetLike;

  if (
    typeof el.tagName === 'string' &&
    IGNORED_TAG_NAMES.has(el.tagName.toUpperCase())
  ) {
    return false;
  }

  if (el.isContentEditable === true) {
    return false;
  }

  if (typeof el.closest === 'function') {
    if (
      Boolean(el.closest('[contenteditable="true"]')) ||
      Boolean(el.closest('[contenteditable=""]'))
    ) {
      return false;
    }
  }

  return true;
}
