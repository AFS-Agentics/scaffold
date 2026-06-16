import { createWriteStream, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { GeneratorResult } from '../types.js';
import picocolors from 'picocolors';

export function ensureDir(dirPath: string): void {
  if (!existsSync(dirPath)) {
    mkdirSync(dirPath, { recursive: true });
  }
}

export function writeGeneratorResults(baseDir: string, results: GeneratorResult[]): string[] {
  const created: string[] = [];

  for (const result of results) {
    const fullPath = join(baseDir, result.path);
    ensureDir(resolve(fullPath, '..'));
    writeFileSync(fullPath, result.content, 'utf-8');
    created.push(fullPath);
  }

  return created;
}

export function logSuccess(message: string): void {
  console.log(`${picocolors.green('✓')} ${message}`);
}

export function logInfo(message: string): void {
  console.log(`${picocolors.blue('ℹ')} ${message}`);
}

export function logError(message: string): void {
  console.error(`${picocolors.red('✗')} ${message}`);
}

export function logWarning(message: string): void {
  console.log(`${picocolors.yellow('⚠')} ${message}`);
}

export function toKebabCase(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function toPascalCase(str: string): string {
  return str
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase())
    .replace(/^[a-z]/, (c) => c.toUpperCase());
}
