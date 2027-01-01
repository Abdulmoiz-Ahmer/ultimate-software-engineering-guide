# Longest Consecutive Sequence

**LeetCode Problem #128** | **Difficulty: Medium** | **Topics: Array, Hash Table, Union-Find**

---

## 📋 Problem Statement

Given an unsorted array of integers `nums`, return *the length of the longest consecutive elements sequence.*

**Important:** You must write an algorithm that runs in **O(n) time**.

---

## 💡 Examples

### Example 1
```
Input: nums = [100,4,200,1,3,2]
Output: 4
Explanation: The longest consecutive sequence is [1, 2, 3, 4].
             Therefore its length is 4.
```

### Example 2
```
Input: nums = [0,3,7,2,5,8,4,6,0,1]
Output: 9
Explanation: The sequence is [0, 1, 2, 3, 4, 5, 6, 7, 8].
```

### Example 3
```
Input: nums = [1,0,1,2]
Output: 3
Explanation: The sequence is [0, 1, 2]. Note that duplicates are ignored.
```

---

## 🎯 Constraints

- `0 <= nums.length <= 10^5`
- `-10^9 <= nums[i] <= 10^9`

---

## 🔍 Approaches

### Approach 1: Optimal HashSet Solution (Your Original) ⭐

**Key Insight:** Only start counting from numbers that **begin** a sequence (where `num-1` doesn't exist).

**Algorithm:**
1. Store all numbers in a Set for O(1) lookup
2. For each number, check if it's the start of a sequence
3. If `num-1` is not in the set, start counting consecutive numbers
4. Track the maximum length found

**Code:**
```typescript
function longestConsecutive(nums: number[]): number {
  const hashMap = new Set(nums);
  let longest = 0;

  for (const num of hashMap) {
    // Only count if this is the START of a sequence
    if (!hashMap.has(num - 1)) {
      let length = 1;
      let nextNum = num + 1;

      while (hashMap.has(nextNum)) {
        length++;
        nextNum++;
      }

      longest = Math.max(longest, length);
    }
  }

  return longest;
}
```

**Complexity:**
- **Time:** O(n) - Each number visited at most twice
- **Space:** O(n) - HashSet stores unique numbers

**Why O(n)?**
The inner while loop only executes for sequence starts. Each number is processed at most twice:
1. Once when checking if it's a start
2. Once when counting as part of a sequence

**Pros:**
- ✅ Optimal O(n) time complexity
- ✅ Simple and intuitive
- ✅ Single pass through unique numbers
- ✅ Handles duplicates naturally

**Cons:**
- ❌ Requires O(n) extra space

---

### Approach 2: Sorting Solution

**Algorithm:**
1. Sort the array
2. Iterate through sorted array
3. Count consecutive sequences
4. Skip duplicates

**Code:**
```typescript
function longestConsecutiveSorting(nums: number[]): number {
  if (nums.length === 0) return 0;

  nums.sort((a, b) => a - b);

  let longest = 1;
  let currentLength = 1;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] === nums[i - 1]) continue; // Skip duplicates

    if (nums[i] === nums[i - 1] + 1) {
      currentLength++;
      longest = Math.max(longest, currentLength);
    } else {
      currentLength = 1;
    }
  }

  return longest;
}
```

**Complexity:**
- **Time:** O(n log n) - Due to sorting
- **Space:** O(1) or O(n) - Depends on sort implementation

**Pros:**
- ✅ Simple logic
- ✅ No extra data structures needed
- ✅ Easy to understand

**Cons:**
- ❌ Violates O(n) time requirement
- ❌ O(n log n) due to sorting
- ❌ Modifies original array (unless copied)

---

### Approach 3: Union-Find (Disjoint Set)

**Algorithm:**
1. Create a Union-Find structure with all numbers
2. For each number, union it with `num+1` if exists
3. Find the largest component size

**Complexity:**
- **Time:** O(n * α(n)) ≈ O(n) where α is inverse Ackermann
- **Space:** O(n)

**Pros:**
- ✅ Nearly O(n) time
- ✅ Useful pattern for related problems
- ✅ Elegant solution

**Cons:**
- ❌ More complex implementation
- ❌ Overkill for this problem
- ❌ Harder to understand

---

### Approach 4: HashMap with Range Tracking

**Algorithm:**
1. For each number, check adjacent sequences
2. Merge sequences by updating boundaries
3. Track maximum length

**Code:**
```typescript
function longestConsecutiveRangeTracking(nums: number[]): number {
  if (nums.length === 0) return 0;

  const map = new Map<number, number>();
  let maxLength = 0;

  for (const num of nums) {
    if (map.has(num)) continue;

    const left = map.get(num - 1) || 0;
    const right = map.get(num + 1) || 0;
    const length = left + right + 1;

    maxLength = Math.max(maxLength, length);

    // Update boundaries
    map.set(num, length);
    map.set(num - left, length);
    map.set(num + right, length);
  }

  return maxLength;
}
```

**Complexity:**
- **Time:** O(n)
- **Space:** O(n)

**Pros:**
- ✅ O(n) time
- ✅ Single pass
- ✅ Clever boundary tracking

**Cons:**
- ❌ Less intuitive
- ❌ Harder to debug

---

## 📊 Approach Comparison

| Approach | Time | Space | Difficulty | Interview Recommended |
|----------|------|-------|-----------|----------------------|
| **HashSet** (Yours) | O(n) | O(n) | ⭐⭐ Medium | ✅ Yes |
| **Sorting** | O(n log n) | O(1) | ⭐ Easy | ❌ No (violates requirement) |
| **Union-Find** | O(n α(n)) | O(n) | ⭐⭐⭐ Hard | ⚠️ Optional |
| **Range Tracking** | O(n) | O(n) | ⭐⭐⭐ Hard | ⚠️ Optional |

---

## 🎨 Visual Walkthrough

### Example: `[100, 4, 200, 1, 3, 2]`

**Step 1: Build HashSet**
```
Set: {100, 4, 200, 1, 3, 2}
```

**Step 2: Check Each Number**

```
Check 100:
  100-1=99 not in set ✓ (START of sequence)
  Count: 100 → found
         101 → not found
  Length: 1

Check 4:
  4-1=3 is in set ✗ (NOT a start)
  Skip counting

Check 200:
  200-1=199 not in set ✓ (START)
  Count: 200 → found
         201 → not found
  Length: 1

Check 1:
  1-1=0 not in set ✓ (START)
  Count: 1 → found
         2 → found
         3 → found
         4 → found
         5 → not found
  Length: 4 ⭐ (Maximum!)

Check 3:
  3-1=2 is in set ✗ (NOT a start)
  Skip

Check 2:
  2-1=1 is in set ✗ (NOT a start)
  Skip

Result: 4
```

**Key Observation:** We only count from 1 (the actual start), not from 2, 3, or 4!

---

## 🧪 Test Cases

### Basic Cases
```typescript
longestConsecutive([])                    // 0
longestConsecutive([1])                   // 1
longestConsecutive([1, 2, 3, 4, 5])       // 5
```

### Duplicates
```typescript
longestConsecutive([1, 2, 0, 1])          // 3 (handles duplicates)
longestConsecutive([1, 1, 1, 1])          // 1
longestConsecutive([1, 2, 2, 3])          // 3
```

### No Consecutive
```typescript
longestConsecutive([1, 3, 5, 7])          // 1
longestConsecutive([10, 20, 30])          // 1
```

### Multiple Sequences
```typescript
longestConsecutive([1, 2, 3, 100, 101])   // 3
longestConsecutive([1, 2, 4, 5, 6])       // 3 ([4,5,6])
```

### Negative Numbers
```typescript
longestConsecutive([-1, 0, 1, 2])         // 4
longestConsecutive([-3, -2, -1])          // 3
longestConsecutive([-1, 1])               // 1
```

### Large Numbers
```typescript
longestConsecutive([2147483647, -2147483648]) // 1
longestConsecutive([1000000000, 999999999])   // 2
```

### Edge Cases
```typescript
longestConsecutive([0])                   // 1
longestConsecutive([0, 0, 0])             // 1
longestConsecutive([9, 1, 4, 7, 3, 2])    // 4 ([1,2,3,4])
```

---

## 💭 Common Mistakes

### ❌ Mistake 1: Counting from Every Number

```typescript
// Wrong - counts every number, not just sequence starts
function longestConsecutiveWrong(nums: number[]): number {
  const set = new Set(nums);
  let longest = 0;

  for (const num of set) {
    let length = 1;
    // This runs for EVERY number, making it O(n²)
    while (set.has(num + length)) {
      length++;
    }
    longest = Math.max(longest, length);
  }

  return longest;
}
```

**Why wrong:** This is O(n²) because we count from every number, not just sequence starts.

**Fix:** Check if `num-1` exists before counting.

---

### ❌ Mistake 2: Not Handling Duplicates

```typescript
// Wrong - doesn't handle duplicates properly
function longestConsecutiveWrong(nums: number[]): number {
  nums.sort((a, b) => a - b);
  let longest = 1;
  let current = 1;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] === nums[i - 1] + 1) {  // Missing duplicate check!
      current++;
    } else {
      longest = Math.max(longest, current);
      current = 1;
    }
  }

  return longest;
}

// Test: [1, 2, 2, 3] should return 3
// But wrong code treats second 2 as breaking the sequence
```

**Fix:** Skip duplicates with `if (nums[i] === nums[i-1]) continue;`

---

### ❌ Mistake 3: Not Using Set for O(1) Lookup

```typescript
// Wrong - uses array for lookup (O(n) per lookup)
function longestConsecutiveWrong(nums: number[]): number {
  let longest = 0;

  for (const num of nums) {
    if (!nums.includes(num - 1)) {  // O(n) lookup!
      let length = 1;
      while (nums.includes(num + length)) {  // O(n) lookup!
        length++;
      }
      longest = Math.max(longest, length);
    }
  }

  return longest;
}
```

**Why wrong:** `Array.includes()` is O(n), making total complexity O(n²) or worse.

**Fix:** Use Set for O(1) lookup.

---

### ❌ Mistake 4: Off-by-One Errors

```typescript
// Wrong - off-by-one in counting
while (set.has(nextNum)) {
  nextNum++;  // Should increment length too!
}
// Forgot to increment length
```

**Fix:** Increment both `length` and `nextNum` together.

---

## 🎓 Key Concepts

### 1. HashSet for O(1) Lookup
```typescript
const set = new Set(nums);
set.has(num);  // O(1) average case
```

### 2. Identifying Sequence Starts
```typescript
// num is a sequence start if num-1 doesn't exist
if (!set.has(num - 1)) {
  // Start counting from here
}
```

### 3. Amortized Analysis
- Each number is visited at most twice
- Once when checking if it's a start
- Once when counting as part of a sequence
- Total: O(2n) = O(n)

### 4. Handling Duplicates
- Set automatically handles duplicates
- Iterate over Set, not original array

---

## 🚀 Your Solution Analysis

Your solution is **excellent and optimal**! Here's why:

✅ **Correct algorithm** - HashSet with sequence start check  
✅ **Optimal O(n) time** - Satisfies the requirement  
✅ **Clean code** - Easy to read and understand  
✅ **Handles all edge cases** - Duplicates, negatives, empty array  
✅ **Interview-ready** - This is the expected solution  

**Minor note on naming:**
You used `hashMap` for the variable name, but it's actually a `Set`. Consider renaming to `numSet` for clarity:

```typescript
const numSet = new Set(nums);  // More accurate name
```

But this is very minor - your solution is perfect! 🎉

---

## 📈 Complexity Analysis Deep Dive

### Why is it O(n)?

**Common confusion:** "The while loop inside the for loop makes it O(n²)!"

**Answer:** No! Here's why:

```
For array: [1, 2, 3, 4, 5]

Check 1 (start):
  Count: 1→2→3→4→5 (5 operations)
  
Check 2:
  2-1=1 exists, skip (1 operation)
  
Check 3:
  3-1=2 exists, skip (1 operation)
  
Check 4:
  4-1=3 exists, skip (1 operation)
  
Check 5:
  5-1=4 exists, skip (1 operation)

Total: 5 + 1 + 1 + 1 + 1 = 9 operations for 5 elements
```

**Key insight:** The while loop only executes for sequence starts!

**Mathematical proof:**
- Let n = number of elements
- Let k = number of sequences
- For each sequence of length L:
  - Start check: 1 operation
  - Count: L operations
  - Other elements: (L-1) skip operations
- Total: k starts + n counts + (n-k) skips = k + n + n - k = 2n = O(n)

---

## 💡 Interview Tips

### Opening Statement
*"I'll use a HashSet for O(1) lookup. The key insight is to only count sequences starting from their first element. I check if num-1 exists - if not, num starts a sequence. Then I count consecutive numbers with a while loop. Since each number is processed at most twice, this achieves O(n) time complexity."*

### Key Points to Mention
1. ✅ HashSet for O(1) lookup
2. ✅ Only count from sequence starts
3. ✅ Each number visited at most twice
4. ✅ Handles duplicates naturally
5. ✅ O(n) time, O(n) space

### Follow-up Questions

**Q: "Can you do it in O(1) space?"**
*"The sorting approach uses O(1) space but takes O(n log n) time, violating the time requirement. For O(n) time, we need O(n) space for the HashSet. This is a time-space tradeoff."*

**Q: "What if we can't use extra space?"**
*"We'd have to sort, which is O(n log n) time. The O(n) time requirement essentially requires O(n) space."*

**Q: "How do you handle duplicates?"**
*"The Set automatically handles duplicates - it only stores unique values. When we iterate over the Set, we naturally skip duplicates."*

**Q: "What if the array is already sorted?"**
*"The algorithm still works correctly. The sequence start check will identify the first element of each sequence, and counting proceeds normally."*

---

## 🔗 Related Problems

1. **Longest Consecutive Sequence II** - With updates
2. **Binary Tree Longest Consecutive Sequence** (LeetCode #298)
3. **Longest Consecutive Sequence in Binary Tree**
4. **Number of Matching Subsequences** (LeetCode #792)
5. **Longest Increasing Subsequence** (LeetCode #300) - Similar concept

---

## 🎯 Practice Variations

### Variation 1: Return the Sequence
```typescript
function longestConsecutiveSequence(nums: number[]): number[] {
  // Return the actual sequence, not just length
}
```

### Variation 2: Count Sequences
```typescript
function countConsecutiveSequences(nums: number[], minLength: number): number {
  // Count how many sequences of at least minLength exist
}
```

### Variation 3: Circular Sequence
```typescript
function longestCircularSequence(nums: number[], maxValue: number): number {
  // Consider maxValue→0 as consecutive
}
```

---

## 📚 Summary

Your solution demonstrates:

✅ **Optimal algorithm design** - O(n) time as required  
✅ **Clever optimization** - Only count from sequence starts  
✅ **Clean implementation** - Readable and maintainable  
✅ **Edge case handling** - Works for all inputs  

**This is the gold standard solution for this problem!** 🏆

Minor improvement: Rename `hashMap` to `numSet` for accuracy, but otherwise **perfect**!

