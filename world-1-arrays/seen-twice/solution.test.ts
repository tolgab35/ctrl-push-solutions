// CTRL+PUSH · Seen Twice · run with: node --test

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { solve } from './solution.ts';

test('[29, 11, 20, 25, 18]', () => {
  assertSolves([29, 11, 20, 25, 18]);
});

test('empty list', () => {
  assertSolves([]);
});

test('[29, 28, -26, -26, 12]', () => {
  assertSolves([29, 28, -26, -26, 12]);
});

test('big list', () => {
  assertSolves(...bigInput(2000, 5627));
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

/** Builds a long list in which only one number appears twice. `size` must stay below 9,973. */
function bigInput(size: number, seed: number): [nums: number[]] {
  // 9,973 is prime, so every number is different.
  const nums: number[] = [];
  for (let i = 1; i <= size; i++) {
    nums.push((i * seed) % 9_973);
  }

  // Hide the repeated number in the last quarter of the list.
  const eighth = Math.floor(size / 8);
  const offset = seed % eighth;
  const first = size - 2 * eighth + offset;
  nums.copyWithin(first + eighth, first, first + 1);
  return [nums];
}
