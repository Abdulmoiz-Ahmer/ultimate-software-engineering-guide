/**
 * Finds two indices in the array whose values sum to the target.
 * 
 * @param {number[]} nums - Array of integers
 * @param {number} target - Target sum to find
 * @returns {number[]} - Indices of the two numbers that add up to target
 */
function twoSum(nums: number[], target: number): number[] {
    // Create a hash map to store value -> index mappings
    const hashMap = new Map<number, number>();

    // First pass: populate the hash map with all numbers and their indices
    for (let i = 0; i < nums.length; i++) {
        hashMap.set(nums[i], i);
    }

    // Second pass: check if complement exists in hash map
    for (let i = 0; i < nums.length; i++) {
        const difference = target - nums[i];
        const matchIndex = hashMap.has(difference);
        
        // Check if complement exists and it's not the same element
        if (matchIndex && hashMap.get(difference) !== i) {
            return [i, hashMap.get(difference)!];
        }
    }

    // This line should never be reached given the problem constraints
    throw new Error("No two sum solution");
}

export { twoSum };
