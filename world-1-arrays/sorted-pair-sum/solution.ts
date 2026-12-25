// CTRL+PUSH · Sorted Pair Sum · Double Loop

export function solve(nums: number[], target: number): [number, number] | null {
  return doubleLoop(nums, target);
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
