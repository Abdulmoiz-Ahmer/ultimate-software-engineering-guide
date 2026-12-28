# Solution: Contains Duplicate

## Problem Statement

Given an integer array `nums`, return `true` if any value appears **at least twice** in the array, and return `false` if every element is distinct.

**Constraints:**

- `1 <= nums.length <= 10^5`
- `-10^9 <= nums[i] <= 10^9`

---

## Solution

Let's explore different approaches to solving this problem and determine the most efficient one based on **time complexity** and **space complexity**.

---

### Naive Approach

A naive approach would be to compare each element with every other element in the array using nested loops:

1. For each element at index `i`, iterate through all subsequent elements at indices `i+1` to `n-1`.
2. If any element matches, return `true`.
3. If no matches are found after checking all pairs, return `false`.

**Problems with this approach:**

- **Time complexity:** O(n²) — extremely inefficient for large arrays.
- Not practical when `n` can be up to 10^5.

---

### Sorting Approach

Another approach is to sort the array first, then check for adjacent duplicates:

1. Sort the array in ascending order.
2. Iterate through the sorted array.
3. If any two adjacent elements are equal, return `true`.
4. If no adjacent duplicates are found, return `false`.

**Time complexity:** O(n log n) — dominated by the sorting step.  
**Space complexity:** O(1) or O(n) depending on the sorting algorithm used.

While better than the naive approach, we can do even better with a hash-based solution.

---

### Optimized Approach — Hash Set

The most efficient approach uses a **hash set** (or hash map) to track elements we've already seen:

**Process:**

- Create an empty set to store seen elements.
- Iterate through the array once.
- For each element:
  - Check if it already exists in the set.
  - If yes → return `true` (duplicate found).
  - If no → add it to the set.
- If the loop completes without finding duplicates → return `false`.

**Time complexity:** O(n) — single pass through the array.  
**Space complexity:** O(n) — worst case, all elements are unique and stored in the set.

---

### Step-by-Step Solution Construction

#### Step 1: Initialize an empty set

```javascript
const seen = new Set();
```

The set will store all unique elements we encounter.

#### Step 2: Iterate through the array

```javascript
for (const num of nums) {
  // Check and process each element
}
```

#### Step 3: Check if element exists in set

```javascript
if (seen.has(num)) {
  return true; // Duplicate found
}
```

If the current number already exists in the set, we've found a duplicate and can return immediately.

#### Step 4: Add element to set

```javascript
seen.add(num);
```

If the element is not in the set, add it so we can detect it if it appears again.

#### Step 5: Return false if no duplicates found

```javascript
return false;
```

If we've checked all elements without finding duplicates, return `false`.

---

### Solution Summary

1. Create an empty set to track seen elements.
2. Iterate through the array once.
3. For each element:
   - If it's already in the set → return `true`.
   - Otherwise → add it to the set.
4. If the loop completes → return `false`.

This solution provides optimal performance by trading space for time, achieving linear time complexity.

---

### Time Complexity

The time complexity is **O(n)**, where `n` is the number of elements in the array. We iterate through the array once, and both `has()` and `add()` operations on a set are O(1) on average.

### Space Complexity

The space complexity is **O(n)** in the worst case, where all elements are unique and must be stored in the set.
