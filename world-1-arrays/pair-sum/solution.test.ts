// CTRL+PUSH · Pair Sum · run with: node --test

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { solve } from './solution.ts';

test('[1, 26, 2, 12, 6]', () => {
  assertSolves([1, 26, 2, 12, 6], 14);
});

test('[29, 28, 18, 10, 4]', () => {
  assertSolves([29, 28, 18, 10, 4], 14);
});

test('[7, 7, 5, 15]', () => {
  assertSolves([7, 7, 5, 15], 14);
});

/** More than one answer can be right, so this checks the answer instead of comparing it. */
function assertSolves(...args: Parameters<typeof solve>): void {
  // Solve a copy: the code may change its list, and the check needs the original.
  const output = solve(...structuredClone(args));
  assert.ok(isCorrect(...args, output), `wrong answer: ${JSON.stringify(output)}`);
}

/** True if `output` is a right answer. A list can hold several pairs, and any of them counts. */
function isCorrect(
  nums: number[],
  target: number,
  output: [number, number] | null,
): boolean {
  if (output === null) {
    return !nums.some((a, i) => nums.includes(target - a, i + 1));
  }
  const [a, b] = output;
  const first = nums.indexOf(a);
  // Two equal numbers must come from two different places in the list.
  const second = nums.indexOf(b, a === b ? first + 1 : 0);
  return a + b === target && first !== -1 && second !== -1;
}
