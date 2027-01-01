# Hash Maps Pattern

## Overview

The **Hash Maps** pattern uses hash-based data structures (hash maps, hash sets, dictionaries) to efficiently store and retrieve data. This pattern is fundamental for solving problems that require:

- Fast lookups (O(1) average time)
- Tracking frequency or occurrence of elements
- Detecting duplicates
- Finding pairs or groups with specific properties
- Caching or memoization

---

## When to Use Hash Maps

Consider using this pattern when:

- You need to check if an element exists in a collection quickly
- You need to count the frequency of elements
- You need to find pairs, triplets, or groups with specific sums or differences
- You need to track visited elements or states
- You need to map keys to values for quick retrieval
- You need to implement caching or memoization

---

## Common Use Cases

### 1. Duplicate Detection

**Problem:** Check if an array contains duplicates.

**Approach:** Use a set to track seen elements. If an element already exists, it's a duplicate.

**Example:** Contains Duplicate, Find the Duplicate Number

---

### 2. Frequency Counting

**Problem:** Count how many times each element appears.

**Approach:** Use a hash map where keys are elements and values are their counts.

**Example:** Top K Frequent Elements, First Unique Character

---

### 3. Two Sum / Complement Search

**Problem:** Find pairs that satisfy a condition (e.g., sum to a target).

**Approach:** Store elements in a hash map and check if the complement exists.

**Example:** Two Sum, 3Sum, 4Sum

---

### 4. Anagram Detection

**Problem:** Check if two strings are anagrams or group anagrams together.

**Approach:** Use character frequency maps to compare strings.

**Example:** Valid Anagram, Group Anagrams

---

### 5. Substring/Subarray Problems

**Problem:** Find subarrays or substrings with specific properties.

**Approach:** Use hash maps to track prefix sums, indices, or character counts.

**Example:** Subarray Sum Equals K, Longest Substring Without Repeating Characters

---

## Key Concepts

### Hash Map (Dictionary/Object)

A data structure that maps keys to values:

```javascript
const map = new Map();
map.set(key, value); // Add or update
const val = map.get(key); // Retrieve
map.has(key); // Check existence
map.delete(key); // Remove
```

**Time Complexity:**

- Average: O(1) for insertion, deletion, and lookup
- Worst case: O(n) due to hash collisions

---

### Hash Set

A collection of unique elements:

```javascript
const set = new Set();
set.add(element); // Add element
set.has(element); // Check existence
set.delete(element); // Remove
```

**Time Complexity:**

- Average: O(1) for insertion, deletion, and lookup
- Worst case: O(n) due to hash collisions

---

## Advantages

✅ **Fast lookups:** O(1) average time for search, insert, and delete  
✅ **Flexible keys:** Can use various data types as keys  
✅ **Frequency tracking:** Easy to count occurrences  
✅ **Space-time tradeoff:** Trade memory for speed

---

## Disadvantages

❌ **Extra space:** Requires O(n) additional memory  
❌ **No ordering:** Elements are not stored in any particular order (unless using ordered maps)  
❌ **Hash collisions:** Worst-case performance can degrade to O(n)  
❌ **Memory overhead:** Hash tables have overhead beyond the data itself

---

## Common Patterns

### Pattern 1: Seen/Visited Tracking

```javascript
function hasDuplicate(arr) {
  const seen = new Set();
  for (const item of arr) {
    if (seen.has(item)) return true;
    seen.add(item);
  }
  return false;
}
```

---

### Pattern 2: Frequency Map

```javascript
function characterFrequency(str) {
  const freq = new Map();
  for (const char of str) {
    freq.set(char, (freq.get(char) || 0) + 1);
  }
  return freq;
}
```

---

### Pattern 3: Complement Search

```javascript
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}
```

---

### Pattern 4: Index Mapping

```javascript
function findIndices(arr, target) {
  const indexMap = new Map();
  for (let i = 0; i < arr.length; i++) {
    indexMap.set(arr[i], i);
  }
  return indexMap.get(target) ?? -1;
}
```

---

## Tips for Hash Map Problems

1. **Choose the right structure:** Use Set for existence checks, Map for key-value pairs.
2. **Consider what to store:** Store values, indices, or frequencies based on the problem.
3. **Handle edge cases:** Empty arrays, single elements, all duplicates.
4. **Watch for collisions:** Be aware that hash operations are O(1) on average, not always.
5. **Space optimization:** Sometimes you can use the input array itself as a hash map (index-based hashing).
6. **Multiple passes:** Sometimes two passes (one to build the map, one to query) can simplify logic.

---

## Time and Space Complexity

**Time Complexity:**

- Building a hash map: O(n)
- Lookups: O(1) average
- Overall for most problems: O(n)

**Space Complexity:**

- O(n) for storing n elements in the worst case
- Can be optimized in some cases if keys are limited

---

## Related Patterns

- **Two Pointers:** Can sometimes replace hash maps for sorted data
- **Sliding Window:** Often combined with hash maps for substring problems
- **Prefix Sum:** Uses hash maps to store cumulative sums
- **Dynamic Programming:** Hash maps for memoization

---

## Practice Problems by Difficulty

### Beginner

- Contains Duplicate
- Valid Anagram
- Two Sum
- First Unique Character in a String

### Intermediate

- Group Anagrams
- Top K Frequent Elements
- Subarray Sum Equals K
- Longest Substring Without Repeating Characters
- **[Longest Consecutive Sequence](longest-consecutive-sequence/)** - LeetCode #128

### Advanced

- Minimum Window Substring
- LRU Cache
- Find All Anagrams in a String

---

## 📝 Implemented Problems

### Medium

- **[Longest Consecutive Sequence](longest-consecutive-sequence/)** - LeetCode #128
  - Find the length of the longest consecutive sequence in O(n) time
  - Difficulty: Medium
  - Key Concepts: HashSet optimization, sequence start detection, amortized O(n) analysis
  - Pattern: Use HashSet to identify sequence starts and count consecutive numbers

---

## Summary

Hash maps are one of the most versatile patterns in algorithm problem-solving. They provide fast access to data and are essential for optimizing many algorithms from O(n²) or O(n log n) down to O(n). Master this pattern to tackle a wide variety of coding challenges efficiently.
