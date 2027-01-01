/**
 * LeetCode 128: Longest Consecutive Sequence
 * 
 * Given an unsorted array of integers nums, return the length of the 
 * longest consecutive elements sequence.
 * 
 * You must write an algorithm that runs in O(n) time.
 * 
 * @param {number[]} nums - Array of integers
 * @return {number} - Length of longest consecutive sequence
 */

/**
 * Approach: Optimal HashSet Solution
 * 
 * Key Insight: Only start counting from numbers that begin a sequence.
 * 
 * Time Complexity: O(n) - Each number is visited at most twice
 * Space Complexity: O(n) - HashSet stores all unique numbers
 */
function longestConsecutive(nums) {
  const numSet = new Set(nums);
  let longest = 0;

  for (const num of numSet) {
    // Only start counting if this is the beginning of a sequence
    if (!numSet.has(num - 1)) {
      let length = 1;
      let nextNum = num + 1;

      // Count consecutive numbers
      while (numSet.has(nextNum)) {
        length++;
        nextNum++;
      }

      longest = Math.max(longest, length);
    }
  }

  return longest;
}

/**
 * Alternative: Sorting Solution
 * 
 * Time Complexity: O(n log n) - Due to sorting
 * Space Complexity: O(1) or O(n) - Depending on sort implementation
 * 
 * Note: This violates the O(n) time requirement but is a valid alternative.
 */
function longestConsecutiveSorting(nums) {
  if (nums.length === 0) return 0;

  nums.sort((a, b) => a - b);

  let longest = 1;
  let currentLength = 1;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] === nums[i - 1]) continue; // Skip duplicates

    if (nums[i] === nums[i - 1] + 1) {
      currentLength++;
      longest = Math.max(longest, currentLength);
    } else {
      currentLength = 1;
    }
  }

  return longest;
}

// Examples
console.log(longestConsecutive([100, 4, 200, 1, 3, 2])); // 4
console.log(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1])); // 9
console.log(longestConsecutive([1, 0, 1, 2])); // 3

module.exports = { longestConsecutive, longestConsecutiveSorting };
