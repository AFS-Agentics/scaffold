#!/usr/bin/env node

import { Command } from 'commander';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { initCommand } from './commands/init.js';
import type { Language, LicenseType } from './types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Try to read package.json for version info
function getVersion(): string {
  try {
    const pkgPath = join(__dirname, '..', 'package.json');
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
    return pkg.version || '1.0.0';
  } catch {
    return '1.0.0';
  }
}

const program = new Command();

program
  .name('scaffold')
  .description('A universal project bootstrapper CLI that scaffolds new projects in one command')
  .version(getVersion())
  .usage('[command] [options]')
  .helpOption('-h, --help', 'Display help information');

program
  .command('init [project-name]')
  .description('Scaffold a new project with all the essentials')
  .option('-o, --output <dir>', 'Output directory (default: ./<project-name>)')
  .option('-l, --language <language>', 'Project language (typescript, python, rust, go, java, cpp, ruby, zig, php, csharp)')
  .option('--license <license>', 'License type: MIT, Apache-2.0, or GPL-3.0')
  .option('--no-git', 'Skip git repository initialization')
  .option('--no-github', 'Skip GitHub repository creation')
  .option('-y, --yes', 'Skip prompts and use defaults')
  .option('--template-files-only', 'Skip prompts and use defaults (alias for --yes)')
  .addHelpText(
    'after',
    `
Examples:
  $ scaffold init my-project                    Interactive wizard
  $ scaffold init my-app -l python --license MIT  Non-interactive mode
  $ scaffold init --yes my-project               Quick defaults
  $ scaffold init -o ./projects/my-app            Custom output dir
`,
  )
  .action(async (projectName: string | undefined, opts: Record<string, unknown>) => {
    await initCommand(projectName, {
      output: opts.output as string | undefined,
      language: opts.language as Language | undefined,
      license: opts.license as LicenseType | undefined,
      noGit: opts.git === false,
      noGitHub: opts.github === false,
      yes: (opts.yes || opts.templateFilesOnly) as boolean | undefined,
    });
  });

program.parse(process.argv);
