/**
 * LeetCode 283: Move Zeroes
 * Difficulty: Easy
 * 
 * Given an integer array nums, move all 0's to the end of it while 
 * maintaining the relative order of the non-zero elements.
 * 
 * Note: You must do this in-place without making a copy of the array.
 * 
 * Example 1:
 * Input: nums = [0,1,0,3,12]
 * Output: [1,3,12,0,0]
 * 
 * Example 2:
 * Input: nums = [0]
 * Output: [0]
 * 
 * Constraints:
 * - 1 <= nums.length <= 10^4
 * - -2^31 <= nums[i] <= 2^31 - 1
 */

/**
 * Approach: Two-Pass Solution
 * 
 * This solution uses two passes:
 * 1. First pass: Move all non-zero elements to the front
 * 2. Second pass: Fill remaining positions with zeros
 * 
 * Time Complexity: O(n) where n is the length of the array
 * Space Complexity: O(1) - in-place modification
 * 
 * @param nums - Array to modify in-place
 */
function moveZeroes(nums: number[]): void {
  // Index to track where to place the next non-zero element
  let index = 0;

  // First pass: Move all non-zero elements to the front
  for (const num of nums) {
    if (num !== 0) {
      nums[index++] = num;
    }
  }

  // Second pass: Fill remaining positions with zeros
  while (index < nums.length) {
    nums[index++] = 0;
  }
}

/**
 * Alternative Approach: Optimal Two-Pointer Swap
 * 
 * This solution uses a single pass with swapping:
 * - Maintain a pointer for the next position of non-zero element
 * - Swap non-zero elements with the position pointer
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * 
 * This approach minimizes write operations compared to the two-pass solution.
 */
function moveZeroesOptimal(nums: number[]): void {
  let left = 0; // Pointer for next non-zero position

  // Single pass: Swap non-zero elements to the front
  for (let right = 0; right < nums.length; right++) {
    if (nums[right] !== 0) {
      // Swap only if pointers are different (optimization)
      if (left !== right) {
        [nums[left], nums[right]] = [nums[right], nums[left]];
      }
      left++;
    }
  }
}

/**
 * Alternative Approach: Snowball Solution
 * 
 * Think of zeros as a "snowball" that grows as it rolls.
 * When we encounter a non-zero, we swap it with the position
 * at the start of the snowball.
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
function moveZeroesSnowball(nums: number[]): void {
  let snowballSize = 0; // Size of the zero "snowball"

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 0) {
      snowballSize++;
    } else if (snowballSize > 0) {
      // Swap current element with the start of the snowball
      const temp = nums[i];
      nums[i] = 0;
      nums[i - snowballSize] = temp;
    }
  }
}

// ============================================================================
// EXAMPLES AND TEST CASES
// ============================================================================

console.log('=== Move Zeroes - Test Cases ===\n');

// Test Case 1: Multiple zeros interspersed
const test1 = [0, 1, 0, 3, 12];
console.log('Test 1 - Input:', JSON.stringify(test1));
moveZeroes(test1);
console.log('Test 1 - Output:', JSON.stringify(test1)); // [1, 3, 12, 0, 0]

// Test Case 2: Single zero
const test2 = [0];
console.log('\nTest 2 - Input:', JSON.stringify(test2));
moveZeroes(test2);
console.log('Test 2 - Output:', JSON.stringify(test2)); // [0]

// Test Case 3: No zeros
const test3 = [1, 2, 3, 4, 5];
console.log('\nTest 3 - Input:', JSON.stringify(test3));
moveZeroes(test3);
console.log('Test 3 - Output:', JSON.stringify(test3)); // [1, 2, 3, 4, 5]

// Test Case 4: All zeros
const test4 = [0, 0, 0, 0];
console.log('\nTest 4 - Input:', JSON.stringify(test4));
moveZeroes(test4);
console.log('Test 4 - Output:', JSON.stringify(test4)); // [0, 0, 0, 0]

// Test Case 5: Zeros at the end already
const test5 = [1, 2, 3, 0, 0];
console.log('\nTest 5 - Input:', JSON.stringify(test5));
moveZeroes(test5);
console.log('Test 5 - Output:', JSON.stringify(test5)); // [1, 2, 3, 0, 0]

// Test Case 6: Zeros at the beginning
const test6 = [0, 0, 0, 1, 2];
console.log('\nTest 6 - Input:', JSON.stringify(test6));
moveZeroes(test6);
console.log('Test 6 - Output:', JSON.stringify(test6)); // [1, 2, 0, 0, 0]

// Test Case 7: Negative numbers
const test7 = [0, -1, 0, 3, -12];
console.log('\nTest 7 - Input:', JSON.stringify(test7));
moveZeroes(test7);
console.log('Test 7 - Output:', JSON.stringify(test7)); // [-1, 3, -12, 0, 0]

// Compare all three approaches
console.log('\n=== Comparing Approaches ===\n');

function testApproach(name: string, fn: (nums: number[]) => void, input: number[]) {
  const arr = [...input];
  const start = performance.now();
  fn(arr);
  const end = performance.now();
  console.log(`${name}:`);
  console.log(`  Input:  ${JSON.stringify(input)}`);
  console.log(`  Output: ${JSON.stringify(arr)}`);
  console.log(`  Time:   ${(end - start).toFixed(4)}ms\n`);
}

const testInput = [0, 1, 0, 3, 12, 0, 5, 0, 7];

testApproach('Two-Pass', moveZeroes, testInput);
testApproach('Optimal Swap', moveZeroesOptimal, testInput);
testApproach('Snowball', moveZeroesSnowball, testInput);

// Export for testing
export { moveZeroes, moveZeroesOptimal, moveZeroesSnowball };
