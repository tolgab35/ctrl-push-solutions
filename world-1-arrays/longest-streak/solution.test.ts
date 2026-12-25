// CTRL+PUSH · Longest Streak · run with: node --test

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { solve } from './solution.ts';

test('[15, 14, 22, 13, 12]', () => {
  assertSolves([15, 14, 22, 13, 12]);
});

test('[5, 10, 8, 9, 11]', () => {
  assertSolves([5, 10, 8, 9, 11]);
});

test('[6, 5, 4, 7, 5]', () => {
  assertSolves([6, 5, 4, 7, 5]);
});

/** More than one answer can be right, so this checks the answer instead of comparing it. */
function assertSolves(...args: Parameters<typeof solve>): void {
  // Solve a copy: the code may change its list, and the check needs the original.
  const output = solve(...structuredClone(args));
  assert.ok(isCorrect(...args, output), `wrong answer: ${JSON.stringify(output)}`);
}

/** True if `output` is the length of the longest streak. */
function isCorrect(nums: number[], output: number): boolean {
  const all = new Set(nums);
  // Count up from every number that starts a streak.
  let longest = 0;
  for (const first of all) {
    if (all.has(first - 1)) {
      continue;
    }
    let length = 1;
    while (all.has(first + length)) {
      length++;
    }
    longest = Math.max(longest, length);
  }
  return output === longest;
}
