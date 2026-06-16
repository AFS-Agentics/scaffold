.PHONY: help build test clean lint run install

help: ## Show this help message
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

install: ## Install project dependencies
	@echo "Installing dependencies for test-project..."

build: ## Build the project
	@echo "Building test-project..."
	npm run build

test: ## Run tests
	@echo "Running tests..."
	npm test

lint: ## Lint and format check
	@echo "Running linter..."
	npm run lint

clean: ## Clean build artifacts
	@echo "Cleaning..."
	rm -rf dist/ node_modules/.cache

run: ## Run the project
	@echo "Running test-project..."

format: ## Format code
	@echo "Formatting code..."

all: clean install lint test build ## Run all checks (clean → install → lint → test → build)
