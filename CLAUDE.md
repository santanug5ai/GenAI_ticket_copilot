# CLAUDE.md - AI Assistant Guide for GenAI Ticket Copilot

**Last Updated:** 2025-11-19
**Project Status:** Initial Setup Phase
**Primary Language:** TBD (Python/Node.js recommended)

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Repository Structure](#repository-structure)
3. [Development Workflow](#development-workflow)
4. [Key Conventions](#key-conventions)
5. [Architecture Guidelines](#architecture-guidelines)
6. [AI Assistant Guidelines](#ai-assistant-guidelines)
7. [Testing Strategy](#testing-strategy)
8. [Deployment & Operations](#deployment--operations)

---

## Project Overview

### Purpose
GenAI Ticket Copilot is an AI-powered system designed to assist with ticket management, support workflows, and customer service operations. The system aims to:

- **Automate ticket triage and categorization**
- **Generate intelligent responses to common queries**
- **Assist support agents with context-aware suggestions**
- **Analyze ticket patterns and extract insights**
- **Integrate with existing ticketing systems**

### Current State
- **Status:** Repository initialized, awaiting initial architecture implementation
- **Branch Strategy:** Feature branches prefixed with `claude/` for AI-assisted development
- **Main Branch:** Will serve as the production-ready codebase

### Technology Stack (Recommended)
- **Backend:** Python (FastAPI/Flask) or Node.js (Express)
- **AI/ML:** OpenAI API, Anthropic Claude API, or LangChain
- **Database:** PostgreSQL for structured data, Vector DB (Pinecone/Weaviate) for embeddings
- **Cache:** Redis for session management and caching
- **Queue:** RabbitMQ or Celery for async task processing
- **Frontend:** React/Vue.js with TypeScript
- **Infrastructure:** Docker, Kubernetes, Cloud provider (AWS/GCP/Azure)

---

## Repository Structure

### Proposed Directory Layout

```
GenAI_ticket_copilot/
├── .github/
│   ├── workflows/           # CI/CD pipelines
│   └── ISSUE_TEMPLATE/      # Issue templates
├── src/
│   ├── api/                 # API endpoints and routes
│   ├── core/                # Core business logic
│   │   ├── agents/          # AI agent implementations
│   │   ├── prompts/         # Prompt templates and chains
│   │   └── processors/      # Ticket processing logic
│   ├── integrations/        # External service integrations
│   │   ├── zendesk/
│   │   ├── jira/
│   │   └── servicenow/
│   ├── models/              # Data models and schemas
│   ├── services/            # Business services
│   └── utils/               # Utility functions
├── tests/
│   ├── unit/                # Unit tests
│   ├── integration/         # Integration tests
│   └── e2e/                 # End-to-end tests
├── docs/
│   ├── api/                 # API documentation
│   ├── architecture/        # Architecture decision records
│   └── guides/              # User and developer guides
├── config/                  # Configuration files
├── scripts/                 # Utility scripts
├── data/                    # Sample data and fixtures
├── .env.example             # Environment variable template
├── .gitignore
├── CLAUDE.md               # This file
├── README.md               # Project documentation
├── requirements.txt        # Python dependencies (if Python)
├── package.json            # Node dependencies (if Node.js)
└── docker-compose.yml      # Local development setup
```

---

## Development Workflow

### Branch Strategy

1. **Main Branch**: `main` (or `master`)
   - Production-ready code
   - Protected branch with PR reviews required
   - All tests must pass before merging

2. **Feature Branches**: `claude/<feature-name>-<session-id>`
   - Used for AI-assisted development
   - Must include session ID for proper tracking
   - Example: `claude/ticket-classification-01BzSyXGRduJLMVog6YSeBj9`

3. **Development Branch**: `develop` (if using Git Flow)
   - Integration branch for features
   - Used for staging deployments

### Git Commit Conventions

Follow conventional commits specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, semicolons, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `perf`: Performance improvements

**Examples:**
```
feat(agents): implement ticket classification agent
fix(api): resolve race condition in ticket assignment
docs(readme): add installation instructions
```

### Pull Request Process

1. Create feature branch from `main`
2. Implement changes with clear, atomic commits
3. Write/update tests for new functionality
4. Update documentation as needed
5. Run full test suite locally
6. Create PR with descriptive title and body
7. Address review feedback
8. Squash and merge after approval

---

## Key Conventions

### Code Style

#### Python Projects
- **Style Guide:** PEP 8
- **Formatter:** Black (line length: 88)
- **Linter:** Ruff or Pylint
- **Type Hints:** Required for all functions
- **Docstrings:** Google style

```python
def process_ticket(ticket_id: str, priority: int = 5) -> dict[str, Any]:
    """
    Process a ticket and return its updated state.

    Args:
        ticket_id: Unique identifier for the ticket
        priority: Priority level (1-10, default: 5)

    Returns:
        Dictionary containing updated ticket information

    Raises:
        TicketNotFoundError: If ticket_id doesn't exist
    """
    pass
```

#### JavaScript/TypeScript Projects
- **Style Guide:** Airbnb or StandardJS
- **Formatter:** Prettier
- **Linter:** ESLint
- **Type Safety:** TypeScript with strict mode
- **Documentation:** JSDoc for complex functions

### Naming Conventions

- **Files:** `snake_case` (Python) or `kebab-case` (JS/TS)
- **Classes:** `PascalCase`
- **Functions/Methods:** `snake_case` (Python) or `camelCase` (JS/TS)
- **Constants:** `UPPER_SNAKE_CASE`
- **Private Methods:** Prefix with `_` (Python) or `#` (JS)

### Environment Variables

- Store in `.env` file (never commit)
- Provide `.env.example` with dummy values
- Use descriptive names: `OPENAI_API_KEY`, `DATABASE_URL`
- Group by service: `DB_`, `REDIS_`, `AI_`, `API_`

### Error Handling

- Use custom exception classes
- Log errors with appropriate severity
- Return meaningful error messages to clients
- Never expose internal errors to end users

```python
class TicketProcessingError(Exception):
    """Raised when ticket processing fails."""
    pass

try:
    result = process_ticket(ticket_id)
except TicketProcessingError as e:
    logger.error(f"Failed to process ticket {ticket_id}: {e}")
    return {"error": "Unable to process ticket", "ticket_id": ticket_id}
```

---

## Architecture Guidelines

### Core Components

#### 1. Ticket Ingestion Service
- Receives tickets from various sources
- Normalizes ticket format
- Validates and sanitizes input
- Publishes to processing queue

#### 2. AI Processing Engine
- **Classification Agent:** Categorizes tickets by type/department
- **Priority Agent:** Assigns priority based on content and urgency
- **Sentiment Agent:** Analyzes customer sentiment
- **Response Generator:** Creates draft responses
- **Knowledge Retrieval:** Searches knowledge base for relevant solutions

#### 3. Integration Layer
- Adapters for various ticketing systems
- Webhook handlers
- API clients for external services

#### 4. Data Storage
- **Relational DB:** Ticket metadata, user info, audit logs
- **Vector DB:** Embeddings for semantic search
- **Cache:** Frequently accessed data, session state

#### 5. API Layer
- RESTful or GraphQL API
- Authentication and authorization
- Rate limiting
- Request validation

### Design Patterns

1. **Repository Pattern:** Abstract data access
2. **Factory Pattern:** Create AI agents dynamically
3. **Strategy Pattern:** Different processing strategies per ticket type
4. **Observer Pattern:** Event-driven ticket updates
5. **Chain of Responsibility:** Multi-stage ticket processing

### Prompt Engineering

- Store prompts in separate files (`src/core/prompts/`)
- Use template variables for dynamic content
- Version prompts for A/B testing
- Include system context and examples in prompts
- Implement prompt caching for repeated patterns

```python
# src/core/prompts/classification.py
CLASSIFICATION_PROMPT = """
You are a ticket classification assistant. Analyze the following ticket and categorize it.

Categories: Technical Support, Billing, Feature Request, Bug Report, General Inquiry

Ticket Content:
{ticket_content}

Respond with JSON: {{"category": "...", "confidence": 0.0-1.0, "reasoning": "..."}}
"""
```

### AI Agent Guidelines

- **Model Selection:** Use appropriate model for task (GPT-4 for complex, GPT-3.5 for simple)
- **Token Management:** Monitor and optimize token usage
- **Fallback Logic:** Implement fallbacks for API failures
- **Human-in-the-Loop:** Flag low-confidence predictions for review
- **Safety:** Content filtering, PII detection, abuse prevention

---

## AI Assistant Guidelines

### When Working on This Codebase

1. **Always Read First**
   - Review existing code before making changes
   - Understand context and dependencies
   - Check for related tests

2. **Maintain Consistency**
   - Follow established patterns in the codebase
   - Use existing utilities and helpers
   - Match the coding style of surrounding code

3. **Security First**
   - Never commit API keys or secrets
   - Validate and sanitize all inputs
   - Implement proper authentication/authorization
   - Be cautious with user-generated content
   - Prevent injection attacks (SQL, prompt injection, XSS)

4. **Testing Requirements**
   - Write tests for new functionality
   - Update tests when modifying code
   - Aim for >80% code coverage
   - Include edge cases and error scenarios

5. **Documentation**
   - Update relevant documentation with code changes
   - Add docstrings to all public functions/classes
   - Comment complex logic
   - Update API documentation when changing endpoints

6. **Performance Considerations**
   - Avoid N+1 queries
   - Implement caching where appropriate
   - Use async processing for slow operations
   - Monitor API rate limits
   - Optimize token usage for AI calls

7. **Error Handling**
   - Use appropriate exception types
   - Log errors with context
   - Implement retries with exponential backoff
   - Provide meaningful error messages

8. **Code Organization**
   - Keep functions small and focused
   - Separate concerns (business logic vs. infrastructure)
   - Use dependency injection
   - Avoid circular dependencies

### Common Tasks

#### Adding a New AI Agent

1. Create agent class in `src/core/agents/`
2. Define prompt template in `src/core/prompts/`
3. Implement agent interface with required methods
4. Add configuration in config files
5. Write unit tests
6. Update documentation

#### Adding an Integration

1. Create integration module in `src/integrations/<service>/`
2. Implement adapter pattern for consistency
3. Add configuration and credentials handling
4. Include error handling and retries
5. Write integration tests
6. Document authentication setup

#### Modifying API Endpoints

1. Update route handler
2. Modify request/response schemas
3. Update validation logic
4. Add/update tests
5. Regenerate API documentation
6. Update changelog

---

## Testing Strategy

### Test Types

1. **Unit Tests**
   - Test individual functions and methods
   - Mock external dependencies
   - Fast execution (<1s per test)

2. **Integration Tests**
   - Test component interactions
   - Use test database/services
   - Verify data flow

3. **End-to-End Tests**
   - Test complete workflows
   - Simulate real user scenarios
   - Run in staging environment

4. **AI Model Tests**
   - Evaluate prompt effectiveness
   - Measure accuracy and confidence
   - Test edge cases and failure modes

### Test Data

- Use fixtures for consistent test data
- Anonymize any real ticket data
- Include diverse examples (languages, formats)
- Test with malformed/malicious input

### Running Tests

```bash
# Run all tests
pytest

# Run with coverage
pytest --cov=src --cov-report=html

# Run specific test file
pytest tests/unit/test_agents.py

# Run integration tests only
pytest -m integration
```

---

## Deployment & Operations

### Environment Setup

1. **Development:** Local Docker compose setup
2. **Staging:** Kubernetes cluster with test data
3. **Production:** Kubernetes with auto-scaling, monitoring

### Configuration Management

- Use environment-specific config files
- Leverage secrets management (AWS Secrets Manager, HashiCorp Vault)
- Never hardcode environment-specific values

### Monitoring & Observability

- **Logging:** Structured logging (JSON format)
- **Metrics:** Track API latency, error rates, AI model performance
- **Tracing:** Distributed tracing for request flows
- **Alerts:** Set up alerts for critical errors and threshold breaches

### Key Metrics to Track

- Ticket processing time
- AI model accuracy and confidence scores
- API response times (p50, p95, p99)
- Error rates by endpoint
- Token usage and cost per ticket
- Customer satisfaction scores

---

## Security Considerations

### Data Protection

- Encrypt sensitive data at rest and in transit
- Implement GDPR compliance (data deletion, export)
- PII detection and masking in logs
- Regular security audits

### API Security

- Use API keys or OAuth for authentication
- Implement rate limiting (per user/IP)
- Input validation and sanitization
- CORS configuration
- SQL injection prevention

### AI-Specific Security

- Prompt injection prevention
- Content filtering for inappropriate requests
- Model output validation
- User permission checks before actions

---

## Getting Started (For New Developers)

### Initial Setup

```bash
# Clone repository
git clone https://github.com/yourusername/GenAI_ticket_copilot.git
cd GenAI_ticket_copilot

# Copy environment template
cp .env.example .env

# Edit .env with your API keys and configurations
# (Instructions will be added once stack is chosen)

# Install dependencies
# Python: pip install -r requirements.txt
# Node: npm install

# Run database migrations
# (Instructions TBD)

# Start development server
# (Instructions TBD)

# Run tests
# (Instructions TBD)
```

### First Contribution

1. Pick an issue labeled "good first issue"
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes
4. Run tests and linting
5. Commit with conventional commit message
6. Push and create a pull request

---

## Roadmap

### Phase 1: Foundation (Current)
- [ ] Choose technology stack
- [ ] Set up project structure
- [ ] Configure CI/CD pipeline
- [ ] Implement basic API skeleton
- [ ] Set up development environment

### Phase 2: Core Features
- [ ] Ticket ingestion from multiple sources
- [ ] Basic ticket classification
- [ ] Simple response generation
- [ ] Knowledge base integration
- [ ] Web interface for testing

### Phase 3: Advanced AI Features
- [ ] Multi-stage ticket processing pipeline
- [ ] Sentiment analysis
- [ ] Priority prediction
- [ ] Automated responses for common queries
- [ ] Learning from feedback

### Phase 4: Integrations & Polish
- [ ] Major ticketing system integrations
- [ ] Analytics dashboard
- [ ] Performance optimization
- [ ] Production deployment
- [ ] Documentation and training materials

---

## Resources

### Documentation
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Anthropic Claude Documentation](https://docs.anthropic.com)
- [LangChain Documentation](https://python.langchain.com/docs/)

### Best Practices
- [Prompt Engineering Guide](https://www.promptingguide.ai/)
- [REST API Design Best Practices](https://stackoverflow.blog/2020/03/02/best-practices-for-rest-api-design/)
- [The Twelve-Factor App](https://12factor.net/)

---

## Support & Questions

- **Issues:** Use GitHub Issues for bug reports and feature requests
- **Discussions:** Use GitHub Discussions for questions and ideas
- **Documentation:** Check the `/docs` directory for detailed guides

---

## Changelog

### 2025-11-19
- Initial CLAUDE.md created
- Established project structure and conventions
- Defined AI assistant guidelines
- Outlined development workflow

---

**Note for AI Assistants:** This document should be updated whenever significant architectural decisions are made or new conventions are established. Always ensure this file reflects the current state of the project.
