# Contributing to Terraform AWS EKS Security

Thank you for your interest in contributing to the Terraform AWS EKS Security module! This document provides guidelines for contributing to this project.

## 🤝 How to Contribute

### Reporting Issues
- Use the GitHub issue tracker
- Provide detailed reproduction steps
- Include Terraform version and AWS region
- Check for existing issues before creating new ones

### Suggesting Enhancements
- Open a discussion or issue with the "enhancement" label
- Clearly describe the proposed feature
- Explain the use case and benefits
- Consider implementation complexity

### Submitting Code Changes
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes with proper tests
4. Commit with conventional commits: `git commit -m "feat: add amazing feature"`
5. Push to your fork: `git push origin feature/amazing-feature`
6. Open a Pull Request

## 📋 Development Guidelines

### Code Standards
- Follow existing code style and patterns
- Add comprehensive tests for new features
- Update documentation for API changes
- Ensure all tests pass before submitting

### Commit Message Format
Use [Conventional Commits](https://www.conventionalcommits.org/):
```
type(scope): description

feat: add new feature
fix: resolve bug
docs: update documentation
style: formatting changes
refactor: code restructuring
test: add or update tests
chore: maintenance tasks
```

### Pull Request Process
1. Ensure your PR addresses a single concern
2. Include tests that validate your changes
3. Update documentation as needed
4. Request review from maintainers
5. Address feedback promptly

## 🛠️ Development Setup

### Prerequisites
- Terraform >= 1.5
- AWS CLI configured
- kubectl >= 1.28
- Go >= 1.19 (for tests)

### Local Development
```bash
# Clone the repository
git clone https://github.com/vlamay/terraform-aws-eks-security.git
cd terraform-aws-eks-security

# Install dependencies
go mod download

# Run tests
make test

# Validate Terraform
make validate
```

## 📝 Documentation

### README Requirements
- Clear module description and purpose
- Installation and usage instructions
- Examples with different configurations
- API documentation (variables, outputs)
- Contributing guidelines
- License information

### Code Documentation
- Inline comments for complex logic
- Variable descriptions with examples
- Output descriptions with usage
- Architecture diagrams for complex systems

## 🔒 Security

### Security Issues
For security vulnerabilities, please:
1. **DO NOT** create public issues
2. Email me directly at: vla.maidaniuk@gmail.com
3. Include detailed reproduction steps
4. Allow reasonable time for response before disclosure

### Security Best Practices
- Never commit secrets or credentials
- Use environment variables for sensitive data
- Implement proper input validation
- Follow AWS security best practices
- Use least privilege access principles

## 📞 Support

### Getting Help
- Check existing issues and discussions
- Review project documentation
- Join our community discussions
- Contact me directly for urgent matters

### Community Guidelines
- Be respectful and inclusive
- Help others learn and grow
- Share knowledge and experiences
- Follow the code of conduct

## 🏆 Recognition

Contributors will be:
- Listed in the project's CONTRIBUTORS.md
- Mentioned in release notes for significant contributions
- Invited to join the project's maintainer team for consistent contributors

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

Thank you for contributing to open source! 🚀