import { describe, it, expect } from 'vitest';
import { toKebabCase, toPascalCase, ensureDir, logSuccess, logInfo, logError, logWarning } from '../src/utils/helpers.js';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

describe('helpers', () => {
  describe('toKebabCase', () => {
    it('should convert strings to kebab case', () => {
      expect(toKebabCase('My Project')).toBe('my-project');
      expect(toKebabCase('HelloWorld')).toBe('helloworld');
      expect(toKebabCase('already-kebab')).toBe('already-kebab');
      expect(toKebabCase('  spaces  here  ')).toBe('spaces-here');
    });

    it('should remove leading and trailing hyphens', () => {
      expect(toKebabCase('-hello-')).toBe('hello');
      expect(toKebabCase('---test---')).toBe('test');
    });

    it('should handle empty strings', () => {
      expect(toKebabCase('')).toBe('');
    });
  });

  describe('toPascalCase', () => {
    it('should convert strings to Pascal case', () => {
      expect(toPascalCase('my-project')).toBe('MyProject');
      expect(toPascalCase('hello world')).toBe('HelloWorld');
      expect(toPascalCase('foo_bar')).toBe('FooBar');
    });

    it('should handle already PascalCase strings', () => {
      expect(toPascalCase('AlreadyPascal')).toBe('AlreadyPascal');
    });

    it('should handle single word', () => {
      expect(toPascalCase('test')).toBe('Test');
    });
  });

  describe('ensureDir', () => {
    it('should create a directory if it does not exist', () => {
      const tmpDir = mkdtempSync(join(tmpdir(), 'scaffold-test-'));
      const testDir = join(tmpDir, 'nested', 'dirs');

      expect(existsSync(testDir)).toBe(false);
      ensureDir(testDir);
      expect(existsSync(testDir)).toBe(true);

      // Cleanup
      rmSync(tmpDir, { recursive: true, force: true });
    });

    it('should not throw if directory already exists', () => {
      const tmpDir = mkdtempSync(join(tmpdir(), 'scaffold-test-'));
      ensureDir(tmpDir);
      expect(() => ensureDir(tmpDir)).not.toThrow();
      rmSync(tmpDir, { recursive: true, force: true });
    });
  });

  describe('logging functions', () => {
    it('should log without errors', () => {
      expect(() => logSuccess('test')).not.toThrow();
      expect(() => logInfo('test')).not.toThrow();
      expect(() => logError('test')).not.toThrow();
      expect(() => logWarning('test')).not.toThrow();
    });
  });
});
