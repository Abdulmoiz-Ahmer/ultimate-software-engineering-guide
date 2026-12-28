/**
 * Checks if an array contains any duplicate elements.
 * @param {number[]} nums - The input array of integers
 * @returns {boolean} - True if any value appears at least twice, False otherwise
 */
function containsDuplicate(nums: number[]): boolean {
    // Create a set to track elements we've already seen
    const seen = new Set<number>();
    
    // Iterate through each number in the array
    for (const num of nums) {
        // Check if we've already encountered this number
        if (seen.has(num)) {
            return true; // Duplicate found, return immediately
        }
        
        // Add the current number to our set of seen numbers
        seen.add(num);
    }
    
    // No duplicates found after checking all elements
    return false;
}

export { containsDuplicate };
