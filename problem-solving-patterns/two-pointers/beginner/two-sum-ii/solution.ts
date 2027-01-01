/**
 * LeetCode 167: Two Sum II - Input Array Is Sorted
 * Difficulty: Medium
 * 
 * Given a 1-indexed array of integers that is already sorted in non-decreasing 
 * order, find two numbers such that they add up to a specific target number.
 * 
 * Return the indices of the two numbers (1-indexed) as an array [index1, index2].
 * 
 * Your solution must use only constant extra space.
 * 
 * Example 1:
 * Input: numbers = [2,7,11,15], target = 9
 * Output: [1,2]
 * 
 * Example 2:
 * Input: numbers = [2,3,4], target = 6
 * Output: [1,3]
 * 
 * Example 3:
 * Input: numbers = [-1,0], target = -1
 * Output: [1,2]
 * 
 * Constraints:
 * - 2 <= numbers.length <= 3 * 10^4
 * - -1000 <= numbers[i] <= 1000
 * - numbers is sorted in non-decreasing order
 * - -1000 <= target <= 1000
 * - Exactly one solution exists
 */

/**
 * Approach 1: Two Pointers (Optimal) ⭐
 * 
 * Since the array is sorted, we can use two pointers:
 * - One at the beginning (left)
 * - One at the end (right)
 * 
 * Algorithm:
 * 1. Initialize left = 0, right = length - 1
 * 2. Calculate sum = numbers[left] + numbers[right]
 * 3. If sum equals target, return [left+1, right+1] (1-indexed)
 * 4. If sum > target, move right pointer left (decrease sum)
 * 5. If sum < target, move left pointer right (increase sum)
 * 6. Repeat until solution found
 * 
 * Time Complexity: O(n) - Single pass through array
 * Space Complexity: O(1) - Only two pointers
 * 
 * @param numbers - Sorted array of integers (1-indexed conceptually)
 * @param target - Target sum
 * @returns Array of two indices [index1, index2] (1-indexed)
 */
function twoSum(numbers: number[], target: number): number[] {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];

    if (sum === target) {
      // Return 1-indexed positions
      return [left + 1, right + 1];
    } else if (sum > target) {
      // Sum too large, move right pointer left
      right--;
    } else {
      // Sum too small, move left pointer right
      left++;
    }
  }

  // Should never reach here given problem guarantees
  return [];
}

/**
 * Approach 2: Binary Search
 * 
 * For each element, use binary search to find its complement.
 * 
 * Algorithm:
 * 1. For each index i, calculate complement = target - numbers[i]
 * 2. Binary search for complement in numbers[i+1...end]
 * 3. If found, return the indices
 * 
 * Time Complexity: O(n log n) - n iterations, each with log n search
 * Space Complexity: O(1)
 * 
 * Note: Less optimal than two pointers for this problem.
 */
function twoSumBinarySearch(numbers: number[], target: number): number[] {
  for (let i = 0; i < numbers.length - 1; i++) {
    const complement = target - numbers[i];
    
    // Binary search for complement in remaining array
    let left = i + 1;
    let right = numbers.length - 1;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);

      if (numbers[mid] === complement) {
        return [i + 1, mid + 1]; // 1-indexed
      } else if (numbers[mid] < complement) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return [];
}

/**
 * Approach 3: HashMap (Not Optimal for Sorted Array)
 * 
 * Uses a hash map to store seen numbers and their indices.
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(n) - Violates constant space requirement
 * 
 * Note: This approach doesn't take advantage of the sorted property
 * and uses extra space. Not recommended for this problem.
 */
function twoSumHashMap(numbers: number[], target: number): number[] {
  const map = new Map<number, number>();

  for (let i = 0; i < numbers.length; i++) {
    const complement = target - numbers[i];

    if (map.has(complement)) {
      return [map.get(complement)! + 1, i + 1]; // 1-indexed
    }

    map.set(numbers[i], i);
  }

  return [];
}

// ============================================================================
// EXAMPLES AND TEST CASES
// ============================================================================

console.log('=== Two Sum II - Examples ===\n');

// Example 1
console.log('Example 1:');
console.log('Input: numbers = [2,7,11,15], target = 9');
console.log('Output:', twoSum([2, 7, 11, 15], 9)); // [1, 2]

// Example 2
console.log('\nExample 2:');
console.log('Input: numbers = [2,3,4], target = 6');
console.log('Output:', twoSum([2, 3, 4], 6)); // [1, 3]

// Example 3
console.log('\nExample 3:');
console.log('Input: numbers = [-1,0], target = -1');
console.log('Output:', twoSum([-1, 0], -1)); // [1, 2]

// Additional test cases
console.log('\n=== Additional Test Cases ===\n');

// Test 4: Negative numbers
console.log('Test 4 - Negative numbers:');
console.log('Input: numbers = [-5,-3,-2,0,2,4,6], target = 1');
console.log('Output:', twoSum([-5, -3, -2, 0, 2, 4, 6], 1)); // [4, 6] → (-2 + 4 = 2)

// Test 5: All negative
console.log('\nTest 5 - All negative:');
console.log('Input: numbers = [-10,-5,-3,-1], target = -8');
console.log('Output:', twoSum([-10, -5, -3, -1], -8)); // [2, 3] → (-5 + -3 = -8)

// Test 6: Large array
console.log('\nTest 6 - Larger array:');
console.log('Input: numbers = [1,2,3,4,5,6,7,8,9,10], target = 19');
console.log('Output:', twoSum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 19)); // [9, 10]

// Test 7: Duplicates
console.log('\nTest 7 - With duplicates:');
console.log('Input: numbers = [1,2,2,3,4], target = 4');
console.log('Output:', twoSum([1, 2, 2, 3, 4], 4)); // [2, 3] or [2, 4]

// Compare approaches
console.log('\n=== Comparing Approaches ===\n');

const testArray = [2, 7, 11, 15];
const testTarget = 9;

console.log('Input:', testArray, 'Target:', testTarget);
console.log('Two Pointers:', twoSum(testArray, testTarget));
console.log('Binary Search:', twoSumBinarySearch(testArray, testTarget));
console.log('HashMap:', twoSumHashMap(testArray, testTarget));

// Export default
export default twoSum;
export { twoSumBinarySearch, twoSumHashMap };
