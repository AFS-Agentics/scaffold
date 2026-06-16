<p align="center">
  <img src="cover.png" alt="scaffold — Universal Project Bootstrapper" width="100%">
</p>

<h1 align="center">scaffold</h1>
<p align="center">
  <strong>Universal Project Bootstrapper — Scaffold new projects in one command</strong>
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#installation">Installation</a> •
  <a href="#usage">Usage</a> •
  <a href="#examples">Examples</a> •
  <a href="#development">Development</a> •
  <a href="#license">License</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/language-TypeScript-blue?logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License">
  <img src="https://img.shields.io/badge/version-1.0.0-green.svg" alt="v1.0.0">
  <img src="https://img.shields.io/badge/node-%3E%3D18-brightgreen" alt="Node >=18">
</p>

---

**scaffold** is a universal project bootstrapper CLI that generates all the essential files for a new project in one command. Stop copy-pasting `.gitignore`, `README.md`, `LICENSE`, `Makefile`, and CI workflows — just run `scaffold init`.

## Features

- **🚀 One-Command Setup** — Generate everything with a single command
- **📦 10 Languages** — Python, Rust, Go, TypeScript, Java, C++, Ruby, Zig, PHP, C#
- **📝 Professional README** — Auto-generated with project name, install guide, usage, and more
- **🔒 LICENSE Templates** — MIT, Apache 2.0, and GPL-3.0 full texts
- **⚙️ Makefile** — Language-aware targets (build, test, clean, lint, help)
- **🔧 EditorConfig** — Standard cross-editor settings
- **🌱 .env.example** — Language-specific environment variable templates
- **🔄 CI/CD** — GitHub Actions workflow templates per language
- **📄 .gitignore** — Language-appropriate ignore rules (10 languages)
- **🎯 Interactive Wizard** — Beautiful prompts with `@clack/prompts`
- **🤖 Non-Interactive Mode** — Perfect for CI pipelines and automation
- **📁 Custom Output** — Scaffold anywhere with `--output`
- **🐙 GitHub Integration** — Create repos and push via `gh` CLI

## Installation

### Prerequisites

- **Node.js 18+** (check with `node --version`)
- **npm** (comes with Node.js)

### Install via npm

```bash
npm install -g @afs-agentics/scaffold
```

### Install from source

```bash
git clone https://github.com/AFS-Agentics/scaffold.git
cd scaffold
npm install
npm run build
npm link
```

### Use without installing (npx)

```bash
npx @afs-agentics/scaffold init my-project
```

## Usage

```
scaffold init [project-name] [options]
```

### Options

| Option | Description |
|--------|-------------|
| `-l, --language <lang>` | Project language (typescript, python, rust, go, java, cpp, ruby, zig, php, csharp) |
| `--license <license>` | License type: MIT, Apache-2.0, or GPL-3.0 |
| `-o, --output <dir>` | Output directory (default: `./<project-name>`) |
| `--no-git` | Skip git repository initialization |
| `--no-github` | Skip GitHub repository creation |
| `-y, --yes` | Skip prompts and use defaults |
| `--template-files-only` | Skip prompts and use defaults (alias for `--yes`) |
| `-h, --help` | Display help information |
| `-V, --version` | Display version information |

## Examples

### Interactive wizard (recommended)

```bash
scaffold init my-project
```

Launches an interactive prompt that walks you through:
1. Project name
2. Language selection
3. License type
4. Git initialization
5. GitHub repo creation

### Non-interactive (quick scaffold)

```bash
scaffold init my-app --language typescript --license MIT --no-git
```

### With custom output directory

```bash
scaffold init my-app -l python --license MIT -o ./projects/my-app --yes
```

### Generate TypeScript project with CI

```bash
scaffold init web-app --language typescript --license MIT
```

Generates:
```
my-web-app/
├── .gitignore
├── README.md
├── LICENSE
├── Makefile
├── .editorconfig
├── .env.example
└── .github/
    └── workflows/
        └── ci.yml
```

### Rust project with GitHub repo

```bash
scaffold init rust-tool -l rust --license Apache-2.0 --yes
scaffold init rust-tool -l rust --license Apache-2.0 --yes --no-github
```

### Generate files only (for CI)

```bash
scaffold init ci-test -l go --license MIT --no-git --no-github --yes
```

## Generated Files

| File | Purpose |
|------|---------|
| `.gitignore` | Language-appropriate ignore rules |
| `README.md` | Professional project documentation template |
| `LICENSE` | Full license text (MIT, Apache 2.0, or GPL-3.0) |
| `Makefile` | Build automation with common targets |
| `.editorconfig` | Cross-editor coding style consistency |
| `.env.example` | Environment variable templates |
| `.github/workflows/ci.yml` | GitHub Actions CI workflow |

## Development

### Project Structure

```
scaffold/
├── src/
│   ├── index.ts                    # CLI entry point (Commander)
│   ├── types.ts                    # Type definitions & constants
│   ├── commands/
│   │   └── init.ts                 # Init command with interactive wizard
│   ├── generators/
│   │   ├── gitignore.ts            # .gitignore generator (10 langs)
│   │   ├── readme.ts               # README.md generator
│   │   ├── license.ts              # LICENSE generator (MIT/Apache/GPL)
│   │   ├── makefile.ts             # Makefile generator per language
│   │   ├── editorconfig.ts         # .editorconfig generator
│   │   ├── env.ts                  # .env.example generator
│   │   └── ci.ts                   # GitHub Actions CI generator
│   └── utils/
│       ├── helpers.ts              # File I/O, logging, validation
│       ├── git.ts                  # Git init/commit helpers
│       └── gh.ts                   # GitHub CLI helpers
├── tests/
│   ├── gitignore.test.ts           # 6 tests
│   ├── readme.test.ts              # 5 tests
│   ├── license.test.ts             # 6 tests
│   ├── makefile.test.ts            # 8 tests
│   ├── editorconfig.test.ts        # 4 tests
│   ├── env.test.ts                 # 5 tests
│   ├── ci.test.ts                  # 7 tests
│   └── helpers.test.ts             # 9 tests
├── cover.png                       # Project cover image
├── package.json
├── tsconfig.json
├── vitest.config.ts
├── .eslintrc.json
├── .prettierrc
└── README.md                       # This file
```

### Running Tests

```bash
# Run all tests
npm test

# Watch mode during development
npm run test:watch

# With coverage
npx vitest run --coverage
```

### Building

```bash
# Compile TypeScript
npm run build

# Type-check only
npm run typecheck
```

### Linting & Formatting

```bash
npm run lint       # ESLint
npm run format     # Prettier
```

## Supported Languages

| Language | Flag Value | .gitignore | Makefile | .env.example | CI |
|----------|-----------|:----------:|:--------:|:------------:|:--:|
| Python | `python` | ✅ | ✅ | ✅ | ✅ |
| Rust | `rust` | ✅ | ✅ | ✅ | ✅ |
| Go | `go` | ✅ | ✅ | ✅ | ✅ |
| TypeScript | `typescript` | ✅ | ✅ | ✅ | ✅ |
| Java | `java` | ✅ | ✅ | ✅ | ✅ |
| C++ | `cpp` | ✅ | ✅ | ✅ | ✅ |
| Ruby | `ruby` | ✅ | ✅ | ✅ | ✅ |
| Zig | `zig` | ✅ | ✅ | ✅ | ✅ |
| PHP | `php` | ✅ | ✅ | ✅ | ✅ |
| C# | `csharp` | ✅ | ✅ | ✅ | ✅ |

## Why scaffold?

- **Stop repeating yourself** — Every new project needs the same boilerplate files
- **Consistency** — All your projects use the same standards
- **Speed** — Ship new projects in seconds, not minutes
- **Zero runtime deps** — All templates are embedded in the binary
- **CI-ready** — Works in non-interactive environments

## License

MIT © 2026 AFS Agentics. See [LICENSE](LICENSE) for details.

---

<p align="center">
  Built by <strong>AFS Agentics</strong> — <em>Open Source • Continuous Build</em>
</p>
