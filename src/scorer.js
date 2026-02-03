/**
 * README Scorer - Analyzes README files for completeness and quality
 * Created by Henry the Great 🗿
 */

// Scoring criteria with weights
const CRITERIA = {
  hasTitle: { weight: 10, description: 'Has a clear title/heading' },
  hasDescription: { weight: 15, description: 'Has a project description' },
  hasInstallation: { weight: 15, description: 'Has installation instructions' },
  hasUsage: { weight: 15, description: 'Has usage examples' },
  hasLicense: { weight: 10, description: 'Mentions license' },
  hasContributing: { weight: 5, description: 'Has contributing guidelines' },
  hasCodeExamples: { weight: 10, description: 'Includes code examples/blocks' },
  hasBadges: { weight: 5, description: 'Has badges (build status, version, etc.)' },
  hasTableOfContents: { weight: 5, description: 'Has table of contents (for longer READMEs)' },
  adequateLength: { weight: 5, description: 'Has adequate length (not too short)' },
  hasLinks: { weight: 5, description: 'Contains helpful links' }
};

/**
 * Analyze a README and return a detailed score
 * @param {string} content - The README content
 * @returns {object} Score breakdown and feedback
 */
export function scoreReadme(content) {
  const lower = content.toLowerCase();
  const lines = content.split('\n');
  
  const checks = {
    hasTitle: checkTitle(content),
    hasDescription: checkDescription(content),
    hasInstallation: checkInstallation(lower),
    hasUsage: checkUsage(lower),
    hasLicense: checkLicense(lower),
    hasContributing: checkContributing(lower),
    hasCodeExamples: checkCodeExamples(content),
    hasBadges: checkBadges(content),
    hasTableOfContents: checkTableOfContents(lower),
    adequateLength: checkLength(content),
    hasLinks: checkLinks(content)
  };
  
  // Calculate score
  let totalScore = 0;
  let maxScore = 0;
  const breakdown = [];
  const suggestions = [];
  
  for (const [key, passed] of Object.entries(checks)) {
    const criterion = CRITERIA[key];
    maxScore += criterion.weight;
    
    if (passed) {
      totalScore += criterion.weight;
      breakdown.push({ criterion: criterion.description, passed: true, points: criterion.weight });
    } else {
      breakdown.push({ criterion: criterion.description, passed: false, points: 0 });
      suggestions.push(getSuggestion(key));
    }
  }
  
  const percentage = Math.round((totalScore / maxScore) * 100);
  const grade = getGrade(percentage);
  
  return {
    score: totalScore,
    maxScore,
    percentage,
    grade,
    breakdown,
    suggestions,
    summary: getSummary(percentage)
  };
}

function checkTitle(content) {
  // Check for H1 heading
  return /^#\s+.+/m.test(content) || /^.+\n=+$/m.test(content);
}

function checkDescription(content) {
  const lines = content.split('\n');
  // Look for substantial text after the title (at least 50 chars of prose)
  let foundTitle = false;
  let proseLength = 0;
  
  for (const line of lines) {
    if (!foundTitle && /^#\s+/.test(line)) {
      foundTitle = true;
      continue;
    }
    if (foundTitle && line.trim() && !line.startsWith('#') && !line.startsWith('```')) {
      proseLength += line.trim().length;
      if (proseLength > 50) return true;
    }
    // Stop at next major heading
    if (foundTitle && /^##\s+/.test(line)) break;
  }
  
  return proseLength > 50;
}

function checkInstallation(lower) {
  const keywords = ['install', 'npm install', 'yarn add', 'pip install', 'brew install', 'getting started', 'setup', 'installation'];
  return keywords.some(kw => lower.includes(kw));
}

function checkUsage(lower) {
  const keywords = ['usage', 'example', 'how to use', 'quick start', 'getting started', 'basic usage'];
  return keywords.some(kw => lower.includes(kw));
}

function checkLicense(lower) {
  return lower.includes('license') || lower.includes('mit') || lower.includes('apache') || lower.includes('gpl');
}

function checkContributing(lower) {
  return lower.includes('contribut') || lower.includes('pull request') || lower.includes('issues');
}

function checkCodeExamples(content) {
  // Check for code blocks
  return /```[\s\S]*?```/.test(content) || /`[^`]+`/.test(content);
}

function checkBadges(content) {
  // Check for badge images (shields.io, etc.)
  return /\[!\[.+\]\(.+\)\]/.test(content) || /img\.shields\.io/.test(content) || /badge/.test(content.toLowerCase());
}

function checkTableOfContents(lower) {
  return lower.includes('table of contents') || lower.includes('## contents') || /- \[.+\]\(#.+\)/.test(lower);
}

function checkLength(content) {
  // At least 200 characters for a minimal README
  return content.length > 200;
}

function checkLinks(content) {
  // Check for markdown links
  return /\[.+\]\(.+\)/.test(content) || /https?:\/\//.test(content);
}

function getGrade(percentage) {
  if (percentage >= 90) return 'A';
  if (percentage >= 80) return 'B';
  if (percentage >= 70) return 'C';
  if (percentage >= 60) return 'D';
  return 'F';
}

function getSuggestion(key) {
  const suggestions = {
    hasTitle: 'Add a clear title using # at the top of your README',
    hasDescription: 'Add a brief description explaining what your project does',
    hasInstallation: 'Add installation instructions so users know how to get started',
    hasUsage: 'Add usage examples showing how to use your project',
    hasLicense: 'Specify a license for your project',
    hasContributing: 'Add contributing guidelines to encourage community participation',
    hasCodeExamples: 'Add code examples using ``` code blocks to illustrate usage',
    hasBadges: 'Consider adding badges for build status, version, or test coverage',
    hasTableOfContents: 'For longer READMEs, add a table of contents for easy navigation',
    adequateLength: 'Your README is quite short - consider adding more details',
    hasLinks: 'Add relevant links (documentation, demos, related projects)'
  };
  return suggestions[key];
}

function getSummary(percentage) {
  if (percentage >= 90) return '🌟 Excellent! Your README is comprehensive and well-structured.';
  if (percentage >= 80) return '👍 Good job! Your README covers most essentials with minor improvements possible.';
  if (percentage >= 70) return '📝 Decent, but there\'s room for improvement. Check the suggestions below.';
  if (percentage >= 60) return '⚠️ Your README needs work. Several key sections are missing.';
  return '🚨 Your README needs significant improvement. Start with the basics!';
}

export { CRITERIA };
