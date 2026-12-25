// CTRL+PUSH · Seen Twice · run with: node --test

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { solve } from './solution.ts';

test('[3, 18, 2, 2]', () => {
  assertSolves([3, 18, 2, 2]);
});

test('[23, 6, 12, 1]', () => {
  assertSolves([23, 6, 12, 1]);
});

test('empty list', () => {
  assertSolves([]);
});

/** More than one answer can be right, so this checks the answer instead of comparing it. */
function assertSolves(...args: Parameters<typeof solve>): void {
  // Solve a copy: the code may change its list, and the check needs the original.
  const output = solve(...structuredClone(args));
  assert.ok(isCorrect(...args, output), `wrong answer: ${JSON.stringify(output)}`);
}

/** True if `output` is the right answer. A set keeps each number once. */
function isCorrect(nums: number[], output: boolean): boolean {
  const hasRepeat = new Set(nums).size < nums.length;
  return output === hasRepeat;
}
