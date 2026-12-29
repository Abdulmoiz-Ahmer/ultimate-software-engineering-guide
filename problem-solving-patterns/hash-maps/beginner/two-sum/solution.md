# Solution: Two Sum

## Problem Statement

Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

**Constraints:**

- `2 <= nums.length <= 10^4`
- `-10^9 <= nums[i] <= 10^9`
- `-10^9 <= target <= 10^9`
- Only one valid answer exists.

---

## Solution Approaches

Let's explore different approaches to solving this problem, from naive to optimal.

---

### Approach 1: Brute Force (Nested Loops)

The simplest approach is to check every possible pair of numbers:

**Process:**

1. Use two nested loops.
2. For each element at index `i`, check all subsequent elements at index `j`.
3. If `nums[i] + nums[j] == target`, return `[i, j]`.

**Implementation:**

```javascript
function twoSum(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }
    return [];
}
```

**Time Complexity:** O(n²) — nested loops check all pairs.  
**Space Complexity:** O(1) — no extra space used.

**Problem:** This approach is too slow for large arrays (up to 10,000 elements).

---

### Approach 2: Hash Map (Two-Pass)

We can optimize by using a hash map to store value-to-index mappings:

**Process:**

1. **First pass:** Store all numbers and their indices in a hash map.
2. **Second pass:** For each number, calculate its complement (`target - num`).
3. Check if the complement exists in the hash map and is not the same index.
4. If found, return the two indices.

**Time Complexity:** O(n) — two separate passes through the array.  
**Space Complexity:** O(n) — hash map stores all elements.

This is the approach you implemented!

---

### Approach 3: Hash Map (One-Pass) - Most Optimal

We can further optimize by combining both passes into a single loop:

**Process:**

1. As we iterate through the array, check if the complement already exists in the hash map.
2. If it exists, we've found our pair — return immediately.
3. If not, add the current number to the hash map.

**Implementation:**

```javascript
function twoSum(nums, target) {
    const hashMap = new Map();
    
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        
        // Check if complement exists in map
        if (hashMap.has(complement)) {
            return [hashMap.get(complement), i];
        }
        
        // Add current number to map
        hashMap.set(nums[i], i);
    }
    
    return [];
}
```

**Time Complexity:** O(n) — single pass through the array.  
**Space Complexity:** O(n) — hash map stores elements.

**Advantage:** Finds the solution as soon as both numbers are encountered, potentially saving iterations.

---

## Step-by-Step Solution Construction (Two-Pass Approach)

Let's break down your solution step by step:

### Step 1: Initialize the Hash Map

```javascript
const hashMap = new Map<number, number>();
```

Create a Map to store number → index pairs. We use Map instead of a plain object for better performance and cleaner syntax.

### Step 2: First Pass - Build the Hash Map

```javascript
for (let i = 0; i < nums.length; i++) {
    hashMap.set(nums[i], i);
}
```

Iterate through the array and store each number with its index. This creates a lookup table for O(1) access.

**Example:** For `nums = [2, 7, 11, 15]`:
```
hashMap = {
  2 → 0,
  7 → 1,
  11 → 2,
  15 → 3
}
```

### Step 3: Second Pass - Find the Complement

```javascript
for (let i = 0; i < nums.length; i++) {
    const difference = target - nums[i];
    const matchIndex = hashMap.has(difference);
```

For each number, calculate what value we need to reach the target (the complement).

**Example:** If `target = 9` and `nums[0] = 2`:
- `difference = 9 - 2 = 7`
- We need to find if `7` exists in our hash map

### Step 4: Check for Valid Match

```javascript
if (matchIndex && hashMap.get(difference) !== i) {
    return [i, hashMap.get(difference)!];
}
```

Two conditions must be met:
1. The complement exists in the hash map (`matchIndex`)
2. The complement is not the same element (`hashMap.get(difference) !== i`)

The second condition handles cases like `nums = [3, 3], target = 6` where we can use the same value twice, but not the same **index** twice.

### Step 5: Return Result or Throw Error

```javascript
throw new Error("No two sum solution");
```

Given the problem constraints guarantee exactly one solution, this line should never execute. It's here for type safety and defensive programming.

---

## Detailed Example Walkthrough

**Input:** `nums = [2, 7, 11, 15], target = 9`

### First Pass: Build Hash Map

| i | nums[i] | Action |
|---|---------|--------|
| 0 | 2 | hashMap.set(2, 0) |
| 1 | 7 | hashMap.set(7, 1) |
| 2 | 11 | hashMap.set(11, 2) |
| 3 | 15 | hashMap.set(15, 3) |

**Result:** `hashMap = {2→0, 7→1, 11→2, 15→3}`

### Second Pass: Find Complement

| i | nums[i] | difference | hashMap.has(difference)? | hashMap.get(difference) | Same index? | Result |
|---|---------|------------|--------------------------|-------------------------|-------------|--------|
| 0 | 2 | 7 | ✅ Yes | 1 | ❌ No (1 ≠ 0) | **Return [0, 1]** |

**Output:** `[0, 1]`

---

## Edge Cases

### Case 1: Duplicate Numbers, Same Target

```typescript
Input: nums = [3, 3], target = 6
Output: [0, 1]
```

Both elements have the same value, but different indices. The check `hashMap.get(difference) !== i` ensures we don't use the same index twice.

### Case 2: Negative Numbers

```typescript
Input: nums = [-1, -2, -3, -4, -5], target = -8
Output: [2, 4]
```

The solution works with negative numbers because we're only checking sum equality.

### Case 3: Zero as Target

```typescript
Input: nums = [-3, 3], target = 0
Output: [0, 1]
```

Works correctly with zero.

### Case 4: Same Number at Different Indices

```typescript
Input: nums = [2, 5, 5, 11], target = 10
Output: [1, 2]
```

When the hash map is built, the second `5` overwrites the first. However, during the second pass, when we reach index 1 (first `5`), we calculate `difference = 10 - 5 = 5`, find it in the map at index 2, and return `[1, 2]`.

---

## Optimization: One-Pass Solution

Your two-pass solution is correct and clear. Here's the optimized one-pass version:

```typescript
function twoSum(nums: number[], target: number): number[] {
    const hashMap = new Map<number, number>();
    
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        
        if (hashMap.has(complement)) {
            return [hashMap.get(complement)!, i];
        }
        
        hashMap.set(nums[i], i);
    }
    
    throw new Error("No two sum solution");
}
```

**How it works:**
- As we iterate, we check if the complement exists **before** adding the current number.
- This means when we find a match, we immediately return.
- The earlier number's index is already in the map, and the current index is `i`.

**Example:** `nums = [2, 7, 11, 15], target = 9`

| i | nums[i] | complement | hashMap before | hashMap.has(complement)? | Action |
|---|---------|------------|----------------|--------------------------|--------|
| 0 | 2 | 7 | {} | ❌ No | Add 2→0 |
| 1 | 7 | 2 | {2→0} | ✅ Yes | **Return [0, 1]** |

---

## Time and Space Complexity

### Two-Pass Solution (Your Approach)

**Time Complexity:** O(n)
- First pass: O(n) to build the hash map
- Second pass: O(n) to find the complement
- Total: O(n) + O(n) = O(n)

**Space Complexity:** O(n)
- Hash map stores at most n elements

### One-Pass Solution

**Time Complexity:** O(n)
- Single pass through the array
- Hash map operations (set, has, get) are O(1) on average

**Space Complexity:** O(n)
- Hash map stores at most n elements

---

## Common Mistakes

### ❌ Mistake 1: Not Checking Same Index

```javascript
if (hashMap.has(difference)) {
    return [i, hashMap.get(difference)]; // Wrong!
}
```

This fails for cases like `nums = [5], target = 10` where we'd incorrectly return `[0, 0]`.

### ❌ Mistake 2: Using Array Instead of Map for Negative Numbers

```javascript
const hashMap = []; // Wrong for negative numbers!
hashMap[nums[i]] = i;
```

Arrays can't have negative indices in JavaScript.

### ❌ Mistake 3: Returning Values Instead of Indices

```javascript
return [nums[i], nums[j]]; // Wrong! We need indices, not values
```

The problem asks for indices, not the actual numbers.

---

## Why Hash Map is Perfect for This Problem

✅ **Fast lookups:** O(1) average time to check if complement exists  
✅ **Handles duplicates:** Can store same value at different indices  
✅ **Works with negatives:** Unlike array indices  
✅ **Space-time tradeoff:** Use O(n) space to achieve O(n) time  
✅ **Single scan:** Can find solution in one pass through the array

---

## Related Problems

- **3Sum** - Find three numbers that sum to target (uses two pointers + hash map)
- **4Sum** - Find four numbers that sum to target
- **Two Sum II** - Input array is sorted (can use two pointers instead)
- **Two Sum III** - Design a data structure for two sum
- **Subarray Sum Equals K** - Uses hash map with prefix sums

---

## Summary

The Two Sum problem is a classic introduction to the **complement search** pattern using hash maps. Your two-pass solution is correct, clean, and achieves optimal O(n) time complexity. The key insight is trading O(n) space for O(1) lookups, transforming a brute force O(n²) solution into an efficient O(n) solution.

The hash map pattern used here appears frequently in coding interviews and real-world applications, making it an essential technique to master.
