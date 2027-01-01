/**
 * LeetCode 167: Two Sum II - Input Array Is Sorted
 * 
 * Given a 1-indexed array of integers that is already sorted in non-decreasing 
 * order, find two numbers such that they add up to a specific target number.
 * 
 * @param {number[]} numbers - Sorted array of integers
 * @param {number} target - Target sum
 * @return {number[]} - Array of two indices [index1, index2] (1-indexed)
 */

/**
 * Approach: Two Pointers (Optimal)
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
function twoSum(numbers, target) {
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

  return [];
}

/**
 * Alternative Approach: Binary Search
 * 
 * Time Complexity: O(n log n)
 * Space Complexity: O(1)
 */
function twoSumBinarySearch(numbers, target) {
  for (let i = 0; i < numbers.length - 1; i++) {
    const complement = target - numbers[i];

    // Binary search for complement
    let left = i + 1;
    let right = numbers.length - 1;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);

      if (numbers[mid] === complement) {
        return [i + 1, mid + 1];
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
 * Alternative Approach: HashMap (Not Optimal)
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(n) - Violates constant space requirement
 */
function twoSumHashMap(numbers, target) {
  const map = new Map();

  for (let i = 0; i < numbers.length; i++) {
    const complement = target - numbers[i];

    if (map.has(complement)) {
      return [map.get(complement) + 1, i + 1];
    }

    map.set(numbers[i], i);
  }

  return [];
}

// Examples
console.log(twoSum([2, 7, 11, 15], 9)); // [1, 2]
console.log(twoSum([2, 3, 4], 6)); // [1, 3]
console.log(twoSum([-1, 0], -1)); // [1, 2]

module.exports = { twoSum, twoSumBinarySearch, twoSumHashMap };
