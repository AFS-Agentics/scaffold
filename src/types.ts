export type Language =
  | 'python'
  | 'rust'
  | 'go'
  | 'typescript'
  | 'java'
  | 'cpp'
  | 'ruby'
  | 'zig'
  | 'php'
  | 'csharp';

export type LicenseType = 'MIT' | 'Apache-2.0' | 'GPL-3.0';

export interface ScaffoldOptions {
  projectName: string;
  language: Language;
  license: LicenseType;
  initGit: boolean;
  createGitHub: boolean;
  outputDir: string;
}

export interface GeneratorResult {
  path: string;
  content: string;
}

export interface CliOptions {
  projectName?: string;
  output?: string;
  language?: Language;
  license?: LicenseType;
  noGit?: boolean;
  noGitHub?: boolean;
  yes?: boolean;
}

export const SUPPORTED_LANGUAGES: Language[] = [
  'python',
  'rust',
  'go',
  'typescript',
  'java',
  'cpp',
  'ruby',
  'zig',
  'php',
  'csharp',
];

export const SUPPORTED_LICENSES: LicenseType[] = ['MIT', 'Apache-2.0', 'GPL-3.0'];
