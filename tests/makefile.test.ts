import { describe, it, expect } from 'vitest';
import { generateMakefile } from '../src/generators/makefile.js';
import type { Language } from '../src/types.js';

describe('generateMakefile', () => {
  it('should generate a Makefile', () => {
    const result = generateMakefile('typescript', 'test-project');
    expect(result.path).toBe('Makefile');
    expect(result.content).toContain('.PHONY');
  });

  it('should include common targets', () => {
    const result = generateMakefile('typescript', 'test');
    expect(result.content).toContain('help:');
    expect(result.content).toContain('build:');
    expect(result.content).toContain('test:');
    expect(result.content).toContain('lint:');
    expect(result.content).toContain('clean:');
    expect(result.content).toContain('install:');
  });

  it('should include language-specific build commands', () => {
    const tsMakefile = generateMakefile('typescript', 'test');
    expect(tsMakefile.content).toContain('npm run build');

    const rustMakefile = generateMakefile('rust', 'test');
    expect(rustMakefile.content).toContain('cargo build');
  });

  it('should include language-specific test commands', () => {
    const pyMakefile = generateMakefile('python', 'test');
    expect(pyMakefile.content).toContain('python -m pytest');

    const goMakefile = generateMakefile('go', 'test');
    expect(goMakefile.content).toContain('go test');
  });

  it('should include language-specific lint commands', () => {
    const rustMakefile = generateMakefile('rust', 'test');
    expect(rustMakefile.content).toContain('cargo clippy');
  });

  it('should include .PHONY declaration', () => {
    const result = generateMakefile('go', 'test');
    expect(result.content).toMatch(/\.PHONY: .*/);
  });

  it('should include all target', () => {
    const result = generateMakefile('python', 'test');
    expect(result.content).toContain('all:');
  });

  it('should handle all supported languages', () => {
    const languages: Language[] = ['python', 'rust', 'go', 'typescript', 'java', 'cpp', 'ruby', 'zig', 'php', 'csharp'];
    for (const lang of languages) {
      const result = generateMakefile(lang, 'test');
      expect(result.path).toBe('Makefile');
      expect(result.content.length).toBeGreaterThan(50);
    }
  });
});
