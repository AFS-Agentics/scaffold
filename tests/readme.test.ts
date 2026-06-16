import { describe, it, expect } from 'vitest';
import { generateReadme } from '../src/generators/readme.js';

describe('generateReadme', () => {
  it('should generate a README.md with the project name', () => {
    const result = generateReadme('my-project');
    expect(result.path).toBe('README.md');
    expect(result.content).toContain('# MyProject');
    expect(result.content).toContain('my-project');
  });

  it('should handle hyphenated project names', () => {
    const result = generateReadme('awesome-tool');
    expect(result.content).toContain('# AwesomeTool');
  });

  it('should include standard sections', () => {
    const result = generateReadme('test-project');
    expect(result.content).toContain('## Description');
    expect(result.content).toContain('## Installation');
    expect(result.content).toContain('## Usage');
    expect(result.content).toContain('## Development');
    expect(result.content).toContain('## Contributing');
    expect(result.content).toContain('## License');
  });

  it('should include code blocks', () => {
    const result = generateReadme('test');
    expect(result.content).toContain('```bash');
    expect(result.content).toContain('```');
  });

  it('should handle single-word project names', () => {
    const result = generateReadme('app');
    expect(result.content).toContain('# App');
  });
});
