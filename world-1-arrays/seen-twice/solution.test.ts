// CTRL+PUSH · Seen Twice · run with: node --test

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { solve } from './solution.ts';

test('[1, 19, 1, 3]', () => {
  assertSolves([1, 19, 1, 3]);
});

test('[27, 9, 29, 10]', () => {
  assertSolves([27, 9, 29, 10]);
});

test('[-10, 21, 14, -10, 26]', () => {
  assertSolves([-10, 21, 14, -10, 26]);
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
