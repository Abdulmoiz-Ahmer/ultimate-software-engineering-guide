/**
 * Returns the squares of a sorted array in non-decreasing order using two pointers.
 * 
 * @param {number[]} nums - Sorted array in non-decreasing order
 * @returns {number[]} - Array of squares sorted in non-decreasing order
 */
function sortedSquares(nums: number[]): number[] {
    // Initialize two pointers at both ends
    let left = 0;
    let right = nums.length - 1;
    
    // Index to fill the result array from right to left
    let index = nums.length - 1;
    
    // Pre-allocate result array
    const results = new Array(nums.length);

    // Compare squares from both ends, place larger one at the end
    while (left <= right) {
        const lsquare = nums[left] ** 2;
        const rsquare = nums[right] ** 2;

        if (lsquare > rsquare) {
            // Left square is larger, place it at current index
            results[index--] = lsquare;
            left++;
        } else {
            // Right square is larger or equal, place it at current index
            results[index--] = rsquare;
            right--;
        }
    }

    return results;
}

// Example usage:
console.log(sortedSquares([-4, -1, 0, 3, 10]));
// Output: [0, 1, 9, 16, 100]

console.log(sortedSquares([-7, -3, 2, 3, 11]));
// Output: [4, 9, 9, 49, 121]

console.log(sortedSquares([-5, -3, -2, -1]));
// Output: [1, 4, 9, 25]

export { sortedSquares };
