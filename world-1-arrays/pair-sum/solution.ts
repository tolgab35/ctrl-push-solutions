// CTRL+PUSH · Pair Sum · HashMap

export function solve(nums: number[], target: number): [number, number] | null {
  return hashMap(nums, target);
}

function hashMap(nums: number[], target: number): [number, number] | null {
  // Remember every number in the list.
  const seen = new Set<number>();
  for (const x of nums) {
    seen.add(x);
  }

  // For each number, look up the one that completes the pair.
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i]!;
    const other = target - x;
    // A number cannot be paired with itself.
    if (other !== x && seen.has(other)) {
      return [x, other];
    }
  }
  throw new Error('No pair adds up to the target');
}
