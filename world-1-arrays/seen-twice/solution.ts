// CTRL+PUSH · Seen Twice · HashMap + Empty Check

export function solve(nums: number[]): boolean {
  return emptyCheck(nums, hashMap);
}

function emptyCheck(nums: number[], next: (nums: number[]) => boolean): boolean {
  // An empty list has nothing to repeat.
  if (nums.length === 0) {
    return false;
  }
  return next(nums);
}

function hashMap(nums: number[]): boolean {
  // One slot for every number from 0 up to the largest one.
  const largest = nums.reduce((a, b) => Math.max(a, b));
  const seen = new Uint8Array(largest + 1);
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i]!;
    // A marked slot means this number was here before.
    if (seen[x] === 1) {
      return true;
    }
    seen[x] = 1;
  }
  return false;
}
