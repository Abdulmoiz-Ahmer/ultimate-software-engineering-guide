/**
 * Finds the k most frequent elements in an array using bucket sort.
 * 
 * @param {number[]} nums - Array of integers
 * @param {number} k - Number of most frequent elements to return
 * @returns {number[]} - Array of k most frequent elements
 */
function topKFrequent(nums: number[], k: number): number[] {
    // Step 1: Count frequency of each number using hash map
    const hashMap: Map<number, number> = new Map();
    for (const num of nums) {
        hashMap.set(num, (hashMap.get(num) ?? 0) + 1);
    }

    // Step 2: Create buckets where index = frequency, value = list of numbers with that frequency
    // Max frequency is nums.length (all elements are the same)
    const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);

    // Step 3: Place each number in the bucket corresponding to its frequency
    for (const [num, freq] of hashMap.entries()) {
        buckets[freq].push(num);
    }

    // Step 4: Collect k most frequent elements from buckets (highest frequency first)
    const results: number[] = [];
    for (let i = buckets.length - 1; i >= 0; i--) {
        if (buckets[i].length > 0) {
            results.push(...buckets[i]);

            // Once we have k elements, return the result
            if (results.length >= k) {
                return results.slice(0, k);
            }
        }
    }

    return results;
}

// Example usage:
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2));
// Output: [1, 2]

console.log(topKFrequent([1], 1));
// Output: [1]

console.log(topKFrequent([1, 2, 1, 2, 1, 2, 3, 1, 3, 2], 2));
// Output: [1, 2]

export { topKFrequent };
