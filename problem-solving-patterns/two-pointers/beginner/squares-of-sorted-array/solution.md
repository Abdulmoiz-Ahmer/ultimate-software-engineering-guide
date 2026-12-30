# Solution: Squares of a Sorted Array

## Problem Statement

Given an integer array `nums` sorted in **non-decreasing** order, return an array of the squares of each number sorted in non-decreasing order.

**Constraints:**

- `1 <= nums.length <= 10^4`
- `-10^4 <= nums[i] <= 10^4`
- `nums` is sorted in non-decreasing order

---

## Understanding the Problem

The key insight is that the input array is **already sorted**, but after squaring:
- **Negative numbers** become positive and their order reverses (larger absolute values → larger squares)
- **Positive numbers** maintain their order (larger values → larger squares)

**Example:**
```
Input:  [-4, -1, 0, 3, 10]
Squares: [16,  1, 0, 9, 100]
```

Notice that:
- `-4` squared is `16` (large)
- `-1` squared is `1` (small)
- `10` squared is `100` (large)

The **largest squares** are at the **ends** of the array!

---

## Solution Approaches

### Approach 1: Square and Sort (Naive)

**Process:**

1. Square each element
2. Sort the resulting array

```javascript
function sortedSquares(nums) {
    return nums.map(x => x * x).sort((a, b) => a - b);
}
```

**Time Complexity:** O(n log n) — dominated by sorting  
**Space Complexity:** O(n) — for the new array

**Problem:** We're not leveraging the fact that the input is already sorted!

---

### Approach 2: Two Pointers (Optimal) ⭐

**Key Insight:** Since the input is sorted, the largest squared values must be at either end (most negative or most positive numbers).

**Strategy:**

1. Use two pointers: `left` at start, `right` at end
2. Compare squares of both ends
3. Place the larger square at the **end** of the result array
4. Move the pointer that had the larger square
5. Repeat until all elements are processed

**Time Complexity:** O(n) — single pass through array  
**Space Complexity:** O(n) — for the result array (required by problem)

---

## Step-by-Step Solution Construction

### Step 1: Initialize Pointers and Result Array

```typescript
let left = 0;                    // Start of array
let right = nums.length - 1;     // End of array
let index = nums.length - 1;     // Fill result from right to left
const results = new Array(nums.length);
```

**Why fill from right to left?**  
Because we're comparing the **largest** squares first, we place them at the end of the result array.

---

### Step 2: Loop While Pointers Haven't Crossed

```typescript
while (left <= right) {
    // Compare and place squares
}
```

**Why `left <= right`?**  
We need to process the element when both pointers point to the same position (single element remaining).

---

### Step 3: Calculate Squares

```typescript
const lsquare = nums[left] ** 2;
const rsquare = nums[right] ** 2;
```

The `**` operator computes exponentiation (square in this case). Alternative: `Math.pow(nums[left], 2)` or `nums[left] * nums[left]`.

---

### Step 4: Compare and Place Larger Square

```typescript
if (lsquare > rsquare) {
    results[index--] = lsquare;
    left++;
} else {
    results[index--] = rsquare;
    right--;
}
```

**Breaking down `index--`:**
- `results[index--]` means: use current `index`, then decrement it
- Same as: `results[index] = value; index = index - 1;`
- This is **post-decrement**

**Logic:**
- If left square is larger → place it, move left pointer right
- If right square is larger or equal → place it, move right pointer left

---

## Detailed Example Walkthrough

**Input:** `nums = [-4, -1, 0, 3, 10]`

| Step | left | right | index | lsquare | rsquare | Comparison | Action | results |
|------|------|-------|-------|---------|---------|------------|--------|---------|
| Initial | 0 | 4 | 4 | - | - | - | - | `[_, _, _, _, _]` |
| 1 | 0 | 4 | 4 | 16 | 100 | 16 < 100 | Place 100, right-- | `[_, _, _, _, 100]` |
| 2 | 0 | 3 | 3 | 16 | 9 | 16 > 9 | Place 16, left++ | `[_, _, _, 16, 100]` |
| 3 | 1 | 3 | 2 | 1 | 9 | 1 < 9 | Place 9, right-- | `[_, _, 9, 16, 100]` |
| 4 | 1 | 2 | 1 | 1 | 0 | 1 > 0 | Place 1, left++ | `[_, 1, 9, 16, 100]` |
| 5 | 2 | 2 | 0 | 0 | 0 | Equal | Place 0, right-- | `[0, 1, 9, 16, 100]` |
| End | 3 | 1 | -1 | - | - | left > right | Stop | `[0, 1, 9, 16, 100]` |

**Output:** `[0, 1, 9, 16, 100]` ✓

---

**Input:** `nums = [-7, -3, 2, 3, 11]`

| Step | left | right | lsquare | rsquare | Comparison | results |
|------|------|-------|---------|---------|------------|---------|
| Initial | 0 | 4 | - | - | - | `[_, _, _, _, _]` |
| 1 | 0 | 4 | 49 | 121 | 49 < 121 | `[_, _, _, _, 121]` |
| 2 | 0 | 3 | 49 | 9 | 49 > 9 | `[_, _, _, 49, 121]` |
| 3 | 1 | 3 | 9 | 9 | Equal | `[_, _, 9, 49, 121]` |
| 4 | 1 | 2 | 9 | 4 | 9 > 4 | `[_, 9, 9, 49, 121]` |
| 5 | 2 | 2 | 4 | 4 | Equal | `[4, 9, 9, 49, 121]` |

**Output:** `[4, 9, 9, 49, 121]` ✓

---

## Why This Works

The two-pointer approach works because:

1. **Sorted input** — The original array is sorted, so absolute values increase from center to edges
2. **Largest squares at ends** — After squaring, the largest values are at the extremes
3. **Build from largest to smallest** — By comparing ends and placing largest first (at the end of result), we naturally create a sorted array
4. **No need to re-sort** — We're building the sorted result directly

---

## Visualizing the Pattern

```
Input:    [-4, -1, 0, 3, 10]
           ↑              ↑
         left          right

Squares:  [16, 1, 0, 9, 100]
           ↑              ↑
         larger        LARGEST

Result:   [_, _, _, _, 100]  ← Place largest
          
Next:     [-4, -1, 0, 3, 10]
           ↑          ↑
         still      moved
         larger      left

Continue this pattern...
```

---

## Edge Cases

### Edge Case 1: All Negative Numbers

```typescript
Input: nums = [-5, -3, -2, -1]
Output: [1, 4, 9, 25]
```

All squares come from the left side, but the algorithm handles this naturally by always choosing the larger square.

---

### Edge Case 2: All Positive Numbers

```typescript
Input: nums = [1, 2, 3, 4, 5]
Output: [1, 4, 9, 16, 25]
```

All squares come from the right side. The right pointer moves left until it meets the left pointer.

---

### Edge Case 3: Mix with Zero

```typescript
Input: nums = [-2, -1, 0, 1, 2]
Output: [0, 1, 1, 4, 4]
```

Zero produces the smallest square (0), which will be placed at the beginning.

---

### Edge Case 4: Single Element

```typescript
Input: nums = [5]
Output: [25]
```

Loop executes once: `left === right`, places the square, then exits.

---

### Edge Case 5: Two Elements

```typescript
Input: nums = [-3, 2]
Squares: [9, 4]
Output: [4, 9]
```

Compares 9 vs 4, places 9 at index 1, then places 4 at index 0.

---

## Common Mistakes

### ❌ Mistake 1: Filling from Left to Right

```typescript
let index = 0;  // Wrong!
while (left <= right) {
    if (lsquare < rsquare) {  // Wrong comparison
        results[index++] = lsquare;
        left++;
    } else {
        results[index++] = rsquare;
        right--;
    }
}
```

This tries to place smaller squares first, but we can't easily determine which end has the smaller square without more complex logic.

---

### ❌ Mistake 2: Using `left < right` Instead of `left <= right`

```typescript
while (left < right) {  // Wrong!
```

This would skip the last element when both pointers point to it.

---

### ❌ Mistake 3: Not Squaring Before Comparison

```typescript
if (nums[left] > nums[right]) {  // Wrong! Compare squares, not values
    results[index--] = nums[left] ** 2;
```

Must square before comparing because `-5` > `3`, but `25 < 9` is false.

---

### ❌ Mistake 4: Creating Array with Wrong Size

```typescript
const results = [];  // Don't use push, pre-allocate!
```

Pre-allocating with `new Array(nums.length)` is more efficient and allows us to fill from right to left.

---

## Time and Space Complexity

### Time Complexity: O(n)

- Single pass through the array with two pointers
- Each element is processed exactly once
- Squaring and comparison are O(1) operations
- **Total:** O(n)

This is optimal because we must at least look at each element once.

---

### Space Complexity: O(n)

- Result array of size n
- Two pointer variables and index variable: O(1)
- **Total:** O(n)

If the result array doesn't count toward space complexity (since it's required output), then space is O(1).

---

## Alternative Solutions

### Using `Math.abs()` to Find Largest Absolute Value

```typescript
function sortedSquares(nums: number[]): number[] {
    let left = 0, right = nums.length - 1;
    const results = new Array(nums.length);
    
    for (let i = nums.length - 1; i >= 0; i--) {
        if (Math.abs(nums[left]) > Math.abs(nums[right])) {
            results[i] = nums[left] ** 2;
            left++;
        } else {
            results[i] = nums[right] ** 2;
            right--;
        }
    }
    
    return results;
}
```

This compares absolute values instead of squares, which is slightly more efficient (one less multiplication per iteration), but the approach is the same.

---

## Comparison of Approaches

| Approach | Time Complexity | Space Complexity | Leverages Sorted Input? |
|----------|----------------|------------------|------------------------|
| Square + Sort | O(n log n) | O(n) | ❌ No |
| Two Pointers | O(n) | O(n) | ✅ Yes |

The two-pointer approach is optimal for this problem!

---

## Related Problems

- **Merge Sorted Array** - Two pointers merging from right to left
- **Sort Colors** - Three-way partitioning with pointers
- **3Sum** - Two pointers after sorting
- **Container With Most Water** - Two pointers moving inward
- **Trapping Rain Water** - Two pointers from both ends

---

## Key Takeaways

This problem demonstrates several important concepts:

✅ **Leveraging sorted input** - Don't resort if data is already partially organized  
✅ **Filling arrays backwards** - Sometimes right-to-left is easier  
✅ **Opposite-direction pointers** - Start from both ends and move inward  
✅ **Post-decrement operator** - Using `index--` to place and move in one step  
✅ **Optimal time complexity** - O(n) is best possible for this problem

---

## Summary

Your solution elegantly uses the two-pointer technique to achieve O(n) time complexity by:

1. **Recognizing the pattern** - Largest squares are at the ends
2. **Building result backwards** - Placing largest squares at the end first
3. **Comparing from both ends** - Using two pointers to find largest remaining square
4. **Single pass** - No need for additional sorting

This is a perfect example of how understanding the problem constraints (sorted input) leads to an optimal solution!
