import { describe, it, expect } from 'vitest';
import { generateEditorconfig } from '../src/generators/editorconfig.js';

describe('generateEditorconfig', () => {
  it('should generate a .editorconfig file', () => {
    const result = generateEditorconfig();
    expect(result.path).toBe('.editorconfig');
    expect(result.content).toContain('root = true');
  });

  it('should include standard settings', () => {
    const result = generateEditorconfig();
    expect(result.content).toContain('indent_style = space');
    expect(result.content).toContain('indent_size = 2');
    expect(result.content).toContain('charset = utf-8');
    expect(result.content).toContain('trim_trailing_whitespace = true');
    expect(result.content).toContain('insert_final_newline = true');
  });

  it('should handle markdown files', () => {
    const result = generateEditorconfig();
    expect(result.content).toContain('[*.md]');
    expect(result.content).toContain('trim_trailing_whitespace = false');
  });

  it('should handle Makefile files', () => {
    const result = generateEditorconfig();
    expect(result.content).toContain('[Makefile]');
    expect(result.content).toContain('indent_style = tab');
  });
});
