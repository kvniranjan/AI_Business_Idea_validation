.PHONY: install install-dev test lint format security-check clean

# Install production dependencies
install:
	pip install -r requirements.txt

# Install development dependencies
install-dev:
	pip install -r requirements-dev.txt

# Run tests with coverage
test:
	pytest

# Run linting
lint:
	ruff check .
	mypy src/

# Format code
format:
	black .
	ruff check --fix .

# Security vulnerability check
security-check:
	pip-audit
	safety check

# Check for outdated packages
outdated:
	pip list --outdated

# Clean build artifacts
clean:
	rm -rf build/
	rm -rf dist/
	rm -rf *.egg-info
	rm -rf .pytest_cache/
	rm -rf .mypy_cache/
	rm -rf .ruff_cache/
	rm -rf htmlcov/
	find . -type d -name __pycache__ -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete

# Run all checks (lint + test + security)
check: lint test security-check

# Setup development environment
setup-dev: install-dev
	@echo "✅ Development environment setup complete!"
	@echo "📝 Don't forget to:"
	@echo "   1. Copy .env.example to .env"
	@echo "   2. Add your API keys to .env"
