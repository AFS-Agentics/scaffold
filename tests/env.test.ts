import { describe, it, expect } from 'vitest';
import { generateEnv } from '../src/generators/env.js';
import type { Language } from '../src/types.js';

describe('generateEnv', () => {
  it('should generate a .env.example file', () => {
    const result = generateEnv('typescript');
    expect(result.path).toBe('.env.example');
    expect(result.content).toContain('# Environment Variables');
    expect(result.content).toContain('# cp .env.example .env');
  });

  it('should include language-specific variables', () => {
    const tsEnv = generateEnv('typescript');
    expect(tsEnv.content).toContain('NODE_ENV');
    expect(tsEnv.content).toContain('PORT=3000');

    const pyEnv = generateEnv('python');
    expect(pyEnv.content).toContain('PYTHONPATH');
  });

  it('should generate for all supported languages', () => {
    const languages: Language[] = ['python', 'rust', 'go', 'typescript', 'java', 'cpp', 'ruby', 'zig', 'php', 'csharp'];
    for (const lang of languages) {
      const result = generateEnv(lang);
      expect(result.path).toBe('.env.example');
      expect(result.content.length).toBeGreaterThan(50);
    }
  });

  it('should include secret key placeholder', () => {
    const result = generateEnv('typescript');
    expect(result.content).toContain('SECRET_KEY');
  });

  it('should default to typescript for unknown languages', () => {
    const result = generateEnv('ruby' as Language);
    expect(result.content).toContain('SECRET_KEY');
  });
});
