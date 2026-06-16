import { execSync } from 'node:child_process';
import { logSuccess, logError, logInfo } from './helpers.js';

export function gitInit(dirPath: string): boolean {
  try {
    execSync('git init', { cwd: dirPath, stdio: 'pipe' });
    logSuccess('Git repository initialized');
    return true;
  } catch (error) {
    logError(`Failed to initialize git repository: ${(error as Error).message}`);
    return false;
  }
}

export function gitAddAndCommit(dirPath: string, message = 'Initial commit'): boolean {
  try {
    execSync('git add -A', { cwd: dirPath, stdio: 'pipe' });
    execSync(`git commit -m "${message}"`, { cwd: dirPath, stdio: 'pipe' });
    logSuccess(`Changes committed: "${message}"`);
    return true;
  } catch (error) {
    logError(`Failed to commit: ${(error as Error).message}`);
    return false;
  }
}

export function isGitAvailable(): boolean {
  try {
    execSync('git --version', { stdio: 'pipe' });
    return true;
  } catch {
    return false;
  }
}
