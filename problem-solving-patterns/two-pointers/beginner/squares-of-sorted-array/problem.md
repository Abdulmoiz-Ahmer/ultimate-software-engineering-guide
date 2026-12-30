# Squares of a Sorted Array

## Problem Statement

Given an integer array `nums` sorted in **non-decreasing** order, return an array of **the squares of each number** sorted in non-decreasing order.

### Constraints:

- `1 <= nums.length <= 10^4`
- `-10^4 <= nums[i] <= 10^4`
- `nums` is sorted in **non-decreasing** order.

### Examples:

**Example 1:**

```typescript
Input: nums = [-4,-1,0,3,10]
Output: [0,1,9,16,100]
```

**Explanation:** After squaring, the array becomes `[16,1,0,9,100]`. After sorting, it becomes `[0,1,9,16,100]`.

**Example 2:**

```typescript
Input: nums = [-7,-3,2,3,11]
Output: [4,9,9,49,121]
```

### Follow-up:

Can you find an `O(n)` solution that doesn't require sorting after squaring?
