# Solution: Top K Frequent Elements

## Problem Statement

Given an integer array `nums` and an integer `k`, return the `k` most frequent elements. You may return the answer in any order.

**Follow-up:** Your algorithm's time complexity must be better than `O(n log n)`.

**Constraints:**

- `1 <= nums.length <= 10^5`
- `-10^4 <= nums[i] <= 10^4`
- `k` is in the range `[1, the number of unique elements in the array]`
- It is guaranteed that the answer is unique

---

## Solution Approaches

Let's explore different approaches from naive to optimal.

---

### Approach 1: Sorting (Not Optimal)

**Process:**

1. Count frequencies using a hash map
2. Convert to array of [number, frequency] pairs
3. Sort by frequency in descending order
4. Take the first k elements

**Implementation:**

```javascript
function topKFrequent(nums, k) {
    const freqMap = new Map();
    for (const num of nums) {
        freqMap.set(num, (freqMap.get(num) || 0) + 1);
    }
    
    return Array.from(freqMap.entries())
        .sort((a, b) => b[1] - a[1])  // Sort by frequency descending
        .slice(0, k)                   // Take first k
        .map(pair => pair[0]);         // Extract numbers
}
```

**Time Complexity:** O(n log n) — sorting dominates  
**Space Complexity:** O(n) — for the frequency map and array

**Problem:** This exceeds the O(n log n) follow-up requirement!

---

### Approach 2: Min Heap / Priority Queue

**Process:**

1. Count frequencies using a hash map
2. Use a min heap of size k
3. For each element, add to heap
4. If heap size > k, remove the minimum
5. The heap contains the k most frequent elements

**Time Complexity:** O(n log k) — better than O(n log n)!  
**Space Complexity:** O(n) — for the frequency map and heap

This approach works, but JavaScript doesn't have a built-in heap, so we'd need to implement one or use a library.

---

### Approach 3: Bucket Sort (Optimal) ⭐

This is the optimal approach that achieves **O(n) time complexity**!

**Key Insight:** The maximum frequency any element can have is `n` (if all elements are the same). We can use this to create `n + 1` buckets where the index represents the frequency.

**Process:**

1. **Count frequencies** using a hash map
2. **Create buckets** — an array of length `n + 1` where `buckets[i]` contains all numbers with frequency `i`
3. **Fill buckets** — place each number in the bucket corresponding to its frequency
4. **Collect results** — iterate from highest frequency to lowest, collecting elements until we have k

**Time Complexity:** O(n) — achieves the follow-up requirement!  
**Space Complexity:** O(n) — for hash map and buckets

---

## Step-by-Step Solution Construction (Bucket Sort)

### Step 1: Count Frequencies

```typescript
const hashMap: Map<number, number> = new Map();
for (const num of nums) {
    hashMap.set(num, (hashMap.get(num) ?? 0) + 1);
}
```

Build a frequency map where keys are numbers and values are their counts.

**Example:** `nums = [1,1,1,2,2,3]`
```
hashMap = {
  1 → 3,
  2 → 2,
  3 → 1
}
```

---

### Step 2: Create Buckets Array

```typescript
const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
```

Create an array of empty arrays. The index represents the frequency:
- `buckets[0]` = numbers that appear 0 times (always empty)
- `buckets[1]` = numbers that appear 1 time
- `buckets[2]` = numbers that appear 2 times
- ...
- `buckets[n]` = numbers that appear n times

**Why `length + 1`?**  
Maximum frequency is `nums.length` (when all elements are the same), so we need indices from 0 to n.

**Example:** For `nums.length = 6`:
```
buckets = [[], [], [], [], [], [], []]
           0   1   2   3   4   5   6
```

---

### Step 3: Fill Buckets

```typescript
for (const [num, freq] of hashMap.entries()) {
    buckets[freq].push(num);
}
```

Place each number into the bucket corresponding to its frequency.

**Example:** With `hashMap = {1→3, 2→2, 3→1}`:
```
Before: buckets = [[], [], [], [], [], [], []]

After:
buckets[1] = [3]    // 3 appears 1 time
buckets[2] = [2]    // 2 appears 2 times
buckets[3] = [1]    // 1 appears 3 times
buckets[4] = []
buckets[5] = []
buckets[6] = []

Final: buckets = [[], [3], [2], [1], [], [], []]
                  0   1     2     3    4   5   6
```

---

### Step 4: Collect Top K Elements

```typescript
const results: number[] = [];
for (let i = buckets.length - 1; i >= 0; i--) {
    if (buckets[i].length > 0) {
        results.push(...buckets[i]);
        
        if (results.length >= k) {
            return results.slice(0, k);
        }
    }
}
```

Iterate from **highest frequency to lowest** (right to left):
- Add all numbers from non-empty buckets
- Stop when we have collected k elements
- Use `.slice(0, k)` to handle cases where we collect more than k

**Why iterate backwards?**  
We want the **most frequent** elements, which are at higher indices.

**Example:** For `k = 2`:
```
i = 6: buckets[6] = [] → skip
i = 5: buckets[5] = [] → skip
i = 4: buckets[4] = [] → skip
i = 3: buckets[3] = [1] → results = [1]
i = 2: buckets[2] = [2] → results = [1, 2] → length >= k, return [1, 2]
```

---

## Detailed Example Walkthrough

**Input:** `nums = [1,1,1,2,2,3]`, `k = 2`

### Step 1: Count Frequencies
```
hashMap = {1 → 3, 2 → 2, 3 → 1}
```

### Step 2: Create Buckets
```
buckets = [[], [], [], [], [], [], []]  // length = 7 (nums.length + 1)
```

### Step 3: Fill Buckets
```
buckets[3].push(1) → buckets = [[], [], [], [1], [], [], []]
buckets[2].push(2) → buckets = [[], [], [2], [1], [], [], []]
buckets[1].push(3) → buckets = [[], [3], [2], [1], [], [], []]
```

### Step 4: Collect Top K
```
Iterate from i = 6 down to 0:

i = 6: buckets[6] = [] → skip
i = 5: buckets[5] = [] → skip
i = 4: buckets[4] = [] → skip
i = 3: buckets[3] = [1]
       results.push(...[1]) → results = [1]
       length (1) < k (2) → continue

i = 2: buckets[2] = [2]
       results.push(...[2]) → results = [1, 2]
       length (2) >= k (2) → return results.slice(0, 2) = [1, 2]
```

**Output:** `[1, 2]` ✓

---

## Why Bucket Sort Works Here

**Key properties that make bucket sort perfect:**

1. **Limited range of frequencies** — Frequencies are in range [1, n]
2. **Natural ordering** — Higher frequency = higher index = more important
3. **Linear time** — Creating and filling buckets is O(n)
4. **No comparison needed** — We don't compare elements, just use frequency as index

---

## Edge Cases

### Edge Case 1: All Elements Are the Same

```typescript
Input: nums = [1, 1, 1, 1, 1], k = 1
Output: [1]
```

All 1's go into `buckets[5]`, we collect 1 element from there.

---

### Edge Case 2: All Elements Are Unique

```typescript
Input: nums = [1, 2, 3, 4, 5], k = 3
Output: [5, 4, 3] or any 3 elements (order doesn't matter)
```

All numbers have frequency 1, they all go into `buckets[1]`. We take the first k.

---

### Edge Case 3: k Equals Number of Unique Elements

```typescript
Input: nums = [1, 1, 2, 2, 3, 3], k = 3
Output: [1, 2, 3] or any permutation
```

Return all unique elements.

---

### Edge Case 4: Multiple Elements with Same Frequency

```typescript
Input: nums = [1, 2, 1, 2, 1, 2, 3, 1, 3, 2], k = 2
// 1 → freq 4, 2 → freq 4, 3 → freq 2
Output: [1, 2]
```

Both 1 and 2 have frequency 4, they're both in `buckets[4]`. We collect both and return them.

---

## Common Mistakes

### ❌ Mistake 1: Not Handling Multiple Elements at Same Frequency

```javascript
// Wrong: Only taking one element per bucket
for (let i = buckets.length - 1; i >= 0 && results.length < k; i--) {
    if (buckets[i].length > 0) {
        results.push(buckets[i][0]); // Only first element!
    }
}
```

Should push all elements from the bucket using spread operator.

---

### ❌ Mistake 2: Wrong Bucket Size

```javascript
const buckets = Array.from({ length: nums.length }, () => []); // Wrong!
```

Should be `nums.length + 1` because frequency can be from 0 to n.

---

### ❌ Mistake 3: Not Using Slice When Collecting More Than k

```javascript
if (results.length >= k) {
    return results; // Might return more than k elements!
}
```

Should use `results.slice(0, k)` to ensure exactly k elements (or fewer).

---

### ❌ Mistake 4: Iterating Buckets Forward

```javascript
for (let i = 0; i < buckets.length; i++) { // Wrong direction!
```

We want highest frequency first, so iterate backwards.

---

## Time and Space Complexity

### Time Complexity: O(n)

- **Step 1:** Count frequencies → O(n)
- **Step 2:** Create buckets → O(n)
- **Step 3:** Fill buckets → O(unique elements) ≤ O(n)
- **Step 4:** Collect results → O(n) worst case
- **Total:** O(n) + O(n) + O(n) + O(n) = **O(n)**

This satisfies the follow-up requirement of being better than O(n log n)!

---

### Space Complexity: O(n)

- Frequency hash map: O(unique elements) ≤ O(n)
- Buckets array: O(n)
- Results array: O(k) ≤ O(n)
- **Total:** O(n)

---

## Comparison of Approaches

| Approach | Time Complexity | Space Complexity | Follow-up Satisfied? |
|----------|----------------|------------------|---------------------|
| Sorting | O(n log n) | O(n) | ❌ No |
| Min Heap | O(n log k) | O(n) | ✅ Yes (if k < n) |
| Bucket Sort | O(n) | O(n) | ✅ Yes (optimal!) |

---

## Alternative: Using JavaScript's Built-in Sort (Simple but not Optimal)

```typescript
function topKFrequent(nums: number[], k: number): number[] {
    const freqMap = new Map<number, number>();
    
    for (const num of nums) {
        freqMap.set(num, (freqMap.get(num) || 0) + 1);
    }
    
    return [...freqMap.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, k)
        .map(([num]) => num);
}
```

**Pros:** Simple, clean, easy to understand  
**Cons:** O(n log n) time, doesn't satisfy follow-up

---

## Related Problems

- **Top K Frequent Words** - Similar but with strings and lexicographic ordering
- **K Closest Points to Origin** - Uses similar heap/bucket approach
- **Kth Largest Element** - Can use quickselect or heap
- **Sort Characters by Frequency** - Bucket sort by character frequency
- **Reorganize String** - Uses frequency map with greedy approach

---

## Summary

The Top K Frequent Elements problem demonstrates the power of **bucket sort** for problems with limited value ranges. Your solution elegantly uses:

✅ **Frequency map** - O(1) counting with hash map  
✅ **Bucket sort** - Using frequency as index for O(n) sorting  
✅ **Reverse iteration** - Collecting highest frequencies first  
✅ **Early termination** - Stopping once we have k elements

This achieves optimal O(n) time complexity, making it superior to sorting-based approaches!
