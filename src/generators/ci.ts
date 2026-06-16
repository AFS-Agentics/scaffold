import type { Language, GeneratorResult } from '../types.js';
import { toKebabCase } from '../utils/helpers.js';

function getCiSteps(language: Language): string {
  const setups: Record<Language, string> = {
    python: `      - name: Set up Python
        uses: actions/setup-python@v5
        with:
          python-version: '3.12'
      - name: Install dependencies
        run: |
          python -m pip install --upgrade pip
          pip install -e ".[dev]"
      - name: Lint
        run: ruff check .
      - name: Test
        run: pytest`,
    rust: `      - name: Set up Rust
        uses: actions-rust-lang/setup-rust-toolchain@v1
        with:
          toolchain: stable
      - name: Build
        run: cargo build --verbose
      - name: Lint
        run: cargo clippy -- -D warnings
      - name: Test
        run: cargo test`,
    go: `      - name: Set up Go
        uses: actions/setup-go@v5
        with:
          go-version: '1.22'
      - name: Build
        run: go build -v ./...
      - name: Lint
        run: go vet ./...
      - name: Test
        run: go test -v ./...`,
    typescript: `      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - name: Install dependencies
        run: npm ci
      - name: Lint
        run: npm run lint
      - name: Build
        run: npm run build
      - name: Test
        run: npm test`,
    java: `      - name: Set up JDK 17
        uses: actions/setup-java@v4
        with:
          java-version: '17'
          distribution: 'temurin'
          cache: maven
      - name: Build and Test
        run: ./mvnw verify`,
    cpp: `      - name: Set up CMake
        uses: lukka/get-cmake@latest
      - name: Configure
        run: cmake -B build -DCMAKE_BUILD_TYPE=Release
      - name: Build
        run: cmake --build build
      - name: Test
        run: ctest --test-dir build`,
    ruby: `      - name: Set up Ruby
        uses: ruby/setup-ruby@v1
        with:
          ruby-version: '3.3'
          bundler-cache: true
      - name: Lint
        run: bundle exec rubocop
      - name: Test
        run: bundle exec rspec`,
    zig: `      - name: Set up Zig
        uses: goto-bus-stop/setup-zig@v2
        with:
          version: '0.12.0'
      - name: Build
        run: zig build
      - name: Test
        run: zig test src/main.zig`,
    php: `      - name: Set up PHP
        uses: shivammathur/setup-php@v2
        with:
          php-version: '8.3'
          coverage: xdebug
      - name: Install dependencies
        run: composer install --prefer-dist --no-progress
      - name: Lint
        run: ./vendor/bin/phpcs
      - name: Test
        run: ./vendor/bin/phpunit`,
    csharp: `      - name: Set up .NET
        uses: actions/setup-dotnet@v4
        with:
          dotnet-version: '8.0'
      - name: Restore dependencies
        run: dotnet restore
      - name: Build
        run: dotnet build --no-restore
      - name: Test
        run: dotnet test --no-build --verbosity normal`,
  };
  return setups[language] || setups.typescript;
}

export function generateCi(language: Language, projectName: string): GeneratorResult {
  const repoName = toKebabCase(projectName);

  return {
    path: '.github/workflows/ci.yml',
    content: `name: CI

on:
  push:
    branches: [main, master]
  pull_request:
    branches: [main, master]

permissions:
  contents: read

jobs:
  ci:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

${getCiSteps(language)}

      - name: Notify on failure
        if: \${{ failure() }}
        run: echo "CI pipeline failed for ${repoName}"
`,
  };
}
