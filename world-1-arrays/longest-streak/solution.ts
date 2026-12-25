// CTRL+PUSH · Longest Streak · Double Loop + Duplicates

export function solve(nums: number[]): number {
  return duplicates(nums, doubleLoop);
}

function duplicates(nums: number[], next: (nums: number[]) => number): number {
  // Keep only the first of equal numbers. A repeat never makes a streak longer.
  const seen = new Set<number>();
  for (let i = 0; i < nums.length; i++) {
    seen.add(nums[i]!);
  }
  const unique = [...seen];
  return next(unique);
}

function doubleLoop(nums: number[]): number {
  // The first and the last number of the longest streak so far.
  let best: [number, number] = [0, -1];
  for (let i = 0; i < nums.length; i++) {
    const first = nums[i]!;
    // Mark how far above `first` every other number is.
    const isThere = [true];
    for (let j = 0; j < nums.length; j++) {
      if (j === i) {
        continue;
      }
      const distance = nums[j]! - first;
      if (distance > 0 && distance < nums.length) {
        isThere[distance] = true;
      }
    }

    // Count up until a number is missing.
    let length = 1;
    while (isThere[length]) {
      length++;
    }
    if (length > best[1] - best[0] + 1) {
      best = [first, first + length - 1];
    }
  }
  return best[1] - best[0] + 1;
}
