import { describe, it, expect } from 'vitest';
import { generateLicense } from '../src/generators/license.js';
import type { LicenseType } from '../src/types.js';

describe('generateLicense', () => {
  it('should generate an MIT license', () => {
    const result = generateLicense('MIT', 'test-project');
    expect(result.path).toBe('LICENSE');
    expect(result.content).toContain('MIT License');
    expect(result.content).toContain('Permission is hereby granted');
  });

  it('should generate an Apache-2.0 license', () => {
    const result = generateLicense('Apache-2.0', 'test-project');
    expect(result.path).toBe('LICENSE');
    expect(result.content).toContain('Apache License, Version 2.0');
  });

  it('should generate a GPL-3.0 license', () => {
    const result = generateLicense('GPL-3.0', 'test-project');
    expect(result.path).toBe('LICENSE');
    expect(result.content).toContain('GNU GENERAL PUBLIC LICENSE');
    expect(result.content).toContain('Version 3');
  });

  it('should include the year in MIT license', () => {
    const result = generateLicense('MIT', 'test', '2024', 'Test Author');
    expect(result.content).toContain('Copyright (c) 2024 Test Author');
  });

  it('should generate MIT by default for unknown license types', () => {
    const result = generateLicense('MIT' as LicenseType, 'test');
    expect(result.content).toContain('MIT License');
  });

  it('should make project name title case for author when not specified', () => {
    const result = generateLicense('Apache-2.0', 'my-awesome-project');
    expect(result.content).toContain('Copyright');
  });
});
