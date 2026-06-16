import type { GeneratorResult } from '../types.js';
import { toPascalCase } from '../utils/helpers.js';

export function generateReadme(projectName: string): GeneratorResult {
  const projectTitle = toPascalCase(projectName);

  return {
    path: 'README.md',
    content: `# ${projectTitle}

## Description

${projectTitle} is a modern, well-structured project built with best practices in mind.

## Installation

\`\`\`bash
# Clone the repository
git clone https://github.com/yourusername/${projectName}.git
cd ${projectName}

# Install dependencies
# (adjust based on your language/package manager)
\`\`\`

## Usage

\`\`\`bash
# Basic usage
# (add your command here)
\`\`\`

## Development

### Prerequisites

- List any prerequisites here
- Language runtime version
- Build tools

### Setup

\`\`\`bash
# Clone and enter the project
git clone https://github.com/yourusername/${projectName}.git
cd ${projectName}

# Install dependencies
# (package manager specific commands)
\`\`\`

### Running Tests

\`\`\`bash
# Run the test suite
# (test command)
\`\`\`

### Building

\`\`\`bash
# Build the project
# (build command)
\`\`\`

## Project Structure

\`\`\`
${projectName}/
├── src/            # Source code
├── tests/          # Test files
├── docs/           # Documentation
└── README.md       # This file
\`\`\`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add some amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request

## License

This project is licensed under the terms of the LICENSE file in the root directory.

## Acknowledgments

- List any inspirations, code snippets, etc.
- Thanks to contributors
`,
  };
}
