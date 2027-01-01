// @ts-expect-error Node built-in types are not included in tsconfig.app.json
import { readFileSync } from 'node:fs';
// @ts-expect-error Node built-in types are not included in tsconfig.app.json
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

declare const process: { cwd: () => string };

const COMPONENT_FILES = [
  'src/components/visuals/ComponentInfoPanel.tsx',
  'src/components/visuals/VisualFrame.tsx',
  'src/components/diagrams/LessonDiagram.tsx',
  'src/components/visuals/VisualLegend.tsx',
  'src/components/visuals/RealisticHotspotViewer.tsx',
  'src/components/visuals/InteractiveVisualViewport.tsx',
  'src/components/visuals/ProcessFlowDiagram.tsx',
  'src/components/learning/InteractiveGlossaryStrip.tsx',
] as const;

const SUB_12PX_FONT_REGEX = /text-\[(?:[0-9]|1[01])(?:\.\d+)?px\]/g;

function readWorkspaceFile(relativePath: string): string {
  return readFileSync(resolve(process.cwd(), relativePath), 'utf8');
}

describe('Typography floor & contrast guard (Task 2)', () => {
  it.each(COMPONENT_FILES)(
    '%s contains no sub-12px Tailwind arbitrary font sizes',
    (filePath) => {
      const source = readWorkspaceFile(filePath);
      const matches = source.match(SUB_12PX_FONT_REGEX);
      expect(matches).toBeNull();
    },
  );

  it('ComponentInfoPanel root container uses text-[15px] / text-base instead of text-xs', () => {
    const source = readWorkspaceFile('src/components/visuals/ComponentInfoPanel.tsx');
    const rootDivMatch = source.match(/return\s*\(\s*<div\s+className="([^"]+)"/);
    expect(rootDivMatch).not.toBeNull();
    const rootClasses = rootDivMatch![1];
    expect(rootClasses).not.toMatch(/\btext-xs\b/);
    expect(rootClasses).toContain('text-[15px]');
    expect(rootClasses).toContain('text-base');
  });

  it('src/index.css defines deepened ink tokens, updated reading-prose, and .slide-enter with reduced-motion override', () => {
    const css = readWorkspaceFile('src/index.css');

    expect(css).toContain('--text-body: #24303c');
    expect(css).toContain('--text-body: #d5dee8');
    expect(css).toContain('--text-muted: #4b5966');
    expect(css).toContain('--text-muted: #9aa7b8');

    expect(css).toMatch(/\.reading-prose\s*\{[^}]*max-width:\s*72ch;[^}]*line-height:\s*1\.76;/s);

    expect(css).toContain('@keyframes slideEnter');
    expect(css).toMatch(/\.slide-enter\s*\{[^}]*animation:\s*slideEnter\b/s);

    const reducedMotionMatch = css.match(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{([\s\S]*)\}\s*$/);
    expect(reducedMotionMatch).not.toBeNull();
    const reducedMotionBlock = reducedMotionMatch![1];
    expect(reducedMotionBlock).toMatch(/\.slide-enter[\s\S]*?animation:\s*none;/);
  });
});
