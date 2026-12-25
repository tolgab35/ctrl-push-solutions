// CTRL+PUSH · Pair Sum · run with: node --test

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { solve } from './solution.ts';

test('[5, 24, 17, 7]', () => {
  assertSolves([5, 24, 17, 7], 24);
});

test('empty list', () => {
  assertSolves([], 24);
});

test('big list', () => {
  assertSolves(...bigInput(2000, 24, 23, 777159));
});

test('[18, 12, 12, 16]', () => {
  assertSolves([18, 12, 12, 16], 24);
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

/** Builds a long list in which only `first` and one other number add up to `target`. */
function bigInput(
  size: number,
  target: number,
  first: number,
  seed: number,
): [nums: number[], target: number] {
  // Half of the numbers are above the target and half are far below zero, so no two of them make a
  // pair. Sorting puts the hidden pair in the middle.
  const nums: number[] = [];
  for (let i = 1; i <= size; i++) {
    const x = (i * seed) % 999_983;
    nums.push(i % 2 === 0 ? -2_000_000 - x : target + x);
  }

  // Hide the pair in the last quarter of the list.
  const eighth = Math.floor(size / 8);
  const offset = seed % eighth;
  nums[size - 2 * eighth + offset] = first;
  nums[size - eighth + offset] = target - first;
  return [nums, target];
}
