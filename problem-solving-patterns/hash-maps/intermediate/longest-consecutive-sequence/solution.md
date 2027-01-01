# Longest Consecutive Sequence - Quick Reference

## 🎯 Problem

Find the length of the longest consecutive sequence in an unsorted array.  
**Must be O(n) time!**

**Input:** `[100, 4, 200, 1, 3, 2]`  
**Output:** `4` (sequence: [1, 2, 3, 4])

---

## 💻 Solution

### Optimal HashSet Approach ⭐

```typescript
function longestConsecutive(nums: number[]): number {
  const numSet = new Set(nums);
  let longest = 0;

  for (const num of numSet) {
    // Only count from sequence starts
    if (!numSet.has(num - 1)) {
      let length = 1;
      let nextNum = num + 1;

      while (numSet.has(nextNum)) {
        length++;
        nextNum++;
      }

      longest = Math.max(longest, length);
    }
  }

  return longest;
}
```

**Complexity:** O(n) time, O(n) space  
**Key Insight:** Only count from sequence starts!

---

## 🔑 Key Insight

```typescript
// Check if num is a sequence START
if (!numSet.has(num - 1)) {
  // Start counting consecutive numbers
}
```

This ensures O(n) time - each number visited at most twice!

---

## 📊 Why O(n)?

```
For [1, 2, 3, 4, 5]:

Check 1 (START): Count 1→2→3→4→5 (5 ops)
Check 2: Skip (2-1=1 exists)
Check 3: Skip (3-1=2 exists)  
Check 4: Skip (4-1=3 exists)
Check 5: Skip (5-1=4 exists)

Total: 5 + 1 + 1 + 1 + 1 = 9 operations
= O(n) ✓
```

**Key:** Only count from starts, not every number!

---

## 🧪 Quick Tests

```typescript
longestConsecutive([])                      // 0
longestConsecutive([1])                     // 1
longestConsecutive([1,2,3,4,5])             // 5
longestConsecutive([100,4,200,1,3,2])       // 4
longestConsecutive([1,2,0,1])               // 3 (duplicates)
longestConsecutive([1,3,5,7])               // 1 (no consecutive)
longestConsecutive([-1,0,1,2])              // 4 (negatives)
```

---

## ⚠️ Common Mistakes

### ❌ Wrong - Counts from every number (O(n²))
```typescript
for (const num of set) {
  let length = 1;
  while (set.has(num + length)) {  // O(n²)!
    length++;
  }
}
```

### ✅ Right - Only counts from starts (O(n))
```typescript
for (const num of set) {
  if (!set.has(num - 1)) {  // Check if START
    let length = 1;
    while (set.has(num + length)) {
      length++;
    }
  }
}
```

---

### ❌ Wrong - Uses array for lookup (O(n²))
```typescript
if (!nums.includes(num - 1)) {  // O(n) lookup!
  while (nums.includes(nextNum)) {  // O(n) each!
    // ...
  }
}
```

### ✅ Right - Uses Set for O(1) lookup
```typescript
if (!set.has(num - 1)) {  // O(1) lookup!
  while (set.has(nextNum)) {  // O(1) each!
    // ...
  }
}
```

---

## 📈 Approaches Comparison

| Approach | Time | Space | Interview |
|----------|------|-------|-----------|
| **HashSet** | O(n) | O(n) | ✅ Best |
| Sorting | O(n log n) | O(1) | ❌ Too slow |
| Union-Find | O(n α(n)) | O(n) | ⚠️ Overkill |

---

## 💡 Interview Script

**"I'll use a HashSet for O(1) lookup. The key insight is to only count from sequence starts. I check if num-1 exists - if not, num starts a sequence. Then I count consecutive numbers. Since each number is processed at most twice, this is O(n)."**

---

## 🎯 Step-by-Step

```
Input: [100, 4, 200, 1, 3, 2]

1. Build Set: {100, 4, 200, 1, 3, 2}

2. Check each number:
   100: 99 not in set → START → count: 1
   4:   3 in set → SKIP
   200: 199 not in set → START → count: 1
   1:   0 not in set → START → count: 1,2,3,4 → MAX!
   3:   2 in set → SKIP
   2:   1 in set → SKIP

3. Return: 4
```

---

## 🔧 Template

```typescript
function longestConsecutive(nums: number[]): number {
  const numSet = new Set(nums);
  let longest = 0;

  for (const num of numSet) {
    if (!numSet.has(num - 1)) {  // Sequence start
      let length = 1;
      let current = num + 1;
      
      while (numSet.has(current)) {  // Count consecutive
        length++;
        current++;
      }
      
      longest = Math.max(longest, length);
    }
  }

  return longest;
}
```

---

## 🎓 Key Concepts

1. **HashSet** - O(1) lookup
2. **Sequence start** - Only count when `num-1` doesn't exist
3. **Amortized O(n)** - Each number visited ≤ 2 times
4. **Duplicates** - Set handles automatically

---

## 🔗 Related

- Binary Tree Longest Consecutive Sequence (LC #298)
- Longest Increasing Subsequence (LC #300)
- Longest Harmonious Subsequence (LC #594)

---

## ✅ Checklist

Before submitting:
- [ ] Uses HashSet for O(1) lookup
- [ ] Only counts from sequence starts
- [ ] Handles empty array
- [ ] Handles duplicates
- [ ] O(n) time complexity
- [ ] Clean, readable code

---

## 🎨 Visual

```
[100, 4, 200, 1, 3, 2]
         ↓
  Set operations
         ↓
Identify starts: 100, 200, 1
         ↓
Count from each start:
  100 → 1
  200 → 1  
  1 → 1,2,3,4 ⭐
         ↓
    Result: 4
```

---

Print this for quick reference! 📄✨

