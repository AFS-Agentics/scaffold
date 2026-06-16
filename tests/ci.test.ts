import { describe, it, expect } from 'vitest';
import { generateCi } from '../src/generators/ci.js';
import type { Language } from '../src/types.js';

describe('generateCi', () => {
  it('should generate a CI workflow file', () => {
    const result = generateCi('typescript', 'test-project');
    expect(result.path).toBe('.github/workflows/ci.yml');
    expect(result.content).toContain('name: CI');
  });

  it('should include CI triggers', () => {
    const result = generateCi('python', 'test');
    expect(result.content).toContain('on:');
    expect(result.content).toContain('push:');
    expect(result.content).toContain('pull_request:');
  });

  it('should include language-specific setup steps', () => {
    const tsCi = generateCi('typescript', 'test');
    expect(tsCi.content).toContain('actions/setup-node');
    expect(tsCi.content).toContain('npm ci');

    const rustCi = generateCi('rust', 'test');
    expect(rustCi.content).toContain('actions-rust-lang/setup-rust-toolchain');
    expect(rustCi.content).toContain('cargo test');
  });

  it('should include checkout step', () => {
    const result = generateCi('go', 'test');
    expect(result.content).toContain('actions/checkout');
  });

  it('should include build and test steps', () => {
    const result = generateCi('java', 'test-project');
    expect(result.content).toContain('Build');
    expect(result.content).toContain('Test');
  });

  it('should handle project name in output', () => {
    const result = generateCi('cpp', 'my-cool-project');
    expect(result.content).toContain('my-cool-project');
  });

  it('should generate for all supported languages', () => {
    const languages: Language[] = ['python', 'rust', 'go', 'typescript', 'java', 'cpp', 'ruby', 'zig', 'php', 'csharp'];
    for (const lang of languages) {
      const result = generateCi(lang, 'test');
      expect(result.path).toBe('.github/workflows/ci.yml');
      expect(result.content.length).toBeGreaterThan(100);
      expect(result.content).toContain('runs-on: ubuntu-latest');
    }
  });
});
