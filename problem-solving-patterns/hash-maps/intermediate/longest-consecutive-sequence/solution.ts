/**
 * LeetCode 128: Longest Consecutive Sequence
 * Difficulty: Medium
 * 
 * Given an unsorted array of integers nums, return the length of the 
 * longest consecutive elements sequence.
 * 
 * You must write an algorithm that runs in O(n) time.
 * 
 * Example 1:
 * Input: nums = [100,4,200,1,3,2]
 * Output: 4
 * Explanation: The longest consecutive elements sequence is [1, 2, 3, 4]. 
 *              Therefore its length is 4.
 * 
 * Example 2:
 * Input: nums = [0,3,7,2,5,8,4,6,0,1]
 * Output: 9
 * 
 * Example 3:
 * Input: nums = [1,0,1,2]
 * Output: 3
 * 
 * Constraints:
 * - 0 <= nums.length <= 10^5
 * - -10^9 <= nums[i] <= 10^9
 */

/**
 * Approach 1: Optimal HashSet Solution (Your Original) ⭐
 * 
 * This solution uses a HashSet for O(1) lookups:
 * 1. Store all numbers in a Set for O(1) lookup
 * 2. For each number, check if it's the start of a sequence (num-1 not in set)
 * 3. If it's a start, count consecutive numbers
 * 4. Track the maximum length found
 * 
 * Key Insight: Only start counting from numbers that begin a sequence.
 * This ensures each number is visited at most twice (once to check, once to count).
 * 
 * Time Complexity: O(n) - Each number is visited at most twice
 * Space Complexity: O(n) - HashSet stores all unique numbers
 * 
 * @param nums - Array of integers
 * @returns Length of longest consecutive sequence
 */
function longestConsecutive(nums: number[]): number {
  const hashMap = new Set(nums);
  let longest = 0;

  for (const num of hashMap) {
    // Only start counting if this is the beginning of a sequence
    if (!hashMap.has(num - 1)) {
      let length = 1;
      let nextNum = num + 1;

      // Count consecutive numbers
      while (hashMap.has(nextNum)) {
        length++;
        nextNum++;
      }

      longest = Math.max(longest, length);
    }
  }

  return longest;
}

/**
 * Approach 2: Sorting Solution
 * 
 * This solution sorts the array first:
 * 1. Sort the array
 * 2. Iterate and count consecutive sequences
 * 3. Handle duplicates by skipping
 * 
 * Time Complexity: O(n log n) - Due to sorting
 * Space Complexity: O(1) or O(n) - Depending on sort implementation
 * 
 * Note: This violates the O(n) time requirement but is a valid alternative.
 */
function longestConsecutiveSorting(nums: number[]): number {
  if (nums.length === 0) return 0;

  // Sort the array
  nums.sort((a, b) => a - b);

  let longest = 1;
  let currentLength = 1;

  for (let i = 1; i < nums.length; i++) {
    // Skip duplicates
    if (nums[i] === nums[i - 1]) {
      continue;
    }

    // Check if consecutive
    if (nums[i] === nums[i - 1] + 1) {
      currentLength++;
      longest = Math.max(longest, currentLength);
    } else {
      currentLength = 1;
    }
  }

  return longest;
}

/**
 * Approach 3: Union-Find (Disjoint Set)
 * 
 * This solution uses Union-Find data structure:
 * 1. Build a union-find structure
 * 2. For each number, union it with num+1 if exists
 * 3. Find the largest component size
 * 
 * Time Complexity: O(n * α(n)) ≈ O(n) where α is inverse Ackermann
 * Space Complexity: O(n)
 * 
 * Note: More complex, but useful for related problems.
 */
class UnionFind {
  parent: Map<number, number>;
  size: Map<number, number>;

  constructor(nums: number[]) {
    this.parent = new Map();
    this.size = new Map();

    for (const num of nums) {
      this.parent.set(num, num);
      this.size.set(num, 1);
    }
  }

  find(x: number): number {
    if (!this.parent.has(x)) return x;

    if (this.parent.get(x) !== x) {
      this.parent.set(x, this.find(this.parent.get(x)!));
    }

    return this.parent.get(x)!;
  }

  union(x: number, y: number): void {
    const rootX = this.find(x);
    const rootY = this.find(y);

    if (rootX === rootY) return;

    // Union by size
    const sizeX = this.size.get(rootX) || 1;
    const sizeY = this.size.get(rootY) || 1;

    if (sizeX < sizeY) {
      this.parent.set(rootX, rootY);
      this.size.set(rootY, sizeX + sizeY);
    } else {
      this.parent.set(rootY, rootX);
      this.size.set(rootX, sizeX + sizeY);
    }
  }

  getMaxSize(): number {
    let maxSize = 0;
    for (const size of this.size.values()) {
      maxSize = Math.max(maxSize, size);
    }
    return maxSize;
  }
}

function longestConsecutiveUnionFind(nums: number[]): number {
  if (nums.length === 0) return 0;

  const uf = new UnionFind(nums);
  const numSet = new Set(nums);

  for (const num of numSet) {
    if (numSet.has(num + 1)) {
      uf.union(num, num + 1);
    }
  }

  return uf.getMaxSize();
}

/**
 * Approach 4: HashMap with Range Tracking
 * 
 * This solution tracks the boundaries of sequences:
 * 1. For each number, check if it extends existing sequences
 * 2. Update the boundaries of merged sequences
 * 3. Track the maximum length
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
function longestConsecutiveRangeTracking(nums: number[]): number {
  if (nums.length === 0) return 0;

  const map = new Map<number, number>(); // num -> length of sequence ending/starting at num
  let maxLength = 0;

  for (const num of nums) {
    if (map.has(num)) continue; // Skip duplicates

    // Get lengths of adjacent sequences
    const left = map.get(num - 1) || 0;
    const right = map.get(num + 1) || 0;

    // Calculate new sequence length
    const length = left + right + 1;
    maxLength = Math.max(maxLength, length);

    // Update the boundaries of the new sequence
    map.set(num, length);
    map.set(num - left, length);
    map.set(num + right, length);
  }

  return maxLength;
}

// ============================================================================
// EXAMPLES AND TEST CASES
// ============================================================================

console.log('=== Longest Consecutive Sequence - Examples ===\n');

// Example 1
const test1 = [100, 4, 200, 1, 3, 2];
console.log('Example 1:');
console.log('Input:', test1);
console.log('Output:', longestConsecutive(test1)); // 4
console.log('Explanation: [1, 2, 3, 4]\n');

// Example 2
const test2 = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1];
console.log('Example 2:');
console.log('Input:', test2);
console.log('Output:', longestConsecutive(test2)); // 9
console.log('Explanation: [0, 1, 2, 3, 4, 5, 6, 7, 8]\n');

// Example 3
const test3 = [1, 0, 1, 2];
console.log('Example 3:');
console.log('Input:', test3);
console.log('Output:', longestConsecutive(test3)); // 3
console.log('Explanation: [0, 1, 2]\n');

// Example 4: Empty array
console.log('Example 4 - Empty array:');
console.log('Input:', []);
console.log('Output:', longestConsecutive([])); // 0

// Example 5: Single element
console.log('\nExample 5 - Single element:');
console.log('Input:', [1]);
console.log('Output:', longestConsecutive([1])); // 1

// Example 6: No consecutive
console.log('\nExample 6 - No consecutive:');
console.log('Input:', [1, 3, 5, 7]);
console.log('Output:', longestConsecutive([1, 3, 5, 7])); // 1

// Example 7: All consecutive
console.log('\nExample 7 - All consecutive:');
console.log('Input:', [1, 2, 3, 4, 5]);
console.log('Output:', longestConsecutive([1, 2, 3, 4, 5])); // 5

// Example 8: Negative numbers
console.log('\nExample 8 - Negative numbers:');
console.log('Input:', [-1, -2, 0, 1, 2]);
console.log('Output:', longestConsecutive([-1, -2, 0, 1, 2])); // 5

// Compare all approaches
console.log('\n=== Comparing All Approaches ===\n');

const testInput = [100, 4, 200, 1, 3, 2];
console.log('Input:', testInput);
console.log('HashSet (Optimal):', longestConsecutive(testInput));
console.log('Sorting:', longestConsecutiveSorting([...testInput]));
console.log('Union-Find:', longestConsecutiveUnionFind(testInput));
console.log('Range Tracking:', longestConsecutiveRangeTracking(testInput));

// Performance comparison
console.log('\n=== Performance Comparison ===\n');

function benchmark(name: string, fn: Function, input: number[]) {
  const iterations = 1000;
  const start = performance.now();

  for (let i = 0; i < iterations; i++) {
    fn([...input]); // Copy array for sorting approach
  }

  const end = performance.now();
  const avg = (end - start) / iterations;
  console.log(`${name.padEnd(25)} ${avg.toFixed(6)}ms per operation`);
}

const benchmarkInput = Array.from({ length: 1000 }, () =>
  Math.floor(Math.random() * 2000)
);

console.log('Array size: 1000 elements');
benchmark('HashSet (Optimal)', longestConsecutive, benchmarkInput);
benchmark('Sorting', longestConsecutiveSorting, benchmarkInput);
benchmark('Union-Find', longestConsecutiveUnionFind, benchmarkInput);
benchmark('Range Tracking', longestConsecutiveRangeTracking, benchmarkInput);

// Export
export default longestConsecutive;
export {
  longestConsecutiveSorting,
  longestConsecutiveUnionFind,
  longestConsecutiveRangeTracking,
};
