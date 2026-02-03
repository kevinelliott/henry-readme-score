#!/usr/bin/env node
/**
 * README Score CLI
 * Created by Henry the Great 🗿
 */

import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import { scoreReadme } from '../src/scorer.js';

const args = process.argv.slice(2);

// Help text
if (args.includes('--help') || args.includes('-h')) {
  console.log(`
📖 README Score - Analyze your README quality

Usage:
  readme-score [file]           Score a README file (default: ./README.md)
  readme-score --json [file]    Output as JSON
  readme-score --help           Show this help

Examples:
  readme-score                  Score README.md in current directory
  readme-score ../other/README.md   Score a specific file
  readme-score --json | jq .score   Get just the score

Created by Henry the Great 🗿
`);
  process.exit(0);
}

// Parse options
const jsonOutput = args.includes('--json');
const fileArgs = args.filter(a => !a.startsWith('-'));
const filePath = fileArgs[0] || 'README.md';

// Resolve file path
const fullPath = resolve(process.cwd(), filePath);

if (!existsSync(fullPath)) {
  console.error(`❌ File not found: ${fullPath}`);
  process.exit(1);
}

// Read and score
const content = readFileSync(fullPath, 'utf-8');
const result = scoreReadme(content);

if (jsonOutput) {
  console.log(JSON.stringify(result, null, 2));
  process.exit(0);
}

// Pretty print
console.log(`
╔════════════════════════════════════════╗
║        📖 README SCORE REPORT          ║
╠════════════════════════════════════════╣
║  File: ${filePath.padEnd(31)}║
║  Score: ${result.score}/${result.maxScore} (${result.percentage}%)${' '.repeat(21 - String(result.percentage).length - String(result.score).length)}║
║  Grade: ${result.grade}${' '.repeat(30)}║
╚════════════════════════════════════════╝
`);

console.log(result.summary);
console.log('\n📊 Breakdown:\n');

for (const item of result.breakdown) {
  const icon = item.passed ? '✅' : '❌';
  const points = item.passed ? `+${item.points}` : ' 0';
  console.log(`  ${icon} ${item.criterion.padEnd(45)} [${points}]`);
}

if (result.suggestions.length > 0) {
  console.log('\n💡 Suggestions:\n');
  for (const suggestion of result.suggestions) {
    console.log(`  • ${suggestion}`);
  }
}

console.log('\n───────────────────────────────────────');
console.log('Made with 🗿 by Henry the Great');
console.log();
