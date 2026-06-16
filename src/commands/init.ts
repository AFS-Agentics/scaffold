import { join } from 'node:path';
import { existsSync } from 'node:fs';
import { intro, outro, text, select, confirm, isCancel, cancel, spinner } from '@clack/prompts';
import picocolors from 'picocolors';
import type { Language, LicenseType, ScaffoldOptions } from '../types.js';
import { SUPPORTED_LANGUAGES, SUPPORTED_LICENSES } from '../types.js';
import { generateGitignore } from '../generators/gitignore.js';
import { generateReadme } from '../generators/readme.js';
import { generateLicense } from '../generators/license.js';
import { generateMakefile } from '../generators/makefile.js';
import { generateEditorconfig } from '../generators/editorconfig.js';
import { generateEnv } from '../generators/env.js';
import { generateCi } from '../generators/ci.js';
import { ensureDir, writeGeneratorResults, logSuccess, logInfo, logError, toKebabCase } from '../utils/helpers.js';
import { gitInit, gitAddAndCommit, isGitAvailable } from '../utils/git.js';
import { createGitHubRepo, isGhAvailable } from '../utils/gh.js';
import type { GeneratorResult } from '../types.js';

async function promptProjectName(defaultName?: string): Promise<string> {
  if (defaultName) {
    return toKebabCase(defaultName);
  }

  const name = await text({
    message: 'What is the name of your project?',
    placeholder: 'my-awesome-project',
    defaultValue: 'my-project',
    validate(value) {
      if (!value || value.trim().length === 0) {
        return 'Project name is required';
      }
      if (!/^[a-z0-9][a-z0-9._-]*$/i.test(value.trim())) {
        return 'Project name must start with a letter or number and contain only letters, numbers, hyphens, underscores, and dots';
      }
      return undefined;
    },
  });

  if (isCancel(name)) {
    cancel('Operation cancelled');
    process.exit(0);
  }

  return toKebabCase(name.trim());
}

async function promptLanguage(): Promise<Language> {
  const lang = await select({
    message: 'Which language will your project use?',
    options: [
      { value: 'typescript', label: 'TypeScript' },
      { value: 'python', label: 'Python' },
      { value: 'rust', label: 'Rust' },
      { value: 'go', label: 'Go' },
      { value: 'java', label: 'Java' },
      { value: 'cpp', label: 'C++' },
      { value: 'ruby', label: 'Ruby' },
      { value: 'zig', label: 'Zig' },
      { value: 'php', label: 'PHP' },
      { value: 'csharp', label: 'C#' },
    ],
  });

  if (isCancel(lang)) {
    cancel('Operation cancelled');
    process.exit(0);
  }

  return lang as Language;
}

async function promptLicense(): Promise<LicenseType> {
  const license = await select({
    message: 'Which license would you like to use?',
    options: [
      { value: 'MIT', label: 'MIT License' },
      { value: 'Apache-2.0', label: 'Apache License 2.0' },
      { value: 'GPL-3.0', label: 'GNU General Public License v3.0' },
    ],
  });

  if (isCancel(license)) {
    cancel('Operation cancelled');
    process.exit(0);
  }

  return license as LicenseType;
}

async function promptInitGit(): Promise<boolean> {
  const shouldInit = await confirm({
    message: 'Initialize a git repository?',
    initialValue: true,
  });

  if (isCancel(shouldInit)) {
    cancel('Operation cancelled');
    process.exit(0);
  }

  return shouldInit;
}

async function promptCreateGitHub(): Promise<boolean> {
  if (!isGhAvailable()) {
    logInfo('GitHub CLI (gh) is not installed. Skipping GitHub repo creation.');
    return false;
  }

  const shouldCreate = await confirm({
    message: 'Create a GitHub repository and push? (requires gh CLI)',
    initialValue: false,
  });

  if (isCancel(shouldCreate)) {
    cancel('Operation cancelled');
    process.exit(0);
  }

  return shouldCreate;
}

export async function initCommand(projectNameArg?: string, options?: { output?: string; language?: Language; license?: LicenseType; noGit?: boolean; noGitHub?: boolean; yes?: boolean }): Promise<void> {
  intro(picocolors.bgCyan(picocolors.black(' scaffold init ')));

  // Validate options before prompting
  if (options?.language && !SUPPORTED_LANGUAGES.includes(options.language)) {
    logError(`Invalid language "${options.language}". Supported languages: ${SUPPORTED_LANGUAGES.join(', ')}`);
    process.exit(1);
  }

  if (options?.license && !SUPPORTED_LICENSES.includes(options.license)) {
    logError(`Invalid license "${options.license}". Supported licenses: ${SUPPORTED_LICENSES.join(', ')}`);
    process.exit(1);
  }

  // Gather options via interactive prompts
  const resolvedName = projectNameArg || (options?.yes ? 'my-project' : undefined);
  const projectName = await promptProjectName(resolvedName);
  const language = options?.language || await promptLanguage();
  const licenseType = options?.license || await promptLicense();
  const shouldInitGit = options?.noGit ? false : options?.yes ? true : await promptInitGit();
  const shouldCreateGitHub = options?.noGitHub ? false : options?.yes ? isGhAvailable() : await promptCreateGitHub();

  const outputDir = options?.output
    ? join(process.cwd(), options.output)
    : join(process.cwd(), projectName);

  // Check if output directory already exists
  if (existsSync(outputDir)) {
    logError(`Directory "${outputDir}" already exists.`);
    process.exit(1);
  }

  const scaffoldOptions: ScaffoldOptions = {
    projectName,
    language,
    license: licenseType,
    initGit: shouldInitGit,
    createGitHub: shouldCreateGitHub,
    outputDir,
  };

  const s = spinner();
  s.start('Generating project...');

  try {
    const generators: GeneratorResult[] = [
      generateGitignore(language),
      generateReadme(projectName),
      generateLicense(licenseType, projectName),
      generateMakefile(language, projectName),
      generateEditorconfig(),
      generateEnv(language),
      generateCi(language, projectName),
    ];

    ensureDir(outputDir);
    const createdFiles = writeGeneratorResults(outputDir, generators);

    s.stop('Project files generated');

    console.log('');
    logInfo(`Project "${projectName}" scaffolded at ${outputDir}`);
    console.log('');

    // Print created files
    for (const file of createdFiles) {
      logSuccess(file.replace(outputDir, projectName));
    }

    // Git init if requested
    if (shouldInitGit) {
      console.log('');
      logInfo('Initializing git repository...');

      if (!isGitAvailable()) {
        logError('Git is not installed. Skipping git initialization.');
      } else {
        gitInit(outputDir);
        gitAddAndCommit(outputDir);
      }
    }

    // GitHub if requested
    if (shouldCreateGitHub && shouldInitGit) {
      console.log('');
      createGitHubRepo(projectName, outputDir);
    }

    console.log('');
    outro(picocolors.green(`Done! 🎉 Project "${projectName}" is ready.`));
  } catch (error) {
    s.stop('Generation failed');
    logError(`Failed to scaffold project: ${(error as Error).message}`);
    process.exit(1);
  }
}
