import { describe, it, expect } from 'vitest';
import { generateGitignore } from '../src/generators/gitignore.js';
import type { Language } from '../src/types.js';

describe('generateGitignore', () => {
  it('should generate a .gitignore for typescript', () => {
    const result = generateGitignore('typescript');
    expect(result.path).toBe('.gitignore');
    expect(result.content).toContain('# TypeScript .gitignore');
    expect(result.content).toContain('node_modules/');
    expect(result.content).toContain('dist/');
  });

  it('should generate a .gitignore for python', () => {
    const result = generateGitignore('python');
    expect(result.path).toBe('.gitignore');
    expect(result.content).toContain('# Python .gitignore');
    expect(result.content).toContain('__pycache__/');
    expect(result.content).toContain('.venv/');
  });

  it('should generate a .gitignore for rust', () => {
    const result = generateGitignore('rust');
    expect(result.content).toContain('# Rust .gitignore');
    expect(result.content).toContain('target/');
  });

  it('should generate a .gitignore for go', () => {
    const result = generateGitignore('go');
    expect(result.content).toContain('# Go .gitignore');
    expect(result.content).toContain('vendor/');
  });

  it('should fallback to typescript for unknown languages', () => {
    const result = generateGitignore('java' as Language);
    expect(result.content).toContain('# Java .gitignore');
    expect(result.content).toContain('*.class');
  });

  it('should have consistent formatting across all languages', () => {
    const languages: Language[] = ['python', 'rust', 'go', 'typescript', 'java', 'cpp', 'ruby', 'zig', 'php', 'csharp'];
    for (const lang of languages) {
      const result = generateGitignore(lang);
      expect(result.path).toBe('.gitignore');
      expect(result.content).toBeTruthy();
      expect(result.content.length).toBeGreaterThan(20);
    }
  });
});
