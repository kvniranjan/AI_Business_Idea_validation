# Security Best Practices

## Dependency Management

### Regular Audits
```bash
# Check for security vulnerabilities (run weekly)
make security-check

# Or manually:
pip-audit
safety check

# Check for outdated packages
make outdated
```

### Update Strategy
1. **Monitor security advisories**: Set up GitHub Dependabot alerts
2. **Update regularly**: Review and update dependencies monthly
3. **Test after updates**: Run full test suite after any dependency update
4. **Pin versions**: Use version ranges (>=X.Y.Z,<MAJOR+1.0.0) for stability

### Version Pinning Strategy
- **Production**: Use `requirements.txt` with specific version ranges
- **Lock files**: Consider using `pip-tools` to generate `requirements.lock`
- **CI/CD**: Use locked dependencies for reproducible builds

## API Key Security

### Never Commit Secrets
- ✅ Use `.env` files (already in `.gitignore`)
- ✅ Use environment variables
- ❌ Never hardcode API keys in code
- ❌ Never commit `.env` to git

### Environment Variables
```bash
# Development
cp .env.example .env
# Edit .env with your actual keys

# Production
# Use your hosting platform's secret management:
# - AWS Secrets Manager
# - Google Cloud Secret Manager
# - Azure Key Vault
# - Heroku Config Vars
```

## Code Security

### Input Validation
- Always validate user input with Pydantic models
- Sanitize data before sending to AI APIs
- Implement rate limiting for API endpoints

### Error Handling
- Don't expose sensitive information in error messages
- Log errors securely
- Use structured logging (avoid logging secrets)

### Dependencies to AVOID
- ❌ `pickle` for untrusted data (use JSON instead)
- ❌ `eval()` or `exec()` with user input
- ❌ `requests` (use `httpx` for better async support)
- ❌ Old packages: `urllib2`, `optparse`

## Scanning Tools

### Pre-commit Hooks (Optional)
```bash
pip install pre-commit
```

Create `.pre-commit-config.yaml`:
```yaml
repos:
  - repo: https://github.com/psf/black
    rev: 24.1.0
    hooks:
      - id: black

  - repo: https://github.com/astral-sh/ruff-pre-commit
    rev: v0.1.14
    hooks:
      - id: ruff
        args: [--fix]

  - repo: https://github.com/PyCQA/bandit
    rev: 1.7.6
    hooks:
      - id: bandit
        args: ['-r', 'src/']
```

## Monitoring

### Regular Checks
- **Weekly**: Run `make security-check`
- **Monthly**: Review and update dependencies
- **Before deployment**: Run `make check` (lint + test + security)

### GitHub Security Features
1. Enable Dependabot alerts
2. Enable Dependabot security updates
3. Review Dependabot PRs promptly
4. Use GitHub Advanced Security (if available)

## License Compliance
```bash
# Check dependency licenses
pip install pip-licenses
pip-licenses
```

Ensure all dependencies use compatible licenses (MIT, Apache 2.0, BSD).
