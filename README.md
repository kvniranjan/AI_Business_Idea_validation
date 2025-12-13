# AI Business Idea Validation Tool

An AI-powered tool for validating business ideas using advanced language models.

## Features

- AI-driven business idea analysis
- Market viability assessment
- Competitive landscape evaluation
- Risk analysis and recommendations

## Technology Stack

- **Python 3.10+**: Core language
- **OpenAI GPT / Anthropic Claude**: AI analysis
- **Pydantic**: Data validation and settings management
- **Click + Rich**: Beautiful CLI interface
- **FastAPI** (optional): REST API interface

## Quick Start

### Prerequisites

- Python 3.10 or higher
- pip package manager
- API key from OpenAI or Anthropic

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AI_Business_Idea_validation
   ```

2. **Create a virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   # Production dependencies only
   make install

   # Or for development (includes testing tools)
   make install-dev
   ```

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env and add your API keys
   ```

### Development Setup

```bash
# Install development dependencies
make install-dev

# Run tests
make test

# Run linting
make lint

# Format code
make format

# Security check
make security-check

# Run all checks (lint + test + security)
make check
```

## Dependency Management

### Security & Best Practices

This project follows strict dependency management practices:

- **Minimal Dependencies**: Only essential packages included
- **Version Pinning**: Semantic versioning with controlled ranges
- **Security Scanning**: Regular audits with `pip-audit` and `safety`
- **No Bloat**: Avoided heavy or deprecated packages
- **Modern Tools**: Using latest stable versions

### Key Dependencies

| Package | Purpose | Why This One? |
|---------|---------|---------------|
| `openai` / `anthropic` | AI/LLM APIs | Industry-standard AI providers |
| `pydantic` | Data validation | Type-safe, fast, well-maintained |
| `httpx` | HTTP client | Modern async support, actively maintained |
| `click` | CLI framework | Simple, powerful, widely adopted |
| `rich` | Terminal UI | Beautiful output, excellent UX |
| `ruff` | Linting | 10-100x faster than flake8, combines many tools |
| `black` | Code formatting | Opinionated, eliminates debates |

### Packages We Avoided

❌ **requests**: Replaced with `httpx` (better async, actively maintained)
❌ **moment**: Use built-in `datetime` instead
❌ **urllib2**: Deprecated, use `httpx`
❌ **flake8/isort**: Replaced with `ruff` (much faster)

### Regular Maintenance

```bash
# Check for outdated packages
make outdated

# Security vulnerability scan
make security-check

# Update dependencies (review changes carefully!)
pip list --outdated
pip install --upgrade <package-name>
```

See [SECURITY_BEST_PRACTICES.md](SECURITY_BEST_PRACTICES.md) for detailed security guidelines.

## Project Structure

```
AI_Business_Idea_validation/
├── src/                    # Source code
│   └── __init__.py
├── tests/                  # Test files
│   └── __init__.py
├── requirements.txt        # Production dependencies
├── requirements-dev.txt    # Development dependencies
├── pyproject.toml         # Project configuration
├── .env.example           # Environment variables template
├── .gitignore            # Git ignore rules
├── Makefile              # Development commands
└── README.md             # This file
```

## Contributing

1. Install development dependencies: `make install-dev`
2. Create a feature branch
3. Make changes and add tests
4. Run checks: `make check`
5. Submit a pull request

## Security

- Never commit `.env` files or API keys
- Use environment variables for secrets
- Run `make security-check` regularly
- Review dependency updates before applying

See [SECURITY_BEST_PRACTICES.md](SECURITY_BEST_PRACTICES.md) for more details.

## License

MIT
