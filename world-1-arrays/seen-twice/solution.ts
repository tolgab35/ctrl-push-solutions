// CTRL+PUSH · Seen Twice · Double Loop

export function solve(nums: number[]): boolean {
  return doubleLoop(nums);
}

function doubleLoop(nums: number[]): boolean {
  // Compare every number with all the numbers after it.
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) {
        return true;
      }
    }
  }
  return false;
}
