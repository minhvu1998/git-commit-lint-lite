#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const CONVENTIONAL_REGEX = /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([a-z0-9\-_]+\))?: .{1,72}$/;

function validateCommitMessage(message) {
  const firstLine = message.split('\n')[0].trim();

  if (!firstLine) {
    console.error('❌ Error: Commit message cannot be empty.');
    process.exit(1);
  }

  if (firstLine.startsWith('Merge ')) {
    process.exit(0);
  }

  if (!CONVENTIONAL_REGEX.test(firstLine)) {
    console.error('\n❌ Invalid commit message format!');
    console.error(`   Received: "${firstLine}"`);
    console.error('\n   Expected format: <type>(<optional-scope>): <description>');
    console.error('   Allowed types: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert');
    console.error('   Example: feat(auth): add token refresh mechanism\n');
    process.exit(1);
  }

  console.log('✅ Commit message follows Conventional Commits standard.');
  process.exit(0);
}

const inputArg = process.argv[2];

if (!inputArg) {
  console.error('Usage: commit-lint-lite <commit-message-or-file-path>');
  process.exit(1);
}

if (fs.existsSync(inputArg)) {
  const fileContent = fs.readFileSync(path.resolve(inputArg), 'utf8');
  validateCommitMessage(fileContent);
} else {
  validateCommitMessage(inputArg);
}
