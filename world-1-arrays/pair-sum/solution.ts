// CTRL+PUSH · Pair Sum · Double Loop + Empty Check

export function solve(nums: number[], target: number): [number, number] | null {
  return emptyCheck(nums, target, doubleLoop);
}

function emptyCheck(
  nums: number[],
  target: number,
  next: (nums: number[], target: number) => [number, number] | null,
): [number, number] | null {
  // An empty list has no pair to find.
  if (nums.length === 0) {
    return null;
  }
  return next(nums, target);
}

function doubleLoop(nums: number[], target: number): [number, number] | null {
  // Try every pair until one adds up.
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      const a = nums[i]!;
      const b = nums[j]!;
      if (a + b === target) {
        return [a, b];
      }
    }
  }
  throw new Error('No pair adds up to the target');
}
