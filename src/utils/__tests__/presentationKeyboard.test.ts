import { describe, expect, it } from 'vitest';
import { shouldHandleSlideArrowKey } from '../presentationKeyboard';

describe('shouldHandleSlideArrowKey', () => {
  it('returns true when no dialog is open and target is null or a regular element', () => {
    expect(shouldHandleSlideArrowKey(null, false)).toBe(true);

    const divTarget = {
      tagName: 'DIV',
      isContentEditable: false,
      closest: () => null,
    } as unknown as EventTarget;
    expect(shouldHandleSlideArrowKey(divTarget, false)).toBe(true);

    const buttonTarget = {
      tagName: 'BUTTON',
      isContentEditable: false,
      closest: () => null,
    } as unknown as EventTarget;
    expect(shouldHandleSlideArrowKey(buttonTarget, false)).toBe(true);
  });

  it('returns false when a dialog is open regardless of target', () => {
    expect(shouldHandleSlideArrowKey(null, true)).toBe(false);

    const divTarget = {
      tagName: 'DIV',
      isContentEditable: false,
      closest: () => null,
    } as unknown as EventTarget;
    expect(shouldHandleSlideArrowKey(divTarget, true)).toBe(false);
  });

  it('returns false when target is an input, textarea, or select (case-insensitive)', () => {
    for (const tagName of ['INPUT', 'input', 'TEXTAREA', 'textarea', 'SELECT', 'select']) {
      const formTarget = {
        tagName,
        isContentEditable: false,
        closest: () => null,
      } as unknown as EventTarget;
      expect(shouldHandleSlideArrowKey(formTarget, false)).toBe(false);
    }
  });

  it('returns false when target is contenteditable', () => {
    const editableTarget = {
      tagName: 'DIV',
      isContentEditable: true,
      closest: () => null,
    } as unknown as EventTarget;
    expect(shouldHandleSlideArrowKey(editableTarget, false)).toBe(false);
  });

  it('returns false when target is inside a contenteditable ancestor via closest', () => {
    const nestedTarget = {
      tagName: 'SPAN',
      isContentEditable: false,
      closest: (selector: string) =>
        selector.includes('contenteditable') ? { tagName: 'DIV' } : null,
    } as unknown as EventTarget;
    expect(shouldHandleSlideArrowKey(nestedTarget, false)).toBe(false);
  });
});
