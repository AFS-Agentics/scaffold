import type { Language, GeneratorResult } from '../types.js';

const GITIGNORE_TEMPLATES: Record<Language, string> = {
  python: `# Python .gitignore
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
env/
venv/
.venv/
*.egg-info/
.eggs/
dist/
build/
*.egg
.wheel
pip-log.txt
pip-delete-this-directory.txt
.pytest_cache/
.mypy_cache/
.ruff_cache/
.tox/
.coverage
htmlcov/
.coveragerc
*.log
.DS_Store
`,

  rust: `# Rust .gitignore
target/
**/*.rs.bk
Cargo.lock
*.pdb
.DS_Store
*.swp
*.swo
*~
`,

  go: `# Go .gitignore
*.exe
*.exe~
*.dll
*.so
*.dylib
*.test
*.out
vendor/
dist/
bin/
.DS_Store
*.swp
*.swo
`,

  typescript: `# TypeScript .gitignore
node_modules/
dist/
build/
*.tsbuildinfo
.env
.eslintcache
*.js.map
*.d.ts.map
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.DS_Store
*.swp
*.swo
`,

  java: `# Java .gitignore
*.class
*.jar
*.war
*.nar
*.ear
*.zip
*.tar.gz
*.rar
hs_err_pid*
target/
build/
!.mvn/wrapper/maven-wrapper.jar
.log
*.log
.DS_Store
*.iml
.idea/
*.swp
*.swo
`,

  cpp: `# C++ .gitignore
*.o
*.obj
*.exe
*.out
*.app
*.dll
*.dylib
*.so
*.lib
*.a
build/
cmake-build-*/
.vscode/
.idea/
*.swp
*.swo
*~
.DS_Store
`,

  ruby: `# Ruby .gitignore
*.gem
.bundle/
vendor/bundle
Gemfile.lock
log/*
tmp/*
*.log
*.pid
*.sqlite
.DS_Store
*.swp
*.swo
`,

  zig: `# Zig .gitignore
zig-out/
zig-cache/
*.obj
*.exe
*.pdb
.DS_Store
*.swp
*.swo
`,

  php: `# PHP .gitignore
vendor/
composer.lock
.env
.phpunit.result.cache
*.log
.DS_Store
*.swp
*.swo
`,

  csharp: `# C# .gitignore
bin/
obj/
*.csproj.user
*.user
*.suo
*.userprefs
.vs/
packages/
*.nupkg
[Dd]ebug/
[Rr]elease/
*.dll
*.exe
*.pdb
*.msi
.DS_Store
`,
};

export function generateGitignore(language: Language): GeneratorResult {
  const content = GITIGNORE_TEMPLATES[language] || GITIGNORE_TEMPLATES.typescript;
  return {
    path: '.gitignore',
    content,
  };
}
