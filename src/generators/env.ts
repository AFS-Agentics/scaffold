import type { Language, GeneratorResult } from '../types.js';

function getEnvTemplate(language: Language): string {
  const templates: Record<Language, string> = {
    python: `# Python Environment Variables
DEBUG=true
LOG_LEVEL=info
DATABASE_URL=sqlite:///data.db
SECRET_KEY=change-me-to-a-random-secret
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ORIGINS=*
PYTHONPATH=.
`,

    rust: `# Rust Environment Variables
RUST_LOG=info
RUST_BACKTRACE=1
DATABASE_URL=postgres://user:password@localhost:5432/mydb
SECRET_KEY=change-me-to-a-random-secret
PORT=8080
HOST=0.0.0.0
`,

    go: `# Go Environment Variables
GO_ENV=development
PORT=8080
DATABASE_URL=postgres://user:password@localhost:5432/mydb
SECRET_KEY=change-me-to-a-random-secret
LOG_LEVEL=debug
CORS_ORIGINS=*
`,

    typescript: `# TypeScript/Node.js Environment Variables
NODE_ENV=development
PORT=3000
HOST=localhost
DATABASE_URL=postgres://user:password@localhost:5432/mydb
SECRET_KEY=change-me-to-a-random-secret
LOG_LEVEL=debug
CORS_ORIGINS=http://localhost:3000
API_VERSION=v1
`,

    java: `# Java Environment Variables
JAVA_HOME=/usr/lib/jvm/java-17
SPRING_PROFILES_ACTIVE=dev
DATABASE_URL=jdbc:postgresql://localhost:5432/mydb
DATABASE_USER=user
DATABASE_PASSWORD=password
SECRET_KEY=change-me-to-a-random-secret
SERVER_PORT=8080
LOG_LEVEL=DEBUG
`,

    cpp: `# C++ Environment Variables
BUILD_TYPE=debug
LOG_LEVEL=info
DATA_DIR=./data
CONFIG_PATH=./config.toml
PORT=8080
THREAD_COUNT=4
`,

    ruby: `# Ruby Environment Variables
RACK_ENV=development
PORT=3000
DATABASE_URL=postgres://user:password@localhost:5432/mydb
SECRET_KEY_BASE=change-me-to-a-random-secret
LOG_LEVEL=debug
RAILS_LOG_TO_STDOUT=true
`,

    zig: `# Zig Environment Variables
LOG_LEVEL=debug
PORT=8080
DATA_DIR=./data
MAX_CONNECTIONS=100
`,

    php: `# PHP Environment Variables
APP_ENV=development
APP_DEBUG=true
APP_URL=http://localhost:8000
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=myapp
DB_USERNAME=root
DB_PASSWORD=
APP_KEY=
`,

    csharp: `# C#/.NET Environment Variables
ASPNETCORE_ENVIRONMENT=Development
ASPNETCORE_URLS=http://localhost:5000
ConnectionStrings__DefaultConnection=Server=localhost;Database=mydb;User Id=sa;Password=YourPassword;TrustServerCertificate=true
SECRET_KEY=change-me-to-a-random-secret
LOG_LEVEL=Debug
`,
  };
  return templates[language] || templates.typescript;
}

export function generateEnv(language: Language): GeneratorResult {
  return {
    path: '.env.example',
    content: `# Environment Variables
# Copy this file to .env and fill in your values
# cp .env.example .env

${getEnvTemplate(language)}
`,
  };
}
