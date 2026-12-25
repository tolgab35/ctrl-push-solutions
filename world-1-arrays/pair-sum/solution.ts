// CTRL+PUSH · Pair Sum · HashMap + Empty Check + Duplicates

export function solve(nums: number[], target: number): [number, number] | null {
  return emptyCheck(nums, target, (nums, target) => duplicates(nums, target, hashMap));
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

function duplicates(
  nums: number[],
  target: number,
  next: (nums: number[], target: number) => [number, number] | null,
): [number, number] | null {
  // Two equal numbers add up to the target only if each one is half of it.
  const half = target / 2;
  let first = -1;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== half) {
      continue;
    }
    if (first !== -1) {
      return [half, half];
    }
    first = i;
  }
  return next(nums, target);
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
