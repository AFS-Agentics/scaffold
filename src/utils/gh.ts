import { execSync } from 'node:child_process';
import { logSuccess, logError, logInfo } from './helpers.js';

export function createGitHubRepo(projectName: string, dirPath: string): boolean {
  try {
    logInfo(`Creating GitHub repository "${projectName}"...`);
    execSync(`gh repo create "${projectName}" --public --source=. --remote=origin --push`, {
      cwd: dirPath,
      stdio: 'pipe',
    });
    logSuccess(`GitHub repository "${projectName}" created and pushed`);
    return true;
  } catch (error) {
    logError(`Failed to create GitHub repository: ${(error as Error).message}`);
    logInfo('Make sure gh CLI is installed and authenticated: https://cli.github.com');
    return false;
  }
}

export function isGhAvailable(): boolean {
  try {
    execSync('gh --version', { stdio: 'pipe' });
    return true;
  } catch {
    return false;
  }
}
