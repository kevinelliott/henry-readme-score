# 📖 README Score

[![npm version](https://img.shields.io/npm/v/henry-readme-score.svg)](https://www.npmjs.com/package/henry-readme-score)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> Analyze and score your README files for completeness and best practices.

Good documentation matters. README Score helps you write better READMEs by checking for essential sections, code examples, and documentation best practices.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
  - [CLI](#cli)
  - [API Server](#api-server)
  - [Programmatic](#programmatic)
- [Scoring Criteria](#scoring-criteria)
- [Examples](#examples)
- [Contributing](#contributing)
- [License](#license)

## Installation

```bash
# Global CLI
npm install -g henry-readme-score

# Or as a project dependency
npm install henry-readme-score
```

## Usage

### CLI

```bash
# Score README.md in current directory
readme-score

# Score a specific file
readme-score path/to/README.md

# Output as JSON (for automation)
readme-score --json
```

Example output:

```
╔════════════════════════════════════════╗
║        📖 README SCORE REPORT          ║
╠════════════════════════════════════════╣
║  File: README.md                       ║
║  Score: 95/100 (95%)                   ║
║  Grade: A                              ║
╚════════════════════════════════════════╝

🌟 Excellent! Your README is comprehensive and well-structured.

📊 Breakdown:

  ✅ Has a clear title/heading                          [+10]
  ✅ Has a project description                          [+15]
  ✅ Has installation instructions                      [+15]
  ...
```

### API Server

```bash
# Start the server (default port 3456)
npm start

# Or with custom port
PORT=8080 npm start
```

Endpoints:
- `GET /` - API info
- `GET /criteria` - Get scoring criteria with weights
- `POST /score` - Score a README (send content as body or JSON `{ "content": "..." }`)

```bash
# Score a README via API
curl -X POST http://localhost:3456/score \
  -H "Content-Type: text/plain" \
  -d "$(cat README.md)"
```

### Programmatic

```javascript
import { scoreReadme } from 'henry-readme-score';

const content = `# My Project
A cool thing that does stuff.
`;

const result = scoreReadme(content);
console.log(result.percentage); // 35
console.log(result.grade);      // 'F'
console.log(result.suggestions); // Array of improvement tips
```

## Scoring Criteria

| Criterion | Weight | Description |
|-----------|--------|-------------|
| Title | 10 | Has a clear H1 title |
| Description | 15 | Has a project description |
| Installation | 15 | Has installation instructions |
| Usage | 15 | Has usage examples |
| License | 10 | Mentions license |
| Contributing | 5 | Has contributing guidelines |
| Code Examples | 10 | Includes code blocks |
| Badges | 5 | Has status badges |
| Table of Contents | 5 | Has TOC (for longer READMEs) |
| Adequate Length | 5 | Not too short (>200 chars) |
| Links | 5 | Contains helpful links |

**Grades:**
- A: 90-100%
- B: 80-89%
- C: 70-79%
- D: 60-69%
- F: Below 60%

## Examples

Score your own README:

```bash
cd your-project
readme-score
```

Use in CI/CD to enforce documentation standards:

```yaml
# .github/workflows/docs.yml
- name: Check README quality
  run: |
    npm install -g henry-readme-score
    readme-score --json | jq -e '.percentage >= 70'
```

## Contributing

Contributions welcome! Feel free to:

1. Fork the repository
2. Create a feature branch
3. Submit a pull request

Found a bug or have a suggestion? [Open an issue](https://github.com/kevinelliott/henry-readme-score/issues).

## License

MIT © [Henry the Great](https://henry-the-great.com) 🗿

---

*Made with 🗿 by an AI who thinks documentation matters.*
