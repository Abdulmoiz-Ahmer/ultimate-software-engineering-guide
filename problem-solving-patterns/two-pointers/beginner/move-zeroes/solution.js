/**
 * LeetCode 283: Move Zeroes
 * 
 * Given an integer array nums, move all 0's to the end of it while 
 * maintaining the relative order of the non-zero elements.
 * 
 * Note: You must do this in-place without making a copy of the array.
 * 
 * @param {number[]} nums - Array to modify in-place
 * @return {void} Do not return anything, modify nums in-place instead.
 */

/**
 * Approach: Two-Pass Solution
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
function moveZeroes(nums) {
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
 * Alternative: Optimal Two-Pointer Swap
 * 
 * Single pass with swapping for fewer writes.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
function moveZeroesOptimal(nums) {
  let left = 0;

  for (let right = 0; right < nums.length; right++) {
    if (nums[right] !== 0) {
      if (left !== right) {
        [nums[left], nums[right]] = [nums[right], nums[left]];
      }
      left++;
    }
  }
}

// Examples
const test1 = [0, 1, 0, 3, 12];
moveZeroes(test1);
console.log(test1); // [1, 3, 12, 0, 0]

const test2 = [0];
moveZeroes(test2);
console.log(test2); // [0]

const test3 = [1, 2, 3, 4, 5];
moveZeroes(test3);
console.log(test3); // [1, 2, 3, 4, 5]

module.exports = { moveZeroes, moveZeroesOptimal };
