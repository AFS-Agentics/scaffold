import type { Language, GeneratorResult } from '../types.js';

function getBuildCommand(language: Language): string {
  const commands: Record<Language, string> = {
    python: '\tpython -m build',
    rust: '\tcargo build --release',
    go: '\tgo build -o bin/ ./...',
    typescript: '\tnpm run build',
    java: '\t./mvnw package',
    cpp: '\tcmake --build build',
    ruby: '\tbundle exec rake build',
    zig: '\tzig build',
    php: '\tcomposer install --no-dev',
    csharp: '\tdotnet build -c Release',
  };
  return commands[language] || commands.typescript;
}

function getTestCommand(language: Language): string {
  const commands: Record<Language, string> = {
    python: '\tpython -m pytest',
    rust: '\tcargo test',
    go: '\tgo test ./...',
    typescript: '\tnpm test',
    java: '\t./mvnw test',
    cpp: '\tctest --test-dir build',
    ruby: '\tbundle exec rspec',
    zig: '\tzig test src/main.zig',
    php: '\t./vendor/bin/phpunit',
    csharp: '\tdotnet test',
  };
  return commands[language] || commands.typescript;
}

function getLintCommand(language: Language): string {
  const commands: Record<Language, string> = {
    python: '\truff check',
    rust: '\tcargo clippy',
    go: '\tgolangci-lint run',
    typescript: '\tnpm run lint',
    java: '\t./mvnw checkstyle:check',
    cpp: '\tcmake --build build --target lint',
    ruby: '\tbundle exec rubocop',
    zig: '\tzig fmt --check .',
    php: '\t./vendor/bin/phpcs',
    csharp: '\tdotnet format --verify-no-changes',
  };
  return commands[language] || commands.typescript;
}

function getCleanCommand(language: Language): string {
  const commands: Record<Language, string> = {
    python: '\trm -rf build/ dist/ *.egg-info/ __pycache__/ .pytest_cache/ .ruff_cache/ .mypy_cache/ .tox/',
    rust: '\tcargo clean',
    go: '\trm -rf bin/ dist/',
    typescript: '\trm -rf dist/ node_modules/.cache',
    java: '\t./mvnw clean',
    cpp: '\trm -rf build/',
    ruby: '\trm -rf *.gem .bundle/',
    zig: '\trm -rf zig-out/ zig-cache/',
    php: '\trm -rf vendor/',
    csharp: '\trm -rf bin/ obj/',
  };
  return commands[language] || commands.typescript;
}

export function generateMakefile(language: Language, projectName: string): GeneratorResult {
  return {
    path: 'Makefile',
    content: `.PHONY: help build test clean lint run install

help: ## Show this help message
\t@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\\033[36m%-20s\\033[0m %s\\n", $$1, $$2}'

install: ## Install project dependencies
\t@echo "Installing dependencies for ${projectName}..."

build: ## Build the project
\t@echo "Building ${projectName}..."
${getBuildCommand(language)}

test: ## Run tests
\t@echo "Running tests..."
${getTestCommand(language)}

lint: ## Lint and format check
\t@echo "Running linter..."
${getLintCommand(language)}

clean: ## Clean build artifacts
\t@echo "Cleaning..."
${getCleanCommand(language)}

run: ## Run the project
\t@echo "Running ${projectName}..."

format: ## Format code
\t@echo "Formatting code..."

all: clean install lint test build ## Run all checks (clean → install → lint → test → build)
`,
  };
}
