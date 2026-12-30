/**
 * Reverses a string in-place using the two-pointer technique.
 * @param {string[]} s - Array of characters to reverse
 * @returns {void} - Modifies the array in-place
 */
function reverseString(s) {
    // Initialize two pointers
    let left = 0;              // Start from the beginning
    let right = s.length - 1;  // Start from the end
    
    // Continue swapping until pointers meet in the middle
    while (left < right) {
        // Swap characters at left and right positions
        [s[left], s[right]] = [s[right], s[left]];
        
        // Move pointers toward the center
        left++;
        right--;
    }
    
    // No return needed - array is modified in-place
}

// Example usage:
const s1 = ["h", "e", "l", "l", "o"];
reverseString(s1);
console.log(s1); // ["o", "l", "l", "e", "h"]

const s2 = ["H", "a", "n", "n", "a", "h"];
reverseString(s2);
console.log(s2); // ["h", "a", "n", "n", "a", "H"]

export { reverseString };
