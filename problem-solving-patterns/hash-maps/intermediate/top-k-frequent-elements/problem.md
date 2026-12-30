# Top K Frequent Elements

## Problem Statement

Given an integer array `nums` and an integer `k`, return the `k` most frequent elements. You may return the answer in **any order**.

### Constraints:

- `1 <= nums.length <= 10^5`
- `-10^4 <= nums[i] <= 10^4`
- `k` is in the range `[1, the number of unique elements in the array]`
- It is **guaranteed** that the answer is **unique**

### Examples:

**Example 1:**

```typescript
Input: nums = [1,1,1,2,2,3], k = 2
Output: [1,2]
```

**Explanation:** The frequencies are: 1 appears 3 times, 2 appears 2 times, 3 appears 1 time. The top 2 most frequent are 1 and 2.

**Example 2:**

```typescript
Input: nums = [1], k = 1
Output: [1]
```

**Example 3:**

```typescript
Input: nums = [1,2,1,2,1,2,3,1,3,2], k = 2
Output: [1,2]
```

**Explanation:** Both 1 and 2 appear 4 times each. They are the 2 most frequent elements.

### Follow-up:

Your algorithm's time complexity must be better than `O(n log n)`, where n is the array's size.
