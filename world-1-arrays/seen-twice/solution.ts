// CTRL+PUSH · Seen Twice · HashMap + Empty Check + Negatives

export function solve(nums: number[]): boolean {
  return emptyCheck(nums, (nums) => negatives(nums, hashMap));
}

function emptyCheck(nums: number[], next: (nums: number[]) => boolean): boolean {
  // An empty list has nothing to repeat.
  if (nums.length === 0) {
    return false;
  }
  return next(nums);
}

function negatives(nums: number[], next: (nums: number[]) => boolean): boolean {
  // Find the lowest number, if any is below zero.
  let lowest = 0;
  for (let i = 0; i < nums.length; i++) {
    lowest = Math.min(lowest, nums[i]!);
  }
  // Move the whole list up to zero or more. Equal numbers stay equal.
  const raised = nums.map((x) => x - lowest);
  return next(raised);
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
